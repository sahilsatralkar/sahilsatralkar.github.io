---
layout: single
title: "How I Built Driving Hours Tracker with AI, from Keyword Research to the App Store"
date: 2026-11-24
permalink: /blog/building-driving-hours-tracker-with-ai/
categories: [iOS Development, Indie Development, AI]
tags: [SwiftUI, CarPlay, MapKit, StoreKit 2, ASO, Codex, App Store]
header:
  teaser: /assets/images/driving-hours-tracker-overview.png
---

I started **Driving Hours Tracker** after spotting the phrase “driving hours tracker” while doing App Store optimisation (ASO) research in Astro.

I pictured a learner trying to remember how much time they’d spent behind the wheel. By the time I shipped, the same logbook could record a practice drive, a commute, or a road trip, and you could start it from the car.

[Download Driving Hours Tracker on the App Store](https://apps.apple.com/app/id6784896171)

<img class="align-center" src="/assets/images/driving-hours-tracker-overview.png" alt="Driving Hours Tracker Overview in Dark Mode, with a seven-day chart and a prominent Record button" width="980" height="2000" style="width:clamp(215px, 35%, 320px); margin-block:1.75rem 0.75rem;" />

*Overview shows the past seven days and recent drives above the Record button. These screenshots use sample drives.*

## What the app does today

Driving Hours Tracker is designed for **iPhone on iOS 26 or later** and is available in **English, French, German, Spanish, and Marathi**. The App Store listing is localised separately in US English, French, German, and Spanish. [App Store compatibility and languages](https://apps.apple.com/us/app/driving-hours-tracker/id6784896171)

- **Record a drive.** Start, pause, resume, or end on iPhone or through native CarPlay controls. The timer works offline. With location access, MapKit shows a live 2D or 3D map and lets you revisit the recorded route afterwards. You can hand over turn-by-turn navigation to Apple Maps and set an optional notification when Auto-end stops a drive.
- **Use iPhone controls outside the app.** The app has a Home Screen widget, Control Centre controls, and a Live Activity on the Lock Screen and Dynamic Island. Siri and Shortcuts can control recording and look up saved drives or practice progress. On supported devices, Apple Intelligence can help answer questions about your driving.
- **Keep a logbook.** See recent drives and weekly totals, set a practice goal, search and filter your history, and add notes. Choose miles or kilometres and personalise your vehicle. The logbook lives on the phone and can sync through private iCloud when available.
- **Do more with Pro.** Monthly and Lifetime purchases use StoreKit 2. Both unlock unlimited recording, multiple vehicles, detailed Insights, Collections, and PDF exports.

The iPhone interface also supports VoiceOver, Voice Control, Larger Text, Dark Interface, Differentiate Without Color Alone, Sufficient Contrast, and Reduced Motion.

## 1. Find a niche with Astro

I connected Codex to the **Astro MCP server** so I could compare keyword popularity, estimated difficulty, and the apps already appearing in search results. In the first pass I looked at 284 keyword entries across ten storefronts. In the US, “driving hours tracker” scored 33 for popularity and 23 for difficulty. “Driving logger” came in at 29 and 21. These were Astro’s research scores at the time, and both searches sounded like something the app could actually help with. [How Astro reports keyword data](https://tryastro.app/docs/data-overview-keywords/)

The words changed from country to country. US results pointed me towards student drivers, permits, and driving logs. In Australia, “learner logbook” fit the way people talked about practice. In Canada, broad “logbook” searches often led to mileage and expense apps. I added India and Marathi to the research later, bringing the set to 317 entries.

## 2. Read the reviews and decide what to build

I asked Codex to help analyse negative App Store reviews of competing apps. People complained about lost recordings, unreliable GPS, intrusive ads, and trouble signing in. One request caught my attention. Reviewers were asking those apps to support CarPlay. Starting the timer from the dash made sense, but it also made me wonder what would happen when the driver parked, disconnected, and forgot to stop it.

That became **Auto-end drive**. If you turn it on, an active recording can end automatically after CarPlay disconnects and the selected delay passes. Reconnect during that delay and the recording continues. When the app ends a drive this way, it uses the saved disconnect time as the finish, so the waiting time stays out of the total.

“Never lose a learner drive” was the line I put in my first brief. I wanted the timer to survive ordinary interruptions and the logbook to be useful without an app account. Learners could set a goal and export a record to refer to when filling out their licensing office’s forms. I wrote separate briefs for recording, onboarding, and purchases so Codex and I could work through each set of decisions without reopening the whole design.

## 3. Get CarPlay approval and widen the scope

I applied for Apple’s **CarPlay Driving Task** entitlement. Once it was approved, I had a clearer idea of what belonged on the dashboard. Show the selected vehicle and give the driver an obvious way to start a recording. Keep the longer review and editing tasks on the phone. [CarPlay for developers](https://developer.apple.com/carplay/)

Working through planned routes with Codex changed who I thought the app was for. Someone might already have a destination in Apple Maps, or they might know the way and simply want a record. Neither case depended on being a learner. I kept navigation in Apple Maps and let Driving Hours Tracker record the journey, with the same logbook for practice drives, commutes, and road trips.

<img class="align-center" src="/assets/images/driving-hours-tracker-carplay-dashboard.png" alt="The native Driving Hours Tracker CarPlay screen showing the selected vehicle, last drive, and Start Drive button" width="800" height="480" loading="lazy" style="width:min(85%, 680px); margin-block:1.75rem 0.75rem;" />

*The CarPlay dashboard keeps the selected vehicle and Start Drive in view.*

## 4. Build and test the recording flow

A tap on **Record** writes the start to the phone before the interface confirms that recording has begun. The phone, CarPlay, and companion controls all work with the same session. If you pause for a break, the app keeps that interval out of the recorded driving time.

I built the iPhone interface in SwiftUI. Core Location supplies the samples for the route, and MapKit draws it. The timer and location capture run independently, so a drive still has a duration if usable GPS data is unavailable. Codex helped carry the same recording rules through the controls, the saved-drive screens, and the tests.

I tried Auto-end in my car and saw the recording finish after CarPlay disconnected. I used Xcode to exercise the reconnect case. On a separate iPhone test, I ended a short drive and expected to see **Save** or **Discard**. The distance was unavailable, so the distance check never triggered. I added a time check on both iPhone and CarPlay. A recording under a minute now offers the same choice even when distance is unavailable.

Back on the phone, I wanted to recognise a drive at a glance. I put recent drives below the weekly chart and gave each one a recap with the map, time, estimated distance, and the start and finish where available. Notes gave learners a place to jot down what they practised and road trippers a way to remember a stop.

<img class="align-center" src="/assets/images/driving-hours-tracker-drive-detail.png" alt="A saved drive showing a blue route on a native map, estimated distance, drive time, and average speed, framed in a silver iPhone" width="980" height="2000" loading="lazy" style="width:clamp(215px, 35%, 320px); margin-block:1.75rem 0.75rem;" />

*The saved drive pairs the route with the time and distance from the same recording.*

## 5. Give the app a simpler setup and a new icon

The original onboarding was cinematic, with artwork leading people through several screens. While I was concentrating on recording, I pared it back to Location and Notifications. Once I knew the app would serve both learners and everyday drivers, I could give each person a more useful first run.

The shipped flow starts by asking what you want to track. Learners can set a practice goal. Everyone else can go straight to vehicle setup. I used an example drive from Serra Park to the Apple Park Visitor Center to show what the app can save before asking for location access. Notifications are optional, and the Pro offer comes at the end.

<img class="align-center" src="/assets/images/driving-hours-tracker-onboarding-dark.png" alt="Dark Mode onboarding showing the example route and the Enable Location button" width="980" height="2000" loading="lazy" style="width:clamp(215px, 35%, 320px); margin-block:1.75rem 0.75rem;" />

*Onboarding shows a sample drive before asking for location access.*

I had also been working on the icon. My first version showed a road receding into the distance. I settled on a cognac steering wheel on charcoal and assembled the layers in Apple’s Icon Composer, with a monochrome version for the Tinted appearance. The same artwork appears on the launch screen and paywall. [Apple Design Resources](https://developer.apple.com/design/resources/)

<img class="align-center" src="/assets/images/driving-hours-tracker-icon.png" alt="Driving Hours Tracker app icon, a solid cognac steering wheel on a charcoal background" width="512" height="512" loading="lazy" style="width:clamp(112px, 22%, 170px); margin-block:1.75rem 0.75rem;" />

*The finished Driving Hours Tracker icon.*

## 6. Let learners try a real practice goal

While preparing for launch, I switched from RevenueCat to native StoreKit 2 and settled on two ways to buy Pro. Monthly can offer an introductory trial to eligible users, and Lifetime is a one-time purchase for the same features.

I also revisited what a learner could do for free. If you download an hours tracker to work towards a goal, you should get to see a saved drive count towards it. I let people set or edit a goal while they still have one of their three free recording starts available. Saved drives remain available when the allowance runs out or a subscription ends.

<img class="align-center" src="/assets/images/driving-hours-tracker-insights.png" alt="Driving Hours Tracker Insights showing a week of recorded time in a line chart, framed in a silver iPhone" width="980" height="2000" loading="lazy" style="width:clamp(215px, 35%, 320px); margin-block:1.75rem 0.75rem;" />

*Pro Insights lets a driver review time, distance, or estimated average speed by day, week, or month.*

## 7. Check accessibility before submitting

I used SwiftUI previews and focused Xcode tests to revisit the same screens with different iOS settings. A sample logbook helped me reproduce issues in the charts, while onboarding fixtures let me return to the same step after a fix. Here’s what came out of those checks. [Accessibility on the App Store](https://apps.apple.com/us/app/driving-hours-tracker/id6784896171#accessibility)

- **VoiceOver.** I gave each day in the Overview chart a spoken label with its time and distance, and put the selected vehicle in the toolbar button’s label.
- **Voice Control.** The Insights control accepts “Metric” and the visible choice as names. I checked the labels and exercised switching metrics in a focused simulator test.
- **Larger Text.** Overview stacks its totals when they run out of room, and widgets and collection titles can wrap. Tests at the largest accessibility size caught a clipped Marathi caption in Insights. A focused rerun checked the repair.
- **Dark Interface.** I checked screens in Light and Dark and adapted the collection covers and report preview. The exported PDF keeps its print-friendly styling.
- **Differentiate Without Color Alone.** Overview uses distinct shapes for time and distance, and selection controls use names and checkmarks.
- **Sufficient Contrast.** I checked the paywall and recording controls with Increase Contrast enabled, used white text on black for the purchase button in that setting, and adjusted the Live Activity Stop symbol.
- **Reduced Motion.** The Dynamic Island Pause and Resume control stays the same size and dims on press.

## 8. Turn the app into an App Store listing

I returned to Astro when it was time to write the listing. I used **Driving Logger** as the US subtitle and **Conduite accompagnée** for the French listing. The name stayed the same across all four storefront localisations. In the app, Marathi was part of the same work on labels, chart units, and layout as the other languages.

<img class="align-center" src="/assets/images/driving-hours-tracker-marathi.png" alt="Overview in Dark Mode with the seven-day chart, recent drives, and units localised in Marathi" width="980" height="2000" loading="lazy" style="width:clamp(215px, 35%, 320px); margin-block:1.75rem 0.75rem;" />

*Overview in Marathi, with localised dates, chart labels, and units.*

I used a sample logbook for screenshots of Overview, a saved drive, a practice goal, and a report. For the CarPlay panel I connected my iPhone to Apple’s standalone CarPlay Simulator on the Mac. That gave me a dashboard capture to put beside the iPhone view.

<img class="align-center" src="/assets/images/driving-hours-tracker-carplay-app-store.png" alt="The English Driving Hours Tracker App Store screenshot pairing the CarPlay dashboard with the iPhone Overview" width="990" height="2151" loading="lazy" style="width:clamp(230px, 41%, 360px); margin-block:1.75rem 0.75rem;" />

*The English App Store artwork pairs the native CarPlay dashboard with Overview on iPhone.*

I checked purchases on a device with TestFlight. A fresh sandbox account let me see what a first-time customer would see. I filled in the privacy and accessibility details in App Store Connect and prepared review notes for the app’s main flows.

## 9. Respond to App Review and ship

Apple’s first response asked for more information under Guideline 2.1. The reviewer wanted to see a normal session on a physical iPhone, starting from launch, and asked who the app was for, how to reach its features, and which services it used. I recorded onboarding and a short drive and used Codex to draft the response and setup instructions. [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/#app-completeness)

Version 1.0 went live after the follow-up. I soon shipped 1.1 to smooth scrolling in the Drives list and improve how the keyboard behaves during vehicle setup. [Driving Hours Tracker version history](https://apps.apple.com/app/id6784896171)

## What happened after launch

I treated the first week as a chance to make the most of any launch boost. Sensor Tower has seen search rankings rise and then drop around the end of the first week for some new apps. Apple lists downloads as one factor in search rankings. I watch impressions to see whether people are finding the listing and first-time downloads to see how often that visibility turns into installs. I want to see both keep coming after launch week. [Sensor Tower’s launch observations](https://sensortower.com/blog/why-app-store-keyword-rankings-drop-dramatically-seven-days-after-launch) · [Apple’s search ranking factors](https://developer.apple.com/app-store/discoverability/)

I started **Apps in Practice** to publish how-to videos for Driving Hours Tracker. Each video description uses a dedicated App Store campaign link. In App Store Connect I can see which first-time downloads Apple attributes to that link and start measuring YouTube as a way for people to find the app. [Apps in Practice on YouTube](https://www.youtube.com/@AppsInPractice) · [The channel’s App Store campaign link](https://apps.apple.com/app/apple-store/id6784896171?pt=128315351&ct=AppsInPractice&mt=8) · [Apple’s campaign measurement guide](https://developer.apple.com/help/app-store-connect-analytics/acquisition/campaign-links)

I also moved the research keywords onto the live app in Astro and started tracking competitors. That brought me back to “driving hours tracker,” the phrase that started the project. These are the iPhone rankings and keyword scores Astro recorded in **November 2026**. [How Astro reports keyword data](https://tryastro.app/docs/data-overview-keywords/)

| App Store storefront | Rank | Popularity | Difficulty |
| --- | ---: | ---: | ---: |
| United States | #5 | 40 | 17 |
| United Kingdom | #5 | 28 | 7 |
| Australia | #4 | 28 | 13 |
| Canada | #5 | 5 | 9 |
