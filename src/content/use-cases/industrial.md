---
title: Industrial automation
summary: EtherCAT SubDevice integration and CAN/SocketCAN connectors out of the box. Same connector seam for both.
externalLink:
  label: ETG (EtherCAT Technology Group)
  url: https://www.ethercat.org/
order: 2
---

Drive a SubDevice's process data through a strongly-typed connector. CAN frames flow through the same `ChannelWriter` / `ChannelReader` API. EtherCAT device descriptions (ESI XML) compile to typed Rust drivers at build time — no runtime parsing. And a `no_std` motion core generates cyclic setpoints for CiA 402 servo drives in CSP mode.
