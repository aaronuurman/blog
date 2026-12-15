---
layout: ../../../layouts/Page.astro
title: Linux
---

# Linux

## Get build info

```bash
uname -a
# Linux dark-side 5.6.14-300.fc32.x86_64 #1 SMP Wed May 20 20:47:32 UTC 2020
# x86_64 x86_64 x86_64 GNU/Linux
```

## Get kernel version

```bash
uname -r
# 5.6.14-300.fc32.x86_64
```

## See what services are available

```bash
ll /etc/systemd/system
```

## See what services are running

```bash
journalctl -ef
```

## See what is machine public ip

```bash
curl ipinfo.io/ip
```
