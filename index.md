---
layout: home-custom
title: "Sahil Satralkar"
author_profile: false
permalink: /
remove_heading_permalinks: true
stylesheet_version: home-profile
---

<div class="ui-home">
  <header class="ui-hero">
    <div>
      <p class="ui-kicker">Independent iOS engineer</p>
      <h1 id="page-title">I build native apps <span class="ui-accent">for iPhone and iPad</span> <span class="ui-summary">with SwiftUI and UIKit, from architecture and testing through App Store release.</span></h1>
      <div class="ui-actions">
        <a class="ui-button" href="#home-apps">Explore my apps <span aria-hidden="true">↓</span></a>
        <a class="ui-link" href="{{ '/about/' | relative_url }}">About me <span aria-hidden="true">→</span></a>
      </div>
    </div>
    {% include devices.html screens="microscope rooms drive" %}
  </header>

  <section class="ui-section" aria-labelledby="home-apps">
    <header class="ui-row">
      <h2 class="ui-section__title" id="home-apps">Apps on the App Store</h2>
      <a class="ui-link" href="{{ '/portfolio/' | relative_url }}">View full portfolio <span aria-hidden="true">→</span></a>
    </header>
    <div class="ui-home__apps">
      {% for app in site.data.apps %}
      <article>
        {% include app-icon.html app=app %}
        <div>
          <p class="ui-meta">{{ app.devices | escape }}</p>
          <h3>{{ app.name | escape }}</h3>
          <p>{{ app.summary | escape }}</p>
        </div>
        <a class="ui-link" href="{{ app.store }}" aria-label="App Store: {{ app.name | escape }}">App Store <span aria-hidden="true">↗</span></a>
      </article>
      {% endfor %}
    </div>
  </section>

  {% include apps-in-practice.html
    title="Apps in Practice"
    description="Explore my apps through short tutorials, feature walkthroughs and practical tips."
  %}

  <section class="ui-section ui-home__experience" aria-labelledby="home-experience">
    <div>
      <h2 class="ui-section__title" id="home-experience">Experience &amp; open source</h2>
      <p>I have 12 years of software development experience across mobile apps and enterprise systems. Before going independent, I took iOS projects from requirements to release at Mutual Mobile, a Grid Dynamics company.</p>
      <p>I contribute to Firefox for iOS and OpenClaw, with work across iOS interfaces, test automation, and developer tooling.</p>
    </div>
    <a class="ui-link" href="{{ '/contact/' | relative_url }}"><span>Get in touch</span> <span aria-hidden="true">→</span></a>
  </section>
</div>
