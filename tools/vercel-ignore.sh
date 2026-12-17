#!/bin/bash
# Vercel Ignored Build Step (vercel.json ignoreCommand). exit 0 = build atla, exit 1 = deploy et.
# Atlanır: sadece notlar-kaynak/ (canlı slayt içeriği, sayfa GitHub'dan çeker), Kurul 3+ not sayfaları ve *.md değiştiyse.
# Kullanım (push'tan önce kontrol): bash tools/vercel-ignore.sh; echo $?   (0 = deploy harcamaz)
B=${VERCEL_GIT_PREVIOUS_SHA:-HEAD^}
git cat-file -e "$B^{commit}" 2>/dev/null || B=HEAD^
F=$(git diff --name-only "$B" HEAD) || exit 1
echo "$F" | grep -vE '^notlar-kaynak/|^notlar/kurul-([3-9]|[1-9][0-9]+)\.html$|\.md$|^$' | grep -q . && exit 1
exit 0
