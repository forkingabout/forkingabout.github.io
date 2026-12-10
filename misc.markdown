---
layout: page
title: Misc 
permalink: /misc/
---

<ul>
  {% for post in site.categories.misc %}
    <li>
      <span>{{ post.date | date: "%b %-d, %Y" }}</span> — 
      <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
    </li>
  {% endfor %}
</ul>

