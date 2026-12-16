#!/bin/bash
# syntax check of the built block with JavaScriptCore (no browser): parses it as a function body without running it
osascript -l JavaScript -e 'ObjC.import("Foundation");const s=$.NSString.stringWithContentsOfFileEncodingError("/private/tmp/claude-501/-Users-grasstouch/8b175d70-cd6f-41ce-a8a2-155a1ae45c2f/scratchpad/KIT/work/w2-jn-c/block.js",4,null).js;try{new Function(s);"syntax ok"}catch(e){throw new Error("SYNTAX: "+e)}'
