#!/bin/bash
# taslak: iki süreç yan yana
for n in "$@"; do (timeout 175 /tmp/bl/v/bin/python cekim.py $n --taslak --hero > /tmp/bl/can/$n.log 2>&1; grep -E "Error|line [0-9]+, in c|bitti|kuruldu" /tmp/bl/can/$n.log | tail -3; [ -f /tmp/bl/can/$(printf %02d $n)_hero.png ] && /tmp/bl/v/bin/python boyama.py $n) & while [ $(jobs -r | wc -l) -ge 2 ]; do sleep 1; done; done; wait
