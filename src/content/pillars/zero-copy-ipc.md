---
title: Zero-copy IPC
claim: Real-time inter-process messaging that never touches the heap on the hot path.
docsUrl: https://docs.rs/taktora-connector-transport-iox
order: 1
---

Built on [iceoryx2](https://github.com/eclipse-iceoryx/iceoryx2). Payloads ride a typed envelope through shared memory; sender and receiver share the same bytes — no serialization, no allocation, no copy.
