#!/usr/bin/env bash
# Sets the live address everywhere it must be absolute: sitemap.xml, robots.txt,
# and the share-image tags WhatsApp/Facebook read. Run once the subdomain is live:
#
#   ./set-site-url.sh https://boards.shaikhenterprices.in
#
# Safe to re-run with a different address.
set -euo pipefail

url="${1:-}"
url="${url%/}"
if [[ ! "$url" =~ ^https?://[A-Za-z0-9.-]+$ ]]; then
  echo "Usage: $0 https://your-subdomain.shaikhenterprices.in" >&2
  exit 1
fi

cd "$(dirname "$0")"

# Remember the current address so a re-run replaces it instead of stacking.
old="SITE_URL"
[[ -f .site-url ]] && old="$(cat .site-url)"

sed -i "s#${old}#${url}#g" sitemap.xml robots.txt

for page in index.html services.html contact.html; do
  path="/${page}"
  [[ "$page" == "index.html" ]] && path="/"
  # og:image must be absolute for link previews.
  sed -i -E "s#<meta property=\"og:image\" content=\"[^\"]*\">#<meta property=\"og:image\" content=\"${url}/images/og-image.png\">#" "$page"
  # Canonical + og:url: add once, then keep updated.
  if grep -q 'rel="canonical"' "$page"; then
    sed -i -E "s#<link rel=\"canonical\" href=\"[^\"]*\">#<link rel=\"canonical\" href=\"${url}${path}\">#" "$page"
    sed -i -E "s#<meta property=\"og:url\" content=\"[^\"]*\">#<meta property=\"og:url\" content=\"${url}${path}\">#" "$page"
  else
    sed -i "s#  <meta name=\"theme-color\"#  <link rel=\"canonical\" href=\"${url}${path}\">\n  <meta property=\"og:url\" content=\"${url}${path}\">\n  <meta name=\"theme-color\"#" "$page"
  fi
done

echo "$url" > .site-url
echo "Site address set to ${url}"
