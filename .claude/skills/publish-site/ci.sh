#!/bin/sh
# Runs .github/workflows/site.yml in Docker, the same file GitHub runs.
# Only the upload and the deploy are left out, those need GitHub itself.
# Needs act 0.2.99 or newer: gh extension install nektos/gh-act
set -eu
cd "$(git rev-parse --show-toplevel)"
# act only looks at the default socket, other Docker contexts have to be passed on
DOCKER_HOST=$(docker context inspect -f '{{.Endpoints.docker.Host}}')
export DOCKER_HOST
gh act pull_request --rm --pull=false --container-daemon-socket=- "$@"
