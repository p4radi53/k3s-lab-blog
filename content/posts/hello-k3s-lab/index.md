---
title: "Hello, k3s-lab"
date: 2026-12-31
description: "An example post with headings, a list and a code block."
summary: "An example post with headings, a list and a code block."
tags: ["meta"]
---

This blog is part of k3s-lab: a small k3s cluster on Hetzner Cloud, built with Terraform and
Ansible and run through Argo CD.

## Why

Writing it down is the fastest way to find out what I actually understood:

- What broke, and why
- What I tried and dropped
- The commands that fixed it

## How

Most posts end with something you can run:

```bash
kubectl get nodes -o wide
kubectl -n argocd get applications
```

### A detail

Inline code like `kubectl` picks up the orange accent.
