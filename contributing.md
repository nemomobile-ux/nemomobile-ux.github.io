---
layout: post
permalink: /contributing/
title: "Want to contribute?"
---

You can contribute by joining our [Telegram group](https://t.me/NemoMobile), [Matrix group](https://matrix.to/#/#nemomobile:matrix.org)
and checking out our GitHub repos. You can ask us for help and we will be happy to answer any questions.

## Document

This website is created using Jekyll. Fork [repository](https://github.com/nemomobile-ux/nemomobile-ux.github.io), make your changes, and create a pull request.

## Code

You should start with [Installation]({% link installation.md %}) and [SDK]({% link sdk.md %}).

Then it depends on what you want to contribute to:

* the home screen and the window manager are described on the page [Glacier Home]({% link glacier-home.md %})
* the apps use the [components]({% link qtquickcontrols-nemo.md %})
* all source code is in the [nemomobile-ux](https://github.com/nemomobile-ux) organization on GitHub
* Nemo Mobile is based on openSUSE Tumbleweed; the packages are in the project [devel:NemoMobile](https://build.opensuse.org/project/show/devel:NemoMobile) of the Open Build Service

## Translate

Translations could be provided via [transifex/nemomobile](https://explore.transifex.com/nemomobile/) or directly using merge request on github.

## Graphics

We are looking for designers and artists who can create graphical mockup of user interface, sketch ideas, and help with other graphics. See
[Qwazix’s blog – Design](http://play.qwazix.com/grog/).

## Testing

* Check status of feature with your device on current version. Update [status on website](https://github.com/nemomobile-ux/nemomobile-ux.github.io/tree/master/_devices) according to your finding.
* A device that is not tested enough gets `published: false` in its front matter: it is left out of the [device list]({{ '/devices' | relative_url }}) and table, and its page is not built.
* Try to update to most recent version if something doesn't work.
* Try to find out what is problem [in the code]({% link contributing.md %}#code) your self if you have right expertise.
* [Let us know about problems]({% link troubleshooting.md %}).

## Infrastructure

The free capacity of server can be utilized for different tasks. For example:

* repository and image mirroring
* continuous integration - automated build of packages and images

## Connection with community


Try it, use it, and share your experience with others. Publish your opinion on social networks. We will be happy to see articles or blog posts about Nemomobile.

You can even re-publish your blog post also to our website. Just fork the [repository](https://github.com/nemomobile-ux/nemomobile-ux.github.io), make your changes, and create merge request.

## Donate

You can send us money.

<a href="https://liberapay.com/NemoMobile/donate"><img alt="Donate using Liberapay" src="https://liberapay.com/assets/widgets/donate.svg"></a>
