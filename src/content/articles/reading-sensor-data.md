---
title: What I learned cleaning a season of sensor data
summary: Sample article. A methods-focused post is a good way to share practical lessons that never make it into a paper.
date: 2026-11-28
category: Methods
tags: [data, sensors, python]
cover: /images/uploads/sample-water.jpg
coverAlt: Abstract blue and green contour pattern
featured: true
---

> **Sample article.** Replace or delete this from the admin portal.

Raw data from the field always needs work before analysis. Here's a short example of the kind of code you can include:

```python
import pandas as pd

df = pd.read_csv("readings.csv", parse_dates=["time"])
df = df[df["value"].between(0, 0.6)]
daily = df.resample("D", on="time")["value"].mean()
```
