---
layout: home-custom
title: "Sahil Satralkar"
author_profile: false
permalink: /
remove_heading_permalinks: true
stylesheet_version: home-profile
---

<div class="ui-home">
  <header class="ui-home__hero">
    <div class="ui-home__identity">
      <p class="ui-home__role">Independent iOS engineer</p>
      <h1 id="page-title">Sahil Satralkar</h1>
    </div>
    <div class="ui-home__portrait">
      <img src="{{ site.author.avatar | relative_url }}" alt="Portrait of Sahil Satralkar" width="1162" height="1460">
    </div>
    <div class="ui-home__intro">
      <p>I build native apps for iPhone and iPad with SwiftUI and UIKit, from architecture and testing through App Store release.</p>
      <div class="ui-cluster ui-home__actions">
        <a class="ui-button" href="#home-apps">Explore my apps</a>
        <a class="ui-link" href="{{ '/about/' | relative_url }}">About me</a>
      </div>
    </div>
  </header>

  <section class="ui-section" aria-labelledby="home-apps">
    <header class="ui-home__section-header">
      <h2 class="ui-section__title" id="home-apps">Apps on the App Store</h2>
      <a class="ui-link ui-home__arrow-link" href="{{ '/portfolio/' | relative_url }}"><span>View full portfolio</span> <span aria-hidden="true">→</span></a>
    </header>
    <div class="ui-grid ui-grid--2 ui-home__app-grid">
      {% for app in site.data.apps %}
      <article class="ui-app-card ui-app-card--{{ app.theme }} ui-home__app">
        <div class="ui-home__app-art">
          <img src="{{ app.icon | prepend: '/assets/images/' | relative_url }}" width="64" height="64" alt="" loading="lazy" decoding="async">
        </div>
        <div class="ui-home__app-body">
          <p class="ui-home__app-platform">{{ app.devices | escape }}</p>
          <h3>{{ app.name | escape }}</h3>
          <p class="ui-home__app-summary">{{ app.summary | escape }}</p>
          <a class="ui-link ui-home__arrow-link ui-home__store-link" href="{{ app.store }}" aria-label="App Store: {{ app.name | escape }}"><span>App Store</span> <span aria-hidden="true">↗</span></a>
        </div>
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="ui-section ui-home__experience" aria-labelledby="home-experience">
    <div>
      <h2 class="ui-section__title" id="home-experience">Experience &amp; open source</h2>
      <p>I have 12 years of software development experience across mobile apps and enterprise systems. Before going independent, I took iOS projects from requirements to release at Mutual Mobile, a Grid Dynamics company.</p>
      <p>I contribute to Firefox for iOS and OpenClaw, with work across iOS interfaces, test automation, and developer tooling.</p>
    </div>
    <a class="ui-link ui-home__arrow-link" href="{{ '/contact/' | relative_url }}"><span>Get in touch</span> <span aria-hidden="true">→</span></a>
  </section>
</div>
