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
# Private folder outside the website (domains/soyestudio.com/private) for the contact form keys.
# A keys file uploaded to _incoming/ is moved there, then removed from the web folder.
PRIV="$(cd ../.. && pwd)/private"
mkdir -p "$PRIV/rate" && chmod 700 "$PRIV"
if [ -f _incoming/contact-config.php ]; then
  mv -f _incoming/contact-config.php "$PRIV/contact-config.php"
  chmod 600 "$PRIV/contact-config.php"
fi
rm -rf _incoming
git fetch -q --depth 1 origin staging-site
git reset -q --hard FETCH_HEAD
git clean -qfd
git gc -q --auto
