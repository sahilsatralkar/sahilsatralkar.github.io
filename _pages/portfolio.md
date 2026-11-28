---
title: "Portfolio"
permalink: /portfolio/
layout: page-custom
author_profile: false
remove_heading_permalinks: true
stylesheet_version: portfolio-artwork
description: "Explore four apps for iPhone and iPad, from a CarPlay driving logbook to a camera for your microscope."
---

<section class="ui-portfolio" aria-labelledby="portfolio-apps">
  <header class="ui-portfolio__intro">
    <h2 id="portfolio-apps">Apps on the App Store</h2>
    <p>Four apps I’ve built for iPhone, iPad, and CarPlay.</p>
  </header>
  <div class="ui-grid ui-grid--2 ui-portfolio__grid">
    {% for app in site.data.apps %}
    {% assign article = site.posts | where: "url", app.detail | first %}
    <article class="ui-app-card ui-app-card--{{ app.theme }}">
      <div class="ui-app-card__body">
        <header class="ui-app-card__header">
          <img class="ui-app-card__icon" src="{{ app.icon | prepend: '/assets/images/' | relative_url }}" width="64" height="64" alt="">
          <div>
            <p class="ui-app-card__metadata">
              <span class="ui-app-card__category">{{ app.category | escape }}</span>
              <span>{{ app.devices | escape }}</span>
            </p>
            <h3>
              {% if article %}
              <a class="ui-link" href="{{ article.url | relative_url }}">{{ app.name | escape }}</a>
              {% else %}
              {{ app.name | escape }}
              {% endif %}
            </h3>
          </div>
        </header>
        <p class="ui-app-card__description">{{ app.description | escape }}</p>
      </div>
      <div class="ui-app-card__preview">
        <img class="ui-app-card__artwork ui-app-card__artwork--companion" src="{{ app.companion | prepend: '/assets/images/' | relative_url }}" alt="{{ app.companion_alt | escape }}" loading="lazy" decoding="async">
        <img class="ui-app-card__artwork ui-app-card__artwork--primary" src="{{ app.screenshot | prepend: '/assets/images/' | relative_url }}" alt="{{ app.screenshot_alt | escape }}" loading="lazy" decoding="async">
      </div>
      <footer class="ui-app-card__actions">
        <a class="ui-button" href="{{ app.store }}" aria-label="View on the App Store: {{ app.name | escape }}">View on the App Store <span aria-hidden="true">↗</span></a>
        <a class="ui-link" href="{{ app.detail | relative_url }}" aria-label="{{ app.detail_label }}: {{ app.name | escape }}">{{ app.detail_label }}</a>
      </footer>
    </article>
    {% endfor %}
  </div>
</section>
