#!/bin/sh
# Builds src/assets/engine.wasm. Needs Rust with the wasm32-unknown-unknown target.
set -e
cd "$(dirname "$0")"
cargo build --release --locked --target wasm32-unknown-unknown
cp target/wasm32-unknown-unknown/release/jsonbro_website_engine.wasm ../src/assets/engine.wasm
