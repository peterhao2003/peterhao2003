#!/bin/bash
# print lines $1..$2 of base.html (or $4), each cut to $3 chars
F=${4:-/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/base.html}
awk -v a=$1 -v b=$2 -v c=${3:-1500} 'NR>=a&&NR<=b{print NR": "substr($0,1,c)}' "$F"
