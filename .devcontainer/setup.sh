set -eu

sudo chown node:node node_modules apps/rateq/node_modules apps/rateq/wasm/target
pnpm install --frozen-lockfile
pnpm --dir apps/rateq install --frozen-lockfile
pnpm build:rateq
