---
title: "Writing a post: a formatting guide"
subtitle: Everything this blog can display, in one place. Keep it as a reference, then delete it.
tags: [guide]
math: true
---

Every post is a Markdown file in the `_posts` folder, named `YYYY-MM-DD-short-title.md`. The first paragraph, like this one, becomes the excerpt shown on the home page and in the post list.

## Headings and text

Use `##` for section headings and `###` for subsections. Write *italics* with single asterisks, **bold** with double, and [links](https://pages.github.com/) with square brackets followed by the URL in parentheses.

> Block quotes start with a `>` and work well for a key definition or a quote from a paper you're discussing.

## Math

Add `math: true` to a post's front matter and LaTeX works. Wrap math in double dollar signs. Inside a sentence it stays inline, like $$\phi = V_p / V_b$$, and on its own lines it becomes a centered equation:

$$
q = -\frac{k}{\mu}\,\nabla p
$$

## Code

Fence code with three backticks and name the language for highlighting:

```python
import numpy as np

def porosity(segmented: np.ndarray) -> float:
    """Fraction of voxels labeled as pore (1) in a binary image."""
    return segmented.mean()
```

## Tables

| Sample | Porosity | Permeability (mD) |
|---|---:|---:|
| Berea sandstone | 0.20 | 250 |
| Indiana limestone | 0.15 | 10 |

The values above are placeholders.

## Images

Put image files in `assets/images/` and reference them like this:

```markdown
![Micro-CT slice of a sandstone sample](/assets/images/my-figure.png)
```

## Front matter options

The block between the `---` lines at the top of each post controls it:

```yaml
---
title: My post title
subtitle: Optional one-line summary under the title
tags: [lbm, carbonates]
math: true        # only if the post has equations
---
```
