#!/bin/sh
# Usage: ./set-domain.sh https://yourdomain.com  (updates the already-built out/ folder, no Node needed)
[ -z "$1" ] && echo "Give the domain, e.g. https://yourdomain.com" && exit 1
D=$(echo "$1" | sed 's#/*$##')
grep -rl 'https://www.example.com' out | xargs sed -i "s#https://www.example.com#$D#g"
echo "Domain set to $D"
