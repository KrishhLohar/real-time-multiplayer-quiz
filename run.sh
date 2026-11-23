#!/bin/sh
set -eu
cd "$(dirname "$0")"
LOCAL_NODE="../../.tools/node-runtime/node_modules/node/bin"
if [ -d "$LOCAL_NODE" ]; then PATH="$(pwd)/$LOCAL_NODE:$PATH"; export PATH; fi
if [ ! -d node_modules ]; then npm ci; fi
npm run build
exec npm start
