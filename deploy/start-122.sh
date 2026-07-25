#!/usr/bin/env bash
set -euo pipefail

app_root="${UTAR_APP_ROOT:-/www/wwwroot/utar-english-graduation/current}"
env_file="${UTAR_ENV_FILE:-/srv/company-data-assets/utar-english-graduation/runtime.env}"

test -d "${app_root}/public"
test -f "${app_root}/server.mjs"
test -f "${env_file}"

set -a
# shellcheck disable=SC1090
source "${env_file}"
set +a

export HOST="${HOST:-127.0.0.1}"
export PORT="${PORT:-3017}"
export PUBLIC_DIR="${PUBLIC_DIR:-${app_root}/public}"
export DATA_DIR="${DATA_DIR:-/srv/company-data-assets/utar-english-graduation/data}"
export COOKIE_SECURE="${COOKIE_SECURE:-true}"

exec /usr/bin/node "${app_root}/server.mjs"
