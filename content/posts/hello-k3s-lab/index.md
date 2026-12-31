---
title: "Why I've built a Kubernetes I didn't need - and why it was so much fun"
date: 2026-12-31
description: "An example post with headings, a list and a code block."
summary: "An example post with headings, a list and a code block."
tags: ["meta"]
---

End of December, an ACL injury and, first week of reconvalescence after the surgery. This was my starting point. Lots of free time, lots of pain, physical pain, which only could be mitigated by, mind pain. So that's my solution. I wanted to bring myself to do something in which I'm interested in as well as. Which would be hard for me because I really like doing hard things.

You probably would ask me, what would made made me start such a terrible task to start with? First of all, who would want to set up a Kubernetes cluster, and for what purposes? In the tech space where self-hosting is usually much easier on. Using just virtual machines or some Docker Compose containers. Also, why, why would I set it up in a cloud? So, these are the questions that I'd like to answer.

First of all, the, decision for a Kubernetes cluster. I wanted to learn Kubernetes. I felt always like this is the space that this is the technology which I don't really understand much, especially from the administering purposes, because I've been using it only as a developer. So, this is my decision for it. I wouldn't recommend it though for someone who just wants to self host things. These are much simpler, Using a bar VM or a Docker container setup, and this one is, actually something that most probably I would recommend to set up a Docker container setup instead of such complicated things on one node, and that's it. I have also my own project with a Raspberry Pi, which I've bought a cou- a couple of years ago before the RAM prices spike. And that brings me to the second point where why would I use cloud if, and not self host things on my own? So, the idea is that, I really wanted at first to do a standard Kubernetes learning project, which means buying two or three Raspberry Pis and set them up as a Kubernetes cluster with some HDD disk, just at my own home as a home lab, fully private. But, the problem is that the RAM prices in 2026 went so high up that, it just seems unaffordable. And, I've chosen the Hetzner Cloud, which was the least pricey thing. And I've set up my, monthly budget to 20 euros per month. And this is a, quota that I would like to fit in.

The task is supposed to be hard. Fuck easy life, fuck, being lazy. So we are go going full bare mode VMs with Ansible to automate scripting first, installation of K3S, which is the, easier, Kubernetes, instance, which I really recommend, especially for learning purposes, And thus, we are not using any managed Kubernetes like which Hetzner Hetzner Cloud provides. Why not use AWS, GCP, or Azure? Just because of the price? Hetzner was the, cheapest, and here is my pricing comparison that I did.

pricing comparison table

What surprised me overall in this whole project, I think it was the, overall complexity and security of the Kubernetes cluster inside it, the networking parts, and making sure that, the container namespaces are isolated so that a compromised pod cannot escape and attack other pods and, claim all of the cluster. I'm still not sure that, the current solution that I have is, secure, but, it seems secure enough. So this was also a very good opportunity for me to learn security and networking, which are, are so important skills in today's AI era. So

So this is the part, the, the first part of a series of, posts that I will be posting about this project. I really hope that you, have fun reading it, that you can extract some, learning lessons from my mistakes and my way of thinking, and, maybe correct me in some ways. So, have fun.

This blog is part of k3s-lab: a small k3s cluster on Hetzner Cloud, built with Terraform and
Ansible and run through Argo CD.

