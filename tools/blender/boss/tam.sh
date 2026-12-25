#!/bin/bash
# tam çekim: tam.sh NO… ; en çok P (varsayılan 2) boss yan yana, her biri T (2) iş parçacığı
cd "$(dirname "$0")"; PY=/tmp/bl/v/bin/python; O=/tmp/bl/boss
for n in "$@"; do ($PY cekim.py $n --t=${T:-2} > $O/tam$n.log 2>&1; $PY resim.py $n >> $O/tam$n.log 2>&1; $PY boss_pafta.py $n >> $O/tam$n.log 2>&1; grep -E "Error|bitti|pafta \(|KB" $O/tam$n.log) & while [ $(jobs -r | wc -l) -ge ${P:-2} ]; do sleep 1; done; done; wait
