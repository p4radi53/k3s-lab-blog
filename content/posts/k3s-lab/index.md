---
title: "My own k3s cluster in the cloud I didn't need at all - part 1"
date: 2026-12-31
description: "An ACL surgery, lots of free time and a €20 budget: why I built a k3s cluster from scratch that I didn't need, and what it taught me."
summary: "End of December, an ACL injury and way too much free time. So I built a Kubernetes cluster nobody asked for: plain VMs on Hetzner, k3s and no shortcuts. Why Kubernetes, why the cloud and not a Pi, and why it was harder than I thought."
tags: ["k3s-lab"]
aliases: ["/posts/hello-k3s-lab/"]
---

> **Note:** Part of k3s-lab: a small k3s cluster on Hetzner Cloud built from scratch with Terraform and Ansible and run through Argo CD. Welcome to the Kubernetes series.

> **Note:** I wrote this post myself, mostly by dictating it. AI (Claude) helped with the editing: it split the text into sections and ordered them, made the tables, cut filler, fixed grammar and style, added the highlights, a few linking sentences, and wrote the description.

End of December - it's Christmas and partying time. For me though - an ACL injury (a heavy knee injury) and the first weeks of recovery after surgery. That was my starting point. Lots of free time and lots of pain, physical pain, which could only be dulled by a different kind of pain: a hard problem for my mind. So that became my getaway struggle. I wanted to make myself do something that interests me and that would also be hard, just because.

The ==infrastructure project is now archived== publicly under [this link](https://github.com/p4radi53/k3s-lab-archive). I've moved the actual infra to a private repo and I'm developing it further there. The public version, though, is the one from when I reached a point I was satisfied with.

A bit about my background. I'm a Senior Data Engineer, working mostly on data pipelines in Databricks, with some GenAI and backend programming experience. I don't do cloud or DevOps professionally, although I understand many of the concepts that helped me build such a cluster. So don't feel scared if you don't understand everything right away: I'll dive deeper into the concepts in the next posts.

## Achieving more with the clankers (AI usage)

A year ago it might've seemed impossible to me to make my own Kubernetes cluster. Things changed tho, with the slop machines getting better and better. Although, honestly, the task still wasn't that simple.

I didn't write a single piece of code in the repo. However, I'd say 90% of the decisions came directly from me. These are the ways I used Claude for the project:

- Researching best practices
- Providing example solutions to a problem, with their ups and downs. I usually knew what I wanted to achieve, from my work experience; I just didn't know exactly how to achieve it
- Writing the manifests and debugging issues on the cluster

I'll make a separate post about the development cycle I used for this project ;)

## Why Kubernetes

I wanted to ==LEARN==. That's it. I always felt like it was a technology I didn't really understand, especially the admin side, because I had only used it as a developer. If someone actually wants to self-host something, I'd really encourage them to use Docker containers on a single node.

What I wanted to learn:

- The Kubernetes control plane: how it works internally
- Resource types: Deployments, StatefulSets, autoscaling
- Security and networking: VPN, what to open publicly, pod isolation, permissions, RBAC and OIDC, secret storage
- GitOps practices, Helm, Kustomize
- Monitoring: log and metric collection, dashboards and alerting
- Backup automation
- Tools: Argo CD, Terraform, Cloudflare

## Making it hard on purpose

The task is supposed to be hard. Fuck the easy life, fuck being lazy. So: ==plain VMs==, with ==Ansible== automating the scripting on the nodes, starting with the installation of ==k3s==, a lighter Kubernetes distribution that I really recommend for learning. No managed Kubernetes, like the one Hetzner Cloud provides, which would give me the Kubernetes control plane out of the box (too easy).

## What surprised me the most during the project

"KUBERNETES IS HARD" - yeah, yeah, everyone says that but... It really surprised me how complex the cluster's security and networking are: making sure workloads are isolated, so that a compromised pod can't escape, attack other pods and take over the whole cluster. These were the parts that were hardest for me to understand, probably because I had the least exposure to such problems up until now. However, it was a great chance to learn security and networking, which are very important skills in today's AI era. I'll describe the complexities I ran into in the next posts.

## Why the cloud, not a Raspberry Pi

At first I wanted a standard Kubernetes learning project: two or three Raspberry Pis with some HDDs, as a fully private home lab. I already run a project on a Raspberry Pi, bought a couple of years ago, before RAM prices spiked. In 2026 they went so high that more Pis just seemed unaffordable. So I chose Hetzner Cloud, the cheapest option, with a budget of ==20 euros a month==.

Why not AWS, GCP or Azure? Mostly the price. Here is the comparison AI made in December 2026:

| Provider (region) | Main: 2 vCPU, 4 GB | Worker: 8 GB | Per month |
|---|---|---|---|
| **Hetzner** (Falkenstein) | CX23: €5.49 | CX33 (4 vCPU): €8.49 | **€14.98** |
| DigitalOcean (Frankfurt) | Basic 2 vCPU / 4 GB: $24 | Basic 4 vCPU / 8 GB: $48 | $72 |
| Google Cloud (europe-west3) | e2-medium: $31.51 | e2-standard-2 (2 vCPU): $63.02 | $94.53 |
| AWS (eu-central-1) | t3.medium: $35.04 | t3.large (2 vCPU): $70.08 | $105.12 |
| Azure (Germany West Central) | B2s: $35.04 | B2ms (2 vCPU): $70.08 | $105.12 |

> **Note:** December 2026 list prices, excl. VAT. Hetzner with 23% VAT: €18.43.

And the Raspberry Pi plan, in numbers: what the boards cost in Poland, what they burn in
electricity, and when they would pay off against Hetzner. The actual price of such a cluster would be about $200–300 higher because of the HDDs, the power supplies and the coolers.

| Setup | Upfront | Electricity per month | Pays off after |
|---|---|---|---|
| 2× Raspberry Pi 5, 8 GB | ~$490 | ~$2.10 | ~26 months |
| 3× Raspberry Pi 5, 8 GB | ~$740 | ~$3.10 | ~41 months |
| Hetzner (CX23 + CX33) | $0 | none (~$21 a month, all in) | n/a |

> **Note:** Boards only (~$247 each), ~5 W per Pi, 1.04 zł/kWh, 3.65 zł per dollar.

I decided to go with the cloud, knowing I'd probably remove the whole cluster after about a month.

## What's next

Next up:

- **Building the cluster:** plain Hetzner VMs, Terraform and Ansible, and getting k3s running

This is the first part of a series about this project. Writing these posts is also my way of recollecting the knowledge I've gathered, putting it in order in my own head. I hope you take some lessons from my mistakes and my way of thinking, and maybe correct me here and there. Have fun! 🐒
