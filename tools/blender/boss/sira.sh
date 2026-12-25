#!/bin/bash
# önizleme sırası: /tmp/bl/boss/sira.txt içindeki numaraları teker teker çeker
cd "$(dirname "$0")"; F=/tmp/bl/boss/sira.txt
while [ -s $F ]; do l=$(head -1 $F); n=${l%% *}; sed -i 1d $F; ./bak.sh $l > /tmp/bl/boss/bak$n.log 2>&1; done
