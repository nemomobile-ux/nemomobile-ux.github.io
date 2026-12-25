---
layout: post
title: Software developer kit
description: Build and test Nemo Mobile software
---

Nemo Mobile is based on openSUSE Tumbleweed. You need no special development kit: build in the virtual machine, or in any
openSUSE Tumbleweed system or container.

## Get a system

Install the [virtual machine image](/installation/#kvmxen). You can also use openSUSE Tumbleweed without Nemo Mobile.
In that case, add the Nemo Mobile repository as root:

```bash
zypper addrepo -f https://download.opensuse.org/repositories/devel:/NemoMobile/openSUSE_Tumbleweed/devel:NemoMobile.repo
zypper refresh
```

## Build an app

This example builds the browser.

1. As root, install the tools and the build dependencies of the package:

   ```bash
   zypper install git gcc-c++ cmake ninja
   zypper source-install -d glacier-browser
   ```

1. Get the source code and build it:

   ```bash
   git clone https://github.com/nemomobile-ux/glacier-browser.git
   cd glacier-browser
   cmake -S . -B build -G Ninja
   cmake --build build
   ```

1. To replace the installed version, run the following command as root:

   ```bash
   cmake --install build
   ```

The names of the packages and of the repositories differ in some cases. For example, the package of `glacier-home` is
`lipstick-glacier-home`.

For the controls and an example app, see [Components](/qtquickcontrols-nemo/).

## Test an app

Glacier apps can run a scripted UI test that clicks, types, checks values and saves screenshots. See the
[UI test steps](https://github.com/nemomobile-ux/libglacierapp/blob/master/doc/test-steps.md).

## Build a package

The packages are built in the [Open Build Service](https://build.opensuse.org/project/show/devel:NemoMobile) (OBS) for
x86_64 and aarch64. With an OBS account and the tool `osc`, you can build a package on your computer:

```bash
osc checkout devel:NemoMobile/glacier-browser
cd devel:NemoMobile/glacier-browser
osc build openSUSE_Tumbleweed x86_64
```

To change a package, branch it, commit your change, and create a submit request:

```bash
osc branch devel:NemoMobile/glacier-browser
osc submitrequest
```

## Build an image

OBS also builds the images:

* [devel:NemoMobile](https://build.opensuse.org/project/show/devel:NemoMobile), package `JeOS`: virtual machine and PinePhone
* [devel:NemoMobile:hw:pine64](https://build.opensuse.org/project/show/devel:NemoMobile:hw:pine64): packages and the image
  for devices of PINE64

The `.kiwi` file of an image lists its packages, and `config.sh` sets it up.
