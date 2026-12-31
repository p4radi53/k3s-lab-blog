---
title: "My own k3s cluster in the cloud I didn't need at all"
date: 2026-12-31
description: "An example post with headings, a list and a code block."
summary: "An example post with headings, a list and a code block."
tags: ["meta"]
---

> **Note:** This blog is part of k3s-lab: a small k3s cluster on Hetzner Cloud, built with Terraform and Ansible and run through Argo CD. This is the first post of the series.

End of December: an ==ACL injury== and the first week of recovery after surgery. That was my starting point. Lots of free time and lots of pain, physical pain, which could only be dulled by a different kind of pain: a hard problem for my mind. So that became my getaway struggle. I wanted to make myself do something that interests me and that would also be hard, just because.

The infrastructure project is now archived publicly under this link, I've moved the actual infra to the private repo and I'm developing it further there. The public version although is the one when I reached the point I was satisfied with.

## Achieving more with the clankers (AI usage)

A year ago it might've seemed to me impossible to make my own kubernetes cluster. Things changed tho, with the slop machines getting better and better. Although honeslty the task wasn't that simple still.

I didn't write any piece of code in the repo. However - I'd say 90% of decisions come directly from me - these are the ways I used Claude for the project. 

- Researching best practices
- Providing me with example solutions to the problem with ups and downs - I usually knew what I wanted to achieve, which came from my working experience - I just didn't know how to achieve it exactly 
- Writing the manifests and debugging the issues on the cluster.

I'll make a separate post about the development cycle I used for this project ;)

## Why Kubernetes

I wanted to LEARN. That's it. I always felt like it was a technology I didn't really understand, especially ==the admin side==, because I had only used it as a developer. If someone wanted to actually self host something - I'd really encourage them to use Docker containers on a single node. 

## Why the cloud, not a Raspberry Pi

At first I wanted a standard Kubernetes learning project: two or three Raspberry Pis with some HDDs, as a fully private home lab. I already run a project on a Raspberry Pi, bought a couple of years ago, before RAM prices spiked. In 2026 they went so high that more Pis just seemed unaffordable. So I chose Hetzner Cloud, the cheapest option, with a budget of ==20 euros a month==.

## Making it hard on purpose

The task is supposed to be hard. Fuck the easy life, fuck being lazy. So: ==plain VMs==, with Ansible automating scripting on the nodes, starting with the installation of k3s, a lighter Kubernetes distribution that I really recommend for learning. No managed Kubernetes, like the one Hetzner Cloud provides. Why not AWS, GCP or Azure? Mostly the price. Here is the comparison AI made in December 2026:

| Provider (region) | Main: 2 vCPU, 4 GB | Worker: 8 GB | Per month |
|---|---|---|---|
| **Hetzner** (Falkenstein) | CX23: €5.49 | CX33 (4 vCPU): €8.49 | **€14.98** |
| DigitalOcean (Frankfurt) | Basic 2 vCPU / 4 GB: $24 | Basic 4 vCPU / 8 GB: $48 | $72 |
| Google Cloud (europe-west3) | e2-medium: $31.51 | e2-standard-2 (2 vCPU): $63.02 | $94.53 |
| AWS (eu-central-1) | t3.medium: $35.04 | t3.large (2 vCPU): $70.08 | $105.12 |
| Azure (Germany West Central) | B2s: $35.04 | B2ms (2 vCPU): $70.08 | $105.12 |

> **Note:** On-demand list prices from December 2026, excluding VAT, 730 hours a month, servers
> only. Hetzner's total includes two public IPv4 addresses (€0.50 each), a 40–80 GB disk and
> 20 TB of traffic; with 23% VAT it comes to about €18.43. 

## What surprised me the most during the project

KUBERNETES IS HARD. What surprised me most was how complex the cluster's security and networking are: making sure workloads are isolated, so that ==a compromised pod can't escape==, attack other pods and take over the whole cluster. I'm still not sure my setup is secure, I wouldn't trust it 100% if I were you. However, it was a great chance to learn security and networking, which are such important skills in today's AI era.

## What's next

This is the first part of a series about this project. I hope you take some lessons from my mistakes and my way of thinking, and maybe correct me here and there. Have fun!
