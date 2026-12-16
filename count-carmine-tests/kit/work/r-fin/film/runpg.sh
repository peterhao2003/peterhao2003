#!/bin/bash
# films the given names on page.html, two at a time
cd /private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/r-fin/film; while [ $# -gt 0 ]; do a=$1; b=$2; shift; [ -n "$b" ] && shift
 /private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/film.sh $a.js $a.png /private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/r-fin/page.html > $a.txt 2>&1 &
 [ -n "$b" ] && /private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/film.sh $b.js $b.png /private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/r-fin/page.html > $b.txt 2>&1
 wait; done
