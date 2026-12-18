#!/bin/bash
# Round 4b runner: Lantern again, on 12 new screen types. Standard DESIGN.md (round4b-open-spec) vs the frozen system
# (round4b-system, with the Screens section), 2 models x 2 wordings x 2 groups x 12 screens x 2 builds = 192 builds.
# Safe to stop and re-run: finished builds are skipped.
# usage: eval/round4b.sh            (3 builds at a time; P=4 eval/round4b.sh for 4)
#        eval/round4b.sh --dry      (list the builds without running them)
set -u
E=$(cd "$(dirname "$0")" && pwd)
P=${P:-3}; N=${N:-2}; GROUPS_=${GROUPS_:-"round4b-open-spec round4b-system"}; MODELS=${MODELS:-"claude-sonnet-5-5 claude-opus-5-5"}
jobs() {
  for scr in $(node -e "console.log(Object.keys(require('$E/round4b/screens.json')).join(' '))"); do
    for m in $MODELS; do for g in $GROUPS_; do for w in same varied; do for n in $(seq 1 $N); do
      echo "$m $w $g $scr $n"
    done; done; done; done
  done
}
if [ "${1:-}" = --dry ]; then jobs | head -5; echo "... $(jobs | wc -l | tr -d ' ') builds in all"; exit 0; fi
jobs | xargs -P "$P" -L 1 bash "$E/run-round4b.sh"
echo "finished: $(find "$E/round4b" -name component.html | wc -l | tr -d ' ') of $(jobs | wc -l | tr -d ' ') builds"
