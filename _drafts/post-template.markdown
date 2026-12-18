---
# Copy this file into _posts/ as YYYY-MM-DD-short-title.markdown to publish it.
# Files in _drafts/ are never published; preview them locally with:
#   bundle exec jekyll serve --drafts
layout: post
title: "Post template"
date: 2026-12-18 12:00:00 +0000

# OffSec posts: the offsec tag plus one or more section tags from _data/offsec.yml.
tags: [offsec, evasion]

# ML & AI or Miscellaneous posts use a category instead:
# categories: ML
# categories: misc

# Optional cover image, shown under the title and used when the post is shared.
image: /assets/images/posts/post-template/example.png
image_alt: Diagram of a beacon calling back to a redirector
---

Keep images for a post in their own folder, e.g. `assets/images/posts/post-template/`.
File names are case-sensitive once deployed, so `Example.PNG` and `example.png`
are different files.

## A plain Markdown image

![Diagram of a beacon calling back to a redirector](/assets/images/posts/post-template/example.png)

## An image with a caption

{% include figure.html src="/assets/images/posts/post-template/example.png" alt="Diagram of a beacon calling back to a redirector" caption="Captions can use *Markdown* and `code`." %}

Click any image in a post to see it full size.

## Callouts

> [!NOTE]
> Background the reader should know.

> [!TIP]
> A quicker way to do something.

> [!IMPORTANT]
> Something the reader must not miss.

> [!WARNING] OPSEC
> Text after the marker becomes the title, like this one.

> [!CAUTION]
> Something that can break a box or get you caught.

## Code

{% highlight bash %}
# Terminess: the Terminus console font with Nerd Font icons
nmap -sC -sV -oA scans/initial 10.10.10.0/24 && echo "done" | tee -a log.txt
{% endhighlight %}

```powershell
Get-Process | Where-Object { $_.Name -eq "lsass" } | Select-Object Id, Name
```
