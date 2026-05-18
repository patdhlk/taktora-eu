---
title: Robotics control loops
summary: Closed-loop control with deterministic IPC between perception, planning, and actuation processes — without paying the cost of ROS-style transport overhead.
externalLink:
  label: iceoryx2 on Eclipse
  url: https://projects.eclipse.org/projects/technology.iceoryx
order: 1
---

Robotics stacks often pay 10×–100× their compute budget in message serialization. taktora moves the data without copying or allocating, so the control loop runs at the rate the hardware demands, not the rate the middleware tolerates.
