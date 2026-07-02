---
title: Runtime diagnostics (SOVD)
summary: An SOVD-aligned diagnostics gateway serves the running system's entities, faults, and health over REST — fed off the control path.
externalLink:
  label: ASAM SOVD
  url: https://www.asam.net/standards/detail/sovd/
order: 4
---

taktora-medkit maps connector health transitions into SOVD components and DTCs with freeze-frames, and watches executor liveness and timing without touching the hot path. Entity tree, fault lists, worst-wins health rollup, operations, exclusive-access locks, and SSE event triggers — served over a ros2_medkit-compatible REST contract.
