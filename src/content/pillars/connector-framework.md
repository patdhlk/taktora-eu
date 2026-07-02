---
title: Connector framework
claim: One plugin surface, every protocol. EtherCAT, Zenoh, CAN, J1939, and MQTT ship as reference implementations.
docsUrl: https://docs.rs/taktora-connector-host
order: 3
---

Typed channels with codec-pluggable payloads — JSON, MessagePack, or fixed-width binary — plus uniform health and reconnect semantics. Same `ChannelWriter` / `ChannelReader` types every connector reuses; protocol-specific connectors plug into an `Executor` through one well-defined seam. Even the MVVM UI connector rides it.
