---
title: Why I'm Writing This
summary: A short introduction to this site, what I plan to share here, and why writing in public helps me think more clearly about my work.
date: 2026-12-10
category: Notes
tags:
  - writing
  - graduate school
cover: /images/uploads/Golden Hour Farming Technology.png
coverAlt: Abstract topographic contour lines in shades of green
featured: true
draft: false
---

Some of the problems I've hit in robotics took an afternoon to fix. Others took weeks. The long ones usually went the same way: a confusing error, a pile of forum threads that almost matched my setup, lots of trial and error, and finally a fix that looked obvious afterward. A few months later I'd hit something similar and realize I couldn't remember how I'd solved it.

So I'm writing it all down. This series is a record of the technical problems I run into while learning agricultural robotics. I'm writing it so that anyone stuck on the same problem, me included, can get to the answer faster than I did.

### How I got into agricultural robotics

I got hooked in my sophomore year, when I started a project on an agricultural field robot. The literature review showed me how much researchers had already done. Robots were taking on some of farming's hardest problems, especially labor shortages and the push for precision agriculture. Two groups stuck with me: the agriculture and environment research at the [Australian Centre for Robotics (ACFR)](https://www.sydney.edu.au/engineering/our-research/research-centres-and-institutes/australian-centre-for-robotics/agriculture-and-the-environment.html#accordion-2b7703f8ae-item-1) at the University of Sydney, and the [agricultural robotics research at the University of Bonn](https://agrobotics.uni-bonn.de/research/index.html).

After that project, I chose greenhouse robotics for my undergraduate final project. It gave me a much better foundation in the field, and it showed me how different the problems are for an outdoor field robot compared with an indoor robot.

![Robot scanning its surrounding](/images/uploads/Autonomous%20Rover%20Scanning%20Golden%20Fields.png)

_Images you drag into the editor are uploaded with the article._

### What I'm working on now

I'm now doing agricultural robotics research at Oklahoma State University. Over the past few months I've had to teach myself a lot of the basics and procedures, and I'm still learning.

My research uses two robots. The first is a commercial mobile robot that we can program. Its low-level control is already handled, so I can spend my time on algorithms. The second is a custom robot I'm building from scratch, so the electronics, the low-level control and the high-level control are all my job. Between them, the two robots cover almost the whole stack, from wiring motors up to autonomous navigation.

### What to expect

Some posts will cover the basics of deploying a mobile robot with ROS 2: localization, mapping with existing tools, and autonomous navigation. Others will be short write-ups of very specific problems that might only appear on certain setups. Those are the posts I wish I'd found when I was stuck, and if one of them saves you a week, it's done its job.

### Before you follow along

Everything in this series was tested on my own setup. I try to keep things general, but your hardware, OS or package versions may be different from mine. Read each step with your own system in mind before you run it.
