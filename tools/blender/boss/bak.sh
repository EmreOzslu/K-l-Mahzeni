#!/bin/bash
# önizleme: bak.sh NO [--hero --on …]
cd "$(dirname "$0")"; P=/tmp/bl/v/bin/python; n=$1; shift
$P cekim.py $n --bak --t=2 "${@:---hero}" 2>&1 | grep -vE "^Fra|Saved|^$|Time:|Deprec" | tail -12 && $P resim.py $n
