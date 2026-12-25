#!/bin/bash
# tam çekim: iki süreç yan yana, her biri 2 iş parçacığı
for n in "$@"; do (/tmp/bl/v/bin/python cekim.py $n > /tmp/bl/can/$n.log 2>&1; grep -E "Error|line [0-9]+, in|fizik|bitti" /tmp/bl/can/$n.log | tail -4; /tmp/bl/v/bin/python pafta.py $n 2>&1 | tail -3) & while [ $(jobs -r | wc -l) -ge 2 ]; do sleep 1; done; done; wait
