---
layout: page-custom
title: "About"
permalink: /about/
author_profile: false
show_title: false
remove_heading_permalinks: true
stylesheet_version: about-profile
description: "About Sahil Satralkar, an iOS engineer and open-source contributor with 12 years of software development experience across mobile apps and enterprise systems."
---

<div class="ui-about">
  <header class="ui-hero">
    <div>
      <p class="ui-kicker">Sangli, India</p>
      <h1 id="page-title">Sahil Satralkar</h1>
      <p class="ui-about__role">iOS Engineer &amp; Open-Source Contributor</p>
      <p class="ui-summary">I build native iOS apps with SwiftUI and UIKit, from architecture and testing through App Store release. My background spans consumer apps and enterprise banking systems.</p>
      <div class="ui-actions">
        <a class="ui-button" href="{{ '/portfolio/' | relative_url }}">View portfolio <span aria-hidden="true">→</span></a>
        <a class="ui-link" href="{{ '/contact/' | relative_url }}">Get in touch <span aria-hidden="true">→</span></a>
      </div>
    </div>
    <div class="ui-about__portrait">
      <img src="{{ '/assets/images/bio-photo.jpg' | relative_url }}" alt="Portrait of Sahil Satralkar" width="1162" height="1460">
    </div>
  </header>

  <section class="ui-section" aria-labelledby="about-experience">
    <h2 class="ui-section__title" id="about-experience">Experience</h2>
    <ol class="ui-about__timeline" role="list">
      <li>
        <span class="ui-about__dates">Apr 2026 – Present</span>
        <div class="ui-about__entry">
          <h3>Independent iOS Developer</h3>
          <p>My independent work includes Core Data and CloudKit sharing in TidyTempo, photo and video capture with AVFoundation in Microscope App, and SwiftData session logging in Cold Plunge Timer &amp; Log.</p>
          <p>I also contribute to Firefox for iOS and OpenClaw, improving iOS interfaces, test automation, and developer tooling.</p>
        </div>
      </li>
      <li>
        <span class="ui-about__dates">May 2022 – Mar 2026</span>
        <div class="ui-about__entry">
          <h3>iOS Engineer</h3>
          <p class="ui-about__organization">Mutual Mobile, a Grid Dynamics company</p>
          <p>Owned iOS delivery from requirements and architecture through TestFlight, App Store release, and maintenance. Introduced Swift snapshot testing for Experian’s SwiftUI components and mentored engineers through code reviews and release support.</p>
          <p>Modernized an internal image comparison tool with Python and OpenCV, cutting processing time for 1,300+ images from <strong>100 minutes to under 2 minutes</strong>.</p>
          <p class="ui-about__recognition"><strong>Grid Dynamics recognition</strong> Engineer of the Year in the Mobile category in 2024 and 2025, plus a 2024 Certificate of Appreciation for client work and App Store delivery.</p>
        </div>
      </li>
      <li>
        <span class="ui-about__dates">Feb 2016 – Apr 2022</span>
        <div class="ui-about__entry">
          <h3>Family Business &amp; Independent iOS Development</h3>
          <p>Worked in the family real estate business while building Aquarium Life with SwiftUI and Core Data. Also did contract work on Cheffy, fixing RxSwift issues and updating login and onboarding from Figma designs.</p>
        </div>
      </li>
      <li>
        <span class="ui-about__dates">Jun 2008 – Jan 2016</span>
        <div class="ui-about__entry">
          <h3>Technology Analyst, Infosys</h3>
          <p>Progressed from Systems Engineer to Technology Analyst. Built online banking features and backend integrations using Java, SQL, ETL, and Oracle Service Bus.</p>
        </div>
      </li>
    </ol>
  </section>

  <div class="ui-grid ui-grid--2 ui-about__details">
    <section aria-labelledby="about-projects">
      <h2 class="ui-section__title" id="about-projects">Open source</h2>
      <ul class="ui-about__projects" role="list">
        <li>
          <a class="ui-link" href="https://github.com/sahilsatralkar/iOSImageOptimizerTool">iOS Image Optimizer Tool</a>
          <p>A command-line tool for finding unused assets and image optimization opportunities in iOS projects.</p>
        </li>
        <li>
          <a class="ui-link" href="https://github.com/sahilsatralkar/SwiftChartInteractions">SwiftChartInteractions</a>
          <p>A Swift package that adds crosshairs, tooltips, range selection, and zoom to Swift Charts.</p>
        </li>
        <li>
          <a class="ui-link" href="https://github.com/sahilsatralkar/Aquarium-life">Aquarium Life</a>
          <p>Source code for an aquarium manager built with SwiftUI, Core Data, and CloudKit.</p>
        </li>
      </ul>
    </section>
    <section aria-labelledby="about-skills">
      <h2 class="ui-section__title" id="about-skills">Technical focus</h2>
      <dl class="ui-about__skills">
        <div>
          <dt>Native iOS</dt>
          <dd>Swift, SwiftUI, UIKit, SwiftData, Core Data, CloudKit, AVFoundation, StoreKit 2, App Intents</dd>
        </div>
        <div>
          <dt>Testing and delivery</dt>
          <dd>Swift Testing, XCTest, XCUITest, snapshot testing, Instruments, TestFlight, App Store Connect</dd>
        </div>
        <div>
          <dt>Product quality</dt>
          <dd>Accessibility, localization, performance, and maintainable architecture</dd>
        </div>
      </dl>
    </section>
  </div>

  <section class="ui-section ui-about__credentials" aria-labelledby="about-credentials">
    <h2 class="ui-section__title" id="about-credentials">Education &amp; certification</h2>
    <div class="ui-grid ui-grid--2">
      <div>
        <h3>Bachelor of Engineering, Mechanical Engineering</h3>
        <p>Shivaji University · Distinction · 2008</p>
      </div>
      <div>
        <h3>iOS Lead Essentials Certification</h3>
        <p>Essential Developer Academy · March 2024</p>
      </div>
    </div>
  </section>
</div>
