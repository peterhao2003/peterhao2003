#!/bin/bash
# jscheck.sh <file.js>: parses the file with macOS's JavaScriptCore (osascript) and prints a syntax error, if any
osascript -l JavaScript -e 'function run(a){const s=$.NSString.stringWithContentsOfFileEncodingError(a[0],4,null).js;try{new Function(s);return "syntax ok"}catch(e){return String(e)}}' "$1"
