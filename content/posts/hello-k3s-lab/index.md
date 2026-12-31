---
title: "Why I built a Kubernetes cluster I didn't need, and why it was so much fun"
date: 2026-12-31
description: "An example post with headings, a list and a code block."
summary: "An example post with headings, a list and a code block."
tags: ["meta"]
---

> **Note:** This blog is part of k3s-lab: a small k3s cluster on Hetzner Cloud, built with Terraform and Ansible and run through Argo CD. This is the first post of the series.

End of December: an ACL injury and the first week of recovery after surgery. That was my starting point. Lots of free time and lots of pain, physical pain, which could only be dulled by a different kind of pain: a hard problem for my mind. So that became my solution. I wanted to make myself do something that interests me and that would also be hard, because I really like doing hard things.

## The questions

You might ask what made me take on such a terrible task in the first place. Who would want to set up a Kubernetes cluster, and for what? In the self-hosting world, things are usually much simpler: a few virtual machines or some Docker Compose containers. And why would I set it up in the cloud? These are the questions I'd like to answer.

## Why Kubernetes

First, the decision to go with Kubernetes. I wanted to learn it. I always felt it was a technology I didn't really understand, especially the admin side, because I had only used it as a developer. That's why I chose it. I wouldn't recommend it, though, to someone who just wants to self-host things. That is much simpler with a bare VM or a Docker setup, and on a single node I would almost always recommend Docker containers over something this complicated.

## Why the cloud, not a Raspberry Pi

I also have my own project on a Raspberry Pi, which I bought a couple of years ago, before RAM prices spiked. That brings me to the second question: why use the cloud instead of self-hosting at home? At first I really wanted to do a standard Kubernetes learning project: buy two or three Raspberry Pis and set them up as a Kubernetes cluster with some HDDs, as a fully private home lab. The problem is that RAM prices went so high in 2026 that it just seemed unaffordable. So I chose Hetzner Cloud, the cheapest option, and set a budget of 20 euros a month that I want to stay within.

## Making it hard on purpose

The task is supposed to be hard. Fuck the easy life, fuck being lazy. So we're going with plain VMs, with Ansible automating everything, starting with the installation of k3s: a lighter Kubernetes distribution that I really recommend, especially for learning. That also means no managed Kubernetes, like the one Hetzner Cloud provides. Why not AWS, GCP or Azure? Mostly the price: Hetzner was the cheapest. Here is the comparison I made:

| Provider (region) | Main: 2 vCPU, 4 GB | Worker: 8 GB | Per month |
|---|---|---|---|
| **Hetzner** (Falkenstein) | CX23: €5.49 | CX33 (4 vCPU): €8.49 | **€14.98** |
| DigitalOcean (Frankfurt) | Basic 2 vCPU / 4 GB: $24 | Basic 4 vCPU / 8 GB: $48 | $72 |
| Google Cloud (europe-west3) | e2-medium: $31.51 | e2-standard-2 (2 vCPU): $63.02 | $94.53 |
| AWS (eu-central-1) | t3.medium: $35.04 | t3.large (2 vCPU): $70.08 | $105.12 |
| Azure (Germany West Central) | B2s: $35.04 | B2ms (2 vCPU): $70.08 | $105.12 |

> **Note:** On-demand list prices from December 2026, excluding VAT, 730 hours a month, servers
> only. Hetzner's total includes two public IPv4 addresses (€0.50 each), a 40–80 GB disk and
> 20 TB of traffic; with 23% VAT it comes to about €18.43. On the other four, disks, public IPv4
> addresses and outbound traffic cost extra, and the AWS, Azure and Google Cloud worker sizes have
> only 2 vCPUs at that price.

## What surprised me

What surprised me most in the whole project was how complex the cluster's security and networking are: making sure workloads are isolated, so that a compromised pod can't escape, attack other pods and take over the whole cluster. I'm still not sure my current setup is secure, but it seems secure enough. So this was also a great opportunity to learn security and networking, which are such important skills in today's AI era.

## What's next

This is the first part of a series of posts about this project. I really hope you have fun reading it, that you can take some lessons from my mistakes and my way of thinking, and maybe correct me here and there. Have fun!
