#!/usr/bin/env bash
set -euo pipefail

expected_runner="v3-122-renmaiquan"
target_root="/www/wwwroot/utar-english-graduation"
data_root="/srv/company-data-assets/utar-english-graduation"
releases_root="${target_root}/releases"
current_link="${target_root}/current"
package_root="${UTAR_PACKAGE_ROOT:?UTAR_PACKAGE_ROOT is required}"
release_sha="${UTAR_RELEASE_SHA:?UTAR_RELEASE_SHA is required}"
initial_password="${UTAR_INITIAL_PASSWORD:?UTAR_INITIAL_PASSWORD is required}"
account_username="${UTAR_ACCOUNT_USERNAME:-yizhuoli}"
pm2_process="utar-english-graduation"
health_url="http://127.0.0.1:3017/api/health"

test "${RUNNER_NAME:-}" = "${expected_runner}"
test -d "${package_root}/public"
test -f "${package_root}/server.mjs"
test -f "${package_root}/start-122.sh"
[[ "${release_sha}" =~ ^[0-9a-f]{7,64}$ ]]

mkdir -p "${releases_root}" "${data_root}/data"
chmod 700 "${data_root}" "${data_root}/data"

runtime_env="${data_root}/runtime.env"
if [[ ! -f "${runtime_env}" ]]; then
  session_secret="$(/usr/bin/openssl rand -hex 48)"
  umask 077
  {
    printf 'ACCOUNT_USERNAME=%q\n' "${account_username}"
    printf 'INITIAL_PASSWORD=%q\n' "${initial_password}"
    printf 'SESSION_SECRET=%q\n' "${session_secret}"
    printf 'COOKIE_SECURE=true\n'
    printf 'HOST=127.0.0.1\n'
    printf 'PORT=3017\n'
    printf 'DATA_DIR=%q\n' "${data_root}/data"
  } > "${runtime_env}"
  chmod 600 "${runtime_env}"
fi

release_dir="${releases_root}/${release_sha}"
if [[ ! -d "${release_dir}" ]]; then
  staging="${releases_root}/.${release_sha}.staging"
  test ! -e "${staging}"
  mkdir -p "${staging}"
  cp -a "${package_root}/public" "${staging}/public"
  cp -a "${package_root}/server.mjs" "${staging}/server.mjs"
  cp -a "${package_root}/start-122.sh" "${staging}/start-122.sh"
  chmod 755 "${staging}/start-122.sh"
  mv "${staging}" "${release_dir}"
fi

previous_target=""
if [[ -L "${current_link}" ]]; then
  previous_target="$(readlink -f "${current_link}")"
fi

ln -sfn "${release_dir}" "${current_link}"

if /usr/bin/pm2 describe "${pm2_process}" >/dev/null 2>&1; then
  UTAR_APP_ROOT="${current_link}" UTAR_ENV_FILE="${runtime_env}" \
    /usr/bin/pm2 restart "${pm2_process}" --update-env
else
  UTAR_APP_ROOT="${current_link}" UTAR_ENV_FILE="${runtime_env}" \
    /usr/bin/pm2 start "${current_link}/start-122.sh" \
      --name "${pm2_process}" \
      --interpreter /bin/bash
fi

for attempt in 1 2 3 4 5 6 7 8 9 10; do
  if /usr/bin/curl -fsS "${health_url}" |
    /usr/bin/grep -q '"ok":true'; then
    /usr/bin/pm2 save
    printf 'UTAR deployment healthy: %s\n' "${release_sha}"
    exit 0
  fi
  sleep 1
done

if [[ -n "${previous_target}" && -d "${previous_target}" ]]; then
  ln -sfn "${previous_target}" "${current_link}"
  UTAR_APP_ROOT="${current_link}" UTAR_ENV_FILE="${runtime_env}" \
    /usr/bin/pm2 restart "${pm2_process}" --update-env
fi

printf 'UTAR deployment health check failed; previous release restored when available.\n' >&2
exit 1
