---
layout: page-custom
title: "Contact"
permalink: /contact/
author_profile: false
show_title: false
remove_heading_permalinks: true
stylesheet_version: contact-channels
description: "Contact Sahil Satralkar on LinkedIn or X about iOS app builds, feature updates, and technical consultations."
---

{% assign linkedin = site.author.links | where: "label", "LinkedIn" | first %}
{% assign x_profile = site.author.links | where: "label", "Twitter" | first %}

<header class="ui-hero ui-contact">
  <div>
    <p class="ui-kicker">{{ page.title }}</p>
    <h1 id="page-title">Let’s work <span class="ui-accent">together</span></h1>
    <p class="ui-summary">Tell me about your app idea or what you’d like to improve. I work on iOS app builds, feature updates, and technical consultations.</p>
    <ul class="ui-actions ui-contact__links" aria-label="Contact channels">
      <li>
        <a class="ui-button" href="{{ linkedin.url }}">LinkedIn <span aria-hidden="true">↗</span></a>
        <span>{{ site.author.name | escape }}</span>
      </li>
      <li>
        <a class="ui-link" href="{{ x_profile.url }}">X (Twitter) <span aria-hidden="true">↗</span></a>
        <span>@{{ x_profile.url | split: '/' | last | escape }}</span>
      </li>
    </ul>
  </div>
  {% include devices.html screens="overview plunge rooms" %}
</header>
