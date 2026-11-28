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

<div class="ui-contact">
  <header class="ui-contact__intro">
    <h1 id="page-title">Let’s work together</h1>
    <p>Tell me about your app idea or what you’d like to improve. I work on iOS app builds, feature updates, and technical consultations.</p>
  </header>

  <ul class="ui-contact-links" role="list" aria-label="Contact channels">
    <li>
      <a href="{{ linkedin.url }}">
        <span class="ui-contact-links__icon ui-contact-links__icon--linkedin" aria-hidden="true">in</span>
        <span class="ui-contact-links__profile">
          <strong>LinkedIn</strong>
          <span>{{ site.author.name | escape }}</span>
        </span>
        <span class="ui-contact-links__arrow" aria-hidden="true">↗</span>
      </a>
    </li>
    <li>
      <a href="{{ x_profile.url }}">
        <span class="ui-contact-links__icon" aria-hidden="true">𝕏</span>
        <span class="ui-contact-links__profile">
          <strong>X (Twitter)</strong>
          <span>@{{ x_profile.url | split: '/' | last | escape }}</span>
        </span>
        <span class="ui-contact-links__arrow" aria-hidden="true">↗</span>
      </a>
    </li>
  </ul>
</div>
