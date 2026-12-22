FROM rust:1-trixie AS wasm
RUN cargo install wasm-bindgen-cli --version 0.2.130 --locked

FROM node:22-trixie
RUN apt-get update && apt-get install -y --no-install-recommends sudo \
    && echo "node ALL=(root) NOPASSWD: /usr/bin/chown" > /etc/sudoers.d/node
RUN npm install -g pnpm@10.34.9
COPY --from=wasm /usr/local/cargo/bin/wasm-bindgen /usr/local/bin/
USER node
ENV PATH="/home/node/.cargo/bin:${PATH}"
RUN curl --proto '=https' --tlsv1.2 -fsSL https://sh.rustup.rs -o /tmp/rustup-init.sh \
    && sh /tmp/rustup-init.sh -y --profile minimal --target wasm32-unknown-unknown
