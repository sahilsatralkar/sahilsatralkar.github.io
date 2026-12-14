---
title: "Portfolio"
permalink: /portfolio/
layout: page-custom
show_title: false
author_profile: false
remove_heading_permalinks: true
stylesheet_version: portfolio-badge-titles
description: "Explore apps for iPhone and iPad, from a CarPlay driving logbook to a camera for your microscope."
---

<section class="ui-portfolio" aria-labelledby="portfolio-apps">
  <header class="ui-portfolio__intro">
    <h1 id="page-title" class="ui-kicker">{{ page.title }}</h1>
    <h2 id="portfolio-apps">Apps on the App Store</h2>
    <p>{{ site.data.apps | size }} apps I’ve built for iPhone, iPad, and CarPlay.</p>
  </header>
  <div class="ui-grid ui-grid--2 ui-portfolio__grid">
    {% for app in site.data.apps %}
    {% assign article = site.posts | where: "url", app.detail | first %}
    <article class="ui-app-card">
      <div class="ui-app-card__body">
        {% include app-icon.html app=app %}
        <p class="ui-meta">{{ app.category | escape }} <span>{{ app.devices | escape }}</span></p>
        <h3>
          {% if article %}
            <a href="{{ article.url | relative_url }}">{{ app.name | escape }}</a>
          {% else %}
            {{ app.name | escape }}
          {% endif %}
        </h3>
        <p>{{ app.description | escape }}</p>
        <a class="ui-app-card__badge" href="{{ app.store }}">
          <img src="{{ '/assets/images/download-on-the-app-store.svg' | relative_url }}" width="120" height="40" alt="Download {{ app.name | escape }} on the App Store">
        </a>
      </div>
      <img class="ui-app-card__phone" src="{{ app.preview | prepend: '/assets/images/' | relative_url }}" width="588" height="1200" alt="{{ app.screenshot_alt | escape }}" loading="lazy">
      <details>
        <summary>More screenshots</summary>
        <div class="ui-app-card__gallery">
          <img src="{{ app.screenshot | prepend: '/assets/images/' | relative_url }}" alt="{{ app.screenshot_alt | escape }}" loading="lazy">
          <img src="{{ app.companion | prepend: '/assets/images/' | relative_url }}" alt="{{ app.companion_alt | escape }}" loading="lazy">
        </div>
      </details>
    </article>
    {% endfor %}
  </div>
</section>

{% include apps-in-practice.html
  title="See my apps in action"
  description="Follow Apps in Practice for short videos on how to use my apps."
%}
