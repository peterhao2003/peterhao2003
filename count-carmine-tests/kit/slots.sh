# Sourced by run.sh, film.sh and shot.sh: at most KIT_SLOTS (default 5) hidden browsers run at once for the whole kit, at low
# priority (nice 15), so the owner can keep using the Mac. kit_run <command...> runs the command while holding one of the slots.
# Waiting costs no CPU: a tool that finds every slot busy sleeps inside the kernel on a file lock (lockf) until one is free.
# -k keeps the lock file: without it lockf deletes the file after each command, later tools lock a new file, and the limit stops working.
# (The first version polled with mkdir every 0.4 s; with dozens of tools waiting, the polling itself overloaded the Mac.)
KSL="${KIT_SLOTS:-5}"; KLD="$B/.locks"; mkdir -p "$KLD"
kit_run(){ local i rc
  for i in $(seq 1 "$KSL"); do lockf -k -s -t 0 "$KLD/l$i" "$@"; rc=$?; [ "$rc" -ne 75 ] && return "$rc"; done   # 75: that slot is busy
  i=$(( (RANDOM % KSL) + 1 )); lockf -k -s "$KLD/l$i" "$@"; }
kit_take(){ :; }; kit_give(){ :; }
