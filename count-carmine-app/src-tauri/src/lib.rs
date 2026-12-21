use tauri::webview::NewWindowResponse;
use tauri::{Manager, WebviewWindowBuilder};
use std::path::{Path, PathBuf};
use std::time::{SystemTime, UNIX_EPOCH};
use tauri_plugin_dialog::{DialogExt, MessageDialogButtons};
use tauri_plugin_updater::UpdaterExt;

// A file copy of the game's saves (the page script is mirror.js). The webview's own storage
// stays the main place; this is for when it is wiped. One copy per day, the last 7 kept.
const MIRROR: &str = "saves-mirror.json";

fn app_dir(app: &tauri::AppHandle) -> Result<PathBuf, String> {
    let dir = app.path().app_data_dir().map_err(|e| e.to_string())?;
    std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    Ok(dir)
}

fn day(t: SystemTime) -> u64 {
    t.duration_since(UNIX_EPOCH).map(|d| d.as_secs() / 86400).unwrap_or(0)
}

fn write_mirror(dir: &Path, json: &str, today: u64) -> Result<(), String> {
    match serde_json::from_str::<serde_json::Value>(json) {
        Ok(v) if v.is_object() => {}
        _ => return Err("saves must be a JSON object".into()),
    }
    let file = dir.join(MIRROR);
    if let Ok(modified) = std::fs::metadata(&file).and_then(|m| m.modified()) {
        if day(modified) != today {
            let _ = std::fs::copy(&file, dir.join(format!("saves-mirror-day{:08}.json", day(modified))));
            let mut old: Vec<_> = std::fs::read_dir(dir)
                .map(|r| r.flatten().map(|e| e.path()).collect())
                .unwrap_or_default();
            old.retain(|p| p.file_name().and_then(|n| n.to_str()).is_some_and(|n| n.starts_with("saves-mirror-day")));
            old.sort();
            let extra = old.len().saturating_sub(7);
            for p in old.into_iter().take(extra) {
                let _ = std::fs::remove_file(p);
            }
        }
    }
    let tmp = dir.join("saves-mirror.tmp");
    std::fs::write(&tmp, json).map_err(|e| e.to_string())?;
    std::fs::rename(&tmp, &file).map_err(|e| e.to_string())
}

#[tauri::command]
fn save_mirror(app: tauri::AppHandle, json: String) -> Result<(), String> {
    write_mirror(&app_dir(&app)?, &json, day(SystemTime::now()))
}

fn mirror_script(app: &tauri::AppHandle) -> String {
    let saved = app_dir(app)
        .ok()
        .and_then(|d| std::fs::read_to_string(d.join(MIRROR)).ok())
        .filter(|t| serde_json::from_str::<serde_json::Value>(t).is_ok_and(|v| v.is_object()))
        .unwrap_or_else(|| "null".into());
    include_str!("../mirror.js").replace("__MIRROR__", &saved)
}

// Looks for a newer build on GitHub, asks first, then installs it and restarts.
// Only in a release build: `tauri dev` has nothing to update.
async fn check_update(app: tauri::AppHandle) {
    let Ok(updater) = app.updater() else { return };
    let update = match updater.check().await {
        Ok(Some(u)) => u,
        Ok(None) => return,
        Err(e) => {
            eprintln!("update check failed: {e}");
            return;
        }
    };
    let yes = app
        .dialog()
        .message(format!(
            "Count Carmine {} is ready. Update now? The game restarts.",
            update.version
        ))
        .title("Update available")
        .buttons(MessageDialogButtons::OkCancelCustom("Update".into(), "Later".into()))
        .blocking_show();
    if !yes {
        return;
    }
    match update.download_and_install(|_, _| {}, || {}).await {
        Ok(()) => app.restart(),
        Err(e) => eprintln!("update failed: {e}"),
    }
}

pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![save_mirror])
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_updater::Builder::new().build())
        .setup(|app| {
            // The window is made here (config has create:false) so that links the game opens
            // in a new tab, like the contributors strip, go to the browser instead of nowhere.
            let cfg = app.config().app.windows[0].clone();
            WebviewWindowBuilder::from_config(app.handle(), &cfg)?
                .initialization_script(mirror_script(app.handle()))
                .on_new_window(|url, _| {
                    if matches!(url.scheme(), "http" | "https") {
                        let _ = tauri_plugin_opener::open_url(url.as_str(), None::<&str>);
                    }
                    NewWindowResponse::Deny
                })
                .build()?;
            if !cfg!(debug_assertions) {
                tauri::async_runtime::spawn(check_update(app.handle().clone()));
            }
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running Count Carmine");
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn mirror_writes_rotates_and_rejects() {
        let dir = std::env::temp_dir().join(format!("cc-mirror-test-{}", std::process::id()));
        let _ = std::fs::remove_dir_all(&dir);
        std::fs::create_dir_all(&dir).unwrap();
        let today = day(SystemTime::now());
        write_mirror(&dir, r#"{"cc_save3":"1"}"#, today).unwrap();
        write_mirror(&dir, r#"{"cc_save3":"2"}"#, today).unwrap();
        assert_eq!(std::fs::read_to_string(dir.join(MIRROR)).unwrap(), r#"{"cc_save3":"2"}"#);
        let names = |d: &Path| std::fs::read_dir(d).unwrap().flatten().filter(|e| e.file_name().to_string_lossy().starts_with("saves-mirror-day")).count();
        assert_eq!(names(&dir), 0, "same day: no daily copy");
        // pretend it is a later day each time: a copy per day, at most 7 kept
        for i in 1..=10 {
            write_mirror(&dir, &format!(r#"{{"cc_save3":"d{i}"}}"#), today + i).unwrap();
        }
        assert_eq!(names(&dir), 1, "all copies are of the same real day, so one name");
        assert!(write_mirror(&dir, "[1]", today).is_err());
        assert!(write_mirror(&dir, "not json", today).is_err());
        assert_eq!(std::fs::read_to_string(dir.join(MIRROR)).unwrap(), r#"{"cc_save3":"d10"}"#);
        assert!(!dir.join("saves-mirror.tmp").exists());
        let _ = std::fs::remove_dir_all(&dir);
    }
}
