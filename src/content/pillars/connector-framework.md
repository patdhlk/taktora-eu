---
title: Connector framework
claim: One plugin surface, every fieldbus. EtherCAT, Zenoh, and CAN ship as reference implementations.
docsUrl: https://docs.rs/taktora-connector-host
order: 3
---

Typed channels with codec-pluggable payloads, uniform health and reconnect semantics. Same `ChannelWriter` / `ChannelReader` types every connector reuses; protocol-specific connectors plug into an `Executor` through one well-defined seam.
