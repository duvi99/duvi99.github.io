---
title: 'Autonomous Navigation, Part 1: The Big Picture'
summary: Before a robot can drive itself, it has to answer three questions. This post explains localization, perception, path planning and control, how they form one navigation loop, and where ROS 2 and Gazebo fit in.
date: 2026-11-28
category: Methods
tags:
  - autonomous navigation
  - ROS2
  - robot simulation
cover: /images/uploads/Autonomous Rover and Navigation Loop.png
coverAlt: Abstract blue and green contour pattern
featured: true
draft: false
---

Give a robot a goal and tell it to get there on its own. Before it moves a single wheel, it has to work out three things. Where is it? What's around it? How does it get from here to the goal? Autonomous navigation is a robot or vehicle answering those questions and moving without a human in control.

This post covers the big picture, with no code yet. Later posts take each piece and build it, first in simulation and then on real robots.

### The three questions

#### 1. Where am I?

This is **localization**. A robot can't plan a move until it knows where it is, either in a global reference frame or on a local map. If localization is wrong, everything built on top of it is wrong too. Without it, the navigation loop can't even start.

#### 2. What's around me?

This is **perception**. The robot has to know what's around it, such as obstacles and free space, before it can move safely. It gets this from sensors like RGB cameras, RGB-D cameras, 2D and 3D LiDAR, and sonar. Some robots use a single sensor. Many fuse several types so that one sensor covers another's weak spots.

#### 3. How do I get to the goal?

This is **path planning**. Once the robot has a goal, it has to work out a route to it before it starts moving.

### Putting it together in a loop

![Flowchart of the navigation pipeline](/images/uploads/navigation-loop-light.png#light)
![Flowchart of the navigation pipeline](/images/uploads/navigation-loop-dark.png#dark)

_[Figure: the autonomous navigation loop. Localization → Perception → Path planning → Control → back to Localization]_

Answering the three questions gives us localization, perception and path planning. One piece is still missing. **Control** turns the plan into actual motor commands that move the robot along the path.

These four pieces run as a loop. The robot works out where it is, senses what's around it, plans, moves, and then starts over. For real autonomous operation, this loop has to run continuously at the rate the robot needs. It also needs recovery behaviors for when something goes wrong, for example when the robot loses track of where it is or its path gets blocked.

This is the simplest way to picture autonomous navigation, and it's still accurate. It also hides how hard the problem is. Each module has to do its own job well and pass information to the others on time.

### Why ROS exists

For a long time, research groups wrote navigation software from scratch for their own robots. Those systems worked on the robot they were built for, but moving them to a different robot was painful. ROS (Robot Operating System) grew out of that problem. Willow Garage published the first ROS code in 2007, and ROS 1.0 came out in 2010.

Despite the name, ROS isn't an operating system. It's a framework that sits between your code and the operating system. It gives you tools, libraries and a standard way for the programs on a robot to talk to each other.

ROS 1 had limits, including a central master that every program depended on. ROS 2 was built to fix those problems, and its first release came out in 2017. ROS 2 is decentralized, so nodes discover each other and communicate directly over DDS, with no master in the middle. ROS 1 ran mainly on Ubuntu Linux. ROS 2 also supports Windows and macOS, though the level of support varies by platform.

The [official ROS 2 documentation](https://docs.ros.org/en/jazzy/index.html) explains core concepts like nodes, topics, services and actions well. Use the docs that match your ROS 2 version and operating system.

#### Which ROS 2 version this series uses

Everything in this series is tested on **ROS 2 Jazzy**. If you're on Humble or Lyrical, most things should carry over with small changes. Distros older than Humble differ more, and some commands won't work as written, because many commands and package names depend on the version.

### Simulation and visualization

You don't need a physical robot to learn navigation. **Gazebo** simulates a robot and its world, including physics and sensors. **RViz2** shows you what the robot sees and thinks, such as its map, its position and its planned path. Both work with ROS 2.

In the next few posts we'll set up a simulated robot in Gazebo and go through it in detail. For a head start, try the [Gazebo getting started guide](https://gazebosim.org/docs/latest/getstarted/).
