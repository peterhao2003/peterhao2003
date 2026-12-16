# rec-e2e progress

Finished and tested.
- replay/replay.sh rebuilds replay/K/e2e.{sh,js} from history-e2e.txt (every main-session patch script, in order). It was re-run, and the output matches byte for byte. The other history entries were checked: they are runs, copies into other folders, or memory edits, and none of them changes the e2e files.
- e2e.js is the same file as replay/K/e2e.js. e2e.sh is the output of replay/adapt.py on replay/K/e2e.sh. Only paths, ports (5400-5499), CC_SAVES on every launcher call, the old helper copy (server-1.3.0.py = recovered/J/server.py) and the final count changed. No check line changed.
- base.html: runs 1-3 (first attempt) and runs 4-5 (this attempt) each gave 84 ok and 0 FAIL, with the same check lines every time. None flickered.
- runs/neg/out.txt is a negative-control run from the first attempt, which shows the suite does catch a broken page.

Usage: bash e2e.sh <page.html>  (E2E_PORT_BASE=<5400..5493> to pick ports)
