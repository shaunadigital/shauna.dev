#!/bin/bash
# Round 4 (2026-11-05): one build of one Lantern screen, the held-out test. See round4/README.md.
# usage: run-round4.sh <model> <same|varied> <group> <screen> <n>
#   same   = every build asked in one neutral wording (as run-screen.sh)
#   varied = wording rotates through the four teams in round4/teams.json (as run-team.sh)
# Output: eval/round4/<model>/<wording>/<group>/<screen>/<n>/ (component.html, prompt.txt, session.json, timing.json)
set -u
E=$(cd "$(dirname "$0")" && pwd); model=$1; w=$2; cond=$3; scr=$4; n=$5
dir=$E/round4/$model/$w/$cond/$scr/$n
[ -f "$dir/component.html" ] && exit 0
rm -rf "$dir"; mkdir -p "$dir"; cp $E/fixtures/$cond/* "$dir/"
tail=' Read every file in this folder first and follow it. Write one self-contained HTML file named component.html in this folder: the full screen at desktop width (1280px), inside a single element with id="component". Static HTML and CSS only, no JavaScript. Use only the files in this folder; there are no other stylesheets or assets.'
if [ "$w" = same ]; then
  desc=$(node -e "console.log(require('$E/round4/screens.json')['$scr'])")
  req="Lantern is a home-services scheduling app used by small repair and maintenance companies. Build its $desc."
else
  req=$(node -e "
const s=require('$E/round4/screens.json'), t=require('$E/round4/teams.json'), keys=Object.keys(s);
const full=s['$scr']; const i=full.indexOf('. Use exactly this content: ');
const what=full.slice(0,i); const content='Use exactly this content: '+full.slice(i+28);
const team=t[(keys.indexOf('$scr')+$n-1)%t.length];
process.stdout.write(team.tpl.replace('{what}',what).replace('{content}',content));")
fi
prompt="$req$tail"
echo "$prompt" > "$dir/prompt.txt"
# macOS has no `timeout`; use it (or Homebrew's gtimeout) when present.
T=""; command -v timeout >/dev/null && T="timeout 900"; [ -z "$T" ] && command -v gtimeout >/dev/null && T="gtimeout 900"
cd "$dir"; start=$(date +%s)
$T claude --safe-mode -p "$prompt" --model "$model" --tools "Read,Write,Glob" --permission-mode acceptEdits --max-turns 15 --no-session-persistence --output-format json > session.json 2> session.err
echo "{\"seconds\": $(( $(date +%s) - start ))}" > timing.json
[ -f component.html ] && echo "done $model $w $cond $scr $n" || echo "MISSING $model $w $cond $scr $n"
