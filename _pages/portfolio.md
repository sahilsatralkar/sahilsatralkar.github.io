---
title: "Portfolio"
permalink: /portfolio/
layout: page-custom
author_profile: false
remove_heading_permalinks: true
stylesheet_version: portfolio-artwork
description: "Explore four apps for iPhone and iPad, from a CarPlay driving logbook to a camera for your microscope."
apps:
  - name: "Driving Hours Tracker"
    category: Travel
    devices: iPhone + CarPlay
    description: "Log practice drives and road trips from your iPhone or CarPlay. Revisit saved routes and see how close you are to your practice-hours goal."
    icon: driving-hours-tracker-icon.png
    screenshot: driving-hours-tracker-drive-detail.png
    screenshot_alt: "A saved drive with its route map, distance, and duration"
    companion: driving-hours-tracker-carplay-dashboard.png
    companion_alt: "The CarPlay dashboard with a Start Drive button"
    store: https://apps.apple.com/us/app/driving-hours-tracker/id6784896171
    detail: /blog/building-driving-hours-tracker-with-ai/
    detail_label: How I built it
    theme: driving
  - name: "Cleaning Schedule: TidyTempo"
    category: Productivity
    devices: iPhone + iPad
    description: "Plan recurring chores room by room, get reminders, and see what’s due. With Pro, share a household and assign tasks to family members."
    icon: tidytempo-icon.png
    screenshot: tidytempo-rooms.jpg
    screenshot_alt: "A grid of rooms showing which cleaning tasks are due"
    companion: tidytempo-ipad-activity.jpg
    companion_alt: "TidyTempo’s cleaning activity calendar on iPad"
    store: https://apps.apple.com/us/app/cleaning-schedule-tidytempo/id6791917151
    detail: /apps/cleaning-schedule/support
    detail_label: App support
    theme: tidytempo
  - name: "Microscope App"
    category: Photo & Video
    devices: iPhone
    description: "Pair your iPhone with a physical microscope and a compatible eyepiece adapter. Align the camera, then capture photos and video through the eyepiece."
    icon: microscope-app-icon.png
    screenshot: microscope-app-device-amoeba.png
    screenshot_alt: "An amoeba in the live camera view of Microscope App"
    companion: microscope-app-gem-detail.jpg
    companion_alt: "Blue and amber details of a gemstone viewed through a microscope"
    store: https://apps.apple.com/us/app/microscope-app/id6784896706
    detail: /blog/building-microscope-app-with-codex/
    detail_label: How I built it
    theme: microscope
  - name: "Cold Plunge Timer & Log"
    category: Health & Fitness
    devices: iPhone
    description: "Time cold plunges and ice baths with a free timer and Live Activities. With Pro, save duration, water temperature, and notes to see your progress over time."
    icon: cold-plunge-app-icon.png
    screenshot: cold-plunge-timer-running.png
    screenshot_alt: "An active cold plunge session with a timer and a progress ring"
    companion: cold-plunge-stats-dark.jpg
    companion_alt: "Cold plunge streak and session statistics in dark mode"
    store: https://apps.apple.com/us/app/cold-plunge-timer-log/id6768260349
    detail: /blog/building-cold-plunge-timer-log-with-ai/
    detail_label: How I built it
    theme: plunge
---

<section class="ui-portfolio" aria-labelledby="portfolio-apps">
  <header class="ui-portfolio__intro">
    <h2 id="portfolio-apps">Apps on the App Store</h2>
    <p>Four apps I’ve built for iPhone, iPad, and CarPlay.</p>
  </header>
  <div class="ui-grid ui-grid--2 ui-portfolio__grid">
    {% for app in page.apps %}
    <article class="ui-app-card ui-app-card--{{ app.theme }}">
      <div class="ui-app-card__body">
        <header class="ui-app-card__header">
          <img class="ui-app-card__icon" src="{{ app.icon | prepend: '/assets/images/' | relative_url }}" width="64" height="64" alt="">
          <div>
            <p class="ui-app-card__metadata">
              <span class="ui-app-card__category">{{ app.category | escape }}</span>
              <span>{{ app.devices | escape }}</span>
            </p>
            <h3>{{ app.name | escape }}</h3>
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
