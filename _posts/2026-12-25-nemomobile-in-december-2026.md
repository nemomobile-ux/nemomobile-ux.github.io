---
layout: post
title:  Nemomobile in December 2026
excerpt: December brought a preview of the new home screen, Nemo on the Xiaomi Pad 6, a reworked browser,
    messaging with contact names, word prediction, three new themes, a repository of Sailfish OS apps, and UI tests
    in the CI of the Glacier apps.
modified: 2026-12-25
author: jmlich
tags: ["Glacier", "Kremnium", "Maliit", "Testing", "Sailfish OS apps"]
image:
  feature: 2026-12-25-nemomobile-in-december-2026/themes.png
  teaser: 2026-12-25-nemomobile-in-december-2026/themes.png
  thumb: 2026-12-25-nemomobile-in-december-2026/themes.png
  alt: Glacier Settings in a dark purple theme, with the list of settings on the left and the About page on the right
comments:
  host: mastodon.social
  username: nemomobile
  id: 117851514864789995
---

December brought a preview of the new home screen, Nemo on the Xiaomi Pad 6, a reworked browser, messaging with
contact names, word prediction, three new themes, a repository of Sailfish OS apps, and UI tests in the CI of the
Glacier apps.


## A new home screen is coming

[neochapay](https://github.com/neochapay) is working on a new UI for Glacier Home. It has a home screen with a dock
where you arrange apps by drag and drop, an app drawer with search, and a two-stage notification shade with quick
settings and a media player card. Notifications are grouped by app, the app switcher shows previews with rounded
corners, and a three-finger swipe takes a screenshot. It is still in development in
[pull request #276](https://github.com/nemomobile-ux/glacier-home/pull/276).

<video width="300" style="width: 300px !important" controls>
  <source src="/images/2026-12-25-nemomobile-in-december-2026/new-ui-1.mp4" type="video/mp4">
  Your browser does not support the video tag.
</video>

<video width="300" style="width: 300px !important" controls>
  <source src="/images/2026-12-25-nemomobile-in-december-2026/new-ui-2.mp4" type="video/mp4">
  Your browser does not support the video tag.
</video>


## Nemo on the Xiaomi Pad 6

Mister Magister runs Nemo on the Xiaomi Pad 6 (pipa):

<video width="600" style="width: 600px !important" controls>
  <source src="/images/2026-12-25-nemomobile-in-december-2026/xiaomi-pad-6.mp4" type="video/mp4">
  Your browser does not support the video tag.
</video>


## Browser

neochapay reworked [Glacier Browser](https://github.com/nemomobile-ux/glacier-browser). It restores the tabs of the
last session and has private tabs, a history page grouped by date, bookmark import and export, and search engines
found on the pages you visit. Downloads go through the Nemo Transfer Engine, and certificate errors and crashed tabs
show an overlay. Links from other apps open in the browser, and it opens PDF files inline.

[![nemomobile.net in Glacier Browser](/images/2026-12-25-nemomobile-in-december-2026/browser-page.png)](/images/2026-12-25-nemomobile-in-december-2026/browser-page-large.png)
[![The tab page with four pages](/images/2026-12-25-nemomobile-in-december-2026/browser-tabs.png)](/images/2026-12-25-nemomobile-in-december-2026/browser-tabs-large.png)
[![A PDF file in the browser](/images/2026-12-25-nemomobile-in-december-2026/browser-pdf.png)](/images/2026-12-25-nemomobile-in-december-2026/browser-pdf-large.png)
{: .pictures}


## Messages, calls, and contacts

Glacier Messages can [send SMS](https://github.com/nemomobile-ux/glacier-messages/pull/39) through oFono, and
sending works with the oFono phone simulator. Conversations show the names of contacts instead of phone numbers. The **To** field searches the contacts by name,
and the notification of a new message shows the name and the photo of the sender. The **Call** and **SMS** buttons
in Contacts open the dialer and Messages, and `tel:` and `sms:` links open them from any app.

Calendar reminders now appear as notifications, also on the lock screen. An alarm stops ringing after about a minute
and snoozes.

[![Messages with contact names](/images/2026-12-25-nemomobile-in-december-2026/messages.png)](/images/2026-12-25-nemomobile-in-december-2026/messages-large.png)
[![A contact card with Call and SMS](/images/2026-12-25-nemomobile-in-december-2026/contact.png)](/images/2026-12-25-nemomobile-in-december-2026/contact-large.png)
[![The call log](/images/2026-12-25-nemomobile-in-december-2026/call-log.png)](/images/2026-12-25-nemomobile-in-december-2026/call-log-large.png)
{: .pictures}


## Camera

Glacier Camera, which learned HDR in November, now turns the viewfinder and the photos by the mounting of each
sensor, mirrors the front camera, and shows the HDR processing in the preview. neochapay took these photos with it
while working on the HDR+ plugin:

[![A photo taken with Glacier Camera](/images/2026-12-25-nemomobile-in-december-2026/camera-1.jpg)](/images/2026-12-25-nemomobile-in-december-2026/camera-1-large.jpg)
[![Another photo taken with Glacier Camera](/images/2026-12-25-nemomobile-in-december-2026/camera-2.jpg)](/images/2026-12-25-nemomobile-in-december-2026/camera-2-large.jpg)
{: .pictures}

## Keyboard

Word prediction in the Maliit keyboard works again. The accent popup was reworked: hold a key, slide to the
character, and release. neochapay added layouts for more than 20 languages, number fields get a phone keypad, and e-mail and web address fields
get the `@` and `/` keys. The page scrolls so that the field you type in stays above the keyboard.

[![Word prediction in the English layout](/images/2026-12-25-nemomobile-in-december-2026/keyboard-prediction.png)](/images/2026-12-25-nemomobile-in-december-2026/keyboard-prediction-large.png)
[![The accent popup in the Czech layout](/images/2026-12-25-nemomobile-in-december-2026/keyboard-czech.png)](/images/2026-12-25-nemomobile-in-december-2026/keyboard-czech-large.png)
[![The accent popup in the Arabic layout](/images/2026-12-25-nemomobile-in-december-2026/keyboard-arabic.png)](/images/2026-12-25-nemomobile-in-december-2026/keyboard-arabic-large.png)
{: .pictures}


## Themes and controls

Qt Quick Controls Nemo has three new themes: a light orange theme, a purple theme, and a space theme. The header
shows a handle when the page has a drawer, and a page that fails to load shows an error page instead of breaking the
page stack.

Buttons got a new look: a raised pill with a gradient and a shadow, designed by Greg Goncharov
(gregguh) and implemented by [moWerk](https://github.com/moWerk). The colors come from
the theme:

[![Buttons in the nemo theme](/images/2026-12-25-nemomobile-in-december-2026/buttons-nemo.png)](/images/2026-12-25-nemomobile-in-december-2026/buttons-nemo-large.png)
[![Buttons in the orange theme](/images/2026-12-25-nemomobile-in-december-2026/buttons-orange.png)](/images/2026-12-25-nemomobile-in-december-2026/buttons-orange-large.png)
[![Buttons in the purple theme](/images/2026-12-25-nemomobile-in-december-2026/buttons-purple.png)](/images/2026-12-25-nemomobile-in-december-2026/buttons-purple-large.png)
[![Buttons in the space theme](/images/2026-12-25-nemomobile-in-december-2026/buttons-space.png)](/images/2026-12-25-nemomobile-in-december-2026/buttons-space-large.png)
{: .pictures}


## Sailfish OS apps

The new OBS project [devel:NemoMobile:sailfishos-apps](https://build.opensuse.org/project/show/devel:NemoMobile:sailfishos-apps)
builds Sailfish OS apps for Nemo, among them BudgetBook, Fahrplan, OBDFish, Pure Maps, SailHN, SailTuner, Sudoku,
Tooter, and Wordle. To make them run, [Kremnium](https://github.com/nemomobile-ux/kremnium) got pulley menus that
work, an interactive back swipe, the Silica palette colors, date and time pickers, and many smaller fixes.

[![The Sailfish OS app Pure Maps on Nemo](/images/2026-12-25-nemomobile-in-december-2026/app-pure-maps.png)](/images/2026-12-25-nemomobile-in-december-2026/app-pure-maps-large.png)
[![The Sailfish OS app Sudoku on Nemo](/images/2026-12-25-nemomobile-in-december-2026/app-sudoku.png)](/images/2026-12-25-nemomobile-in-december-2026/app-sudoku-large.png)
[![The Sailfish OS app SailHN on Nemo](/images/2026-12-25-nemomobile-in-december-2026/app-sailhn.png)](/images/2026-12-25-nemomobile-in-december-2026/app-sailhn-large.png)
[![The Sailfish OS app Wordle on Nemo](/images/2026-12-25-nemomobile-in-december-2026/app-wordle.png)](/images/2026-12-25-nemomobile-in-december-2026/app-wordle-large.png)
[![The Sailfish OS app BudgetBook on Nemo](/images/2026-12-25-nemomobile-in-december-2026/app-budgetbook.png)](/images/2026-12-25-nemomobile-in-december-2026/app-budgetbook-large.png)
[![The Sailfish OS app SailTuner on Nemo](/images/2026-12-25-nemomobile-in-december-2026/app-sailtuner.png)](/images/2026-12-25-nemomobile-in-december-2026/app-sailtuner-large.png)
[![The Sailfish OS app Counter on Nemo](/images/2026-12-25-nemomobile-in-december-2026/app-counter.png)](/images/2026-12-25-nemomobile-in-december-2026/app-counter-large.png)
{: .pictures}


## KDE and GNOME apps

Nemo is no longer only for Glacier apps: KDE and GNOME apps start from the app grid and work with touch. Lipstick
opens their windows maximized, offers xdg-decoration so Qt apps don't draw a title bar, closes windows with the close
request, and rotates the apps that don't follow the screen orientation. Kirigami apps such as KWeather, KClock, and
Angelfish use their mobile layout, GTK apps such as GNOME Calculator and GNOME Weather run as they are, and keyboard
input in Firefox works. Links and files opened in any app go through xdg-desktop-portal to the right Glacier app.
Nemo has its own portal backend, [xdg-desktop-portal-glacier](https://github.com/nemomobile-ux/xdg-desktop-portal-glacier),
with a file chooser, an app chooser, and settings, so the KDE portal and its dependencies are no longer needed.

[![KWeather, a KDE app, on Nemo](/images/2026-12-25-nemomobile-in-december-2026/app-kweather.png)](/images/2026-12-25-nemomobile-in-december-2026/app-kweather-large.png)
[![KClock, a KDE app, on Nemo](/images/2026-12-25-nemomobile-in-december-2026/app-kclock.png)](/images/2026-12-25-nemomobile-in-december-2026/app-kclock-large.png)
[![GNOME Calculator on Nemo](/images/2026-12-25-nemomobile-in-december-2026/app-gnome-calculator.png)](/images/2026-12-25-nemomobile-in-december-2026/app-gnome-calculator-large.png)
[![GNOME Weather on Nemo](/images/2026-12-25-nemomobile-in-december-2026/app-gnome-weather.png)](/images/2026-12-25-nemomobile-in-december-2026/app-gnome-weather-large.png)
[![Firefox on Nemo](/images/2026-12-25-nemomobile-in-december-2026/app-firefox.png)](/images/2026-12-25-nemomobile-in-december-2026/app-firefox-large.png)
{: .pictures}

## Compositor and system

Lipstick supports xdg-activation, so an app opened by a link comes to the front, and an output scale for screens
with high pixel density. Window corners are rounded. locationd gets a faster
first GPS fix with SUPL assisted GPS. On the PinePhone, apps now render with the GPU.


## UI tests

Glacier apps can now run a scripted UI test. libglacierapp runs a plain text file of steps inside the app when the
variable `GLACIER_TEST_STEPS` names it: the steps click items by their QML id, type, wait for a condition, check
values, and save screenshots, without a screen. The browser, the file manager, the gallery, Messages, Contacts, the
dialer, and other apps run their steps as a `ui_steps` test in `ctest`, and the CI of each pull request runs them
together with the unit tests, also under AddressSanitizer and valgrind. Most fixes from this month come with a test
that fails before the fix. The [documentation of the test steps](https://github.com/nemomobile-ux/libglacierapp/blob/master/doc/test-steps.md)
lists every step and shows how to add the test to an app. The same steps also make screenshots: after a change, a
new set of screenshots is one command away. The contact card in this post was made this way.
