#!/bin/sh
# Pulls the latest staging build into this folder (staging.soyestudio.com).
# A Hostinger cron job runs it every 5 minutes. The live site is not touched.
set -e
cd "$(dirname "$0")"
if [ ! -d .git ]; then
  rm -f default.php
  git init -q
  git remote add origin https://github.com/sarojbc71/soyestudio.git
fi
git fetch -q --depth 1 origin staging-site
git reset -q --hard FETCH_HEAD
git clean -qfd
git gc -q --auto
