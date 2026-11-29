---
layout: post
permalink: /installation/
title: "Installation"
---

Glacier UI is the next interface for NemoMobile.
It is a new UI, created and built by the community, and made with the latest technologies like Qt 6 and Wayland.
For developing look on [Software Development Kit](/sdk/) and our [Application Programming Interface](/qtquickcontrols-nemo/) documentation.

# Try it

## On a PinePhone or PineTab

* Download latest image from [OBS](https://download.opensuse.org/repositories/devel:/NemoMobile/images/) 
* Choose whether to install it onto the eMMC or the &micro;SD card.
  *  To install onto the SD card, use the following command:
  ```
  xzcat "openSUSE-Tumbleweed-ARM-NEMO-pinephone.aarch64.raw.xz" | dd if=/dev/stdin of=/dev/mmcblk0 status=progress conv=fsync bs=4M
  ```
  * To install onto the eMMC, use the [JumpDrive](https://github.com/dreemurrs-embedded/Jumpdrive) tool.


## KVM/XEN

* Download the latest `openSUSE-Tumbleweed-x86_64-NEMO-efi.x86_64-*.raw.xz` image from [OBS](https://download.opensuse.org/repositories/devel:/NemoMobile/images/)
* Unpack it and convert it to qcow2:
  ```
  xz -d openSUSE-Tumbleweed-x86_64-NEMO-efi.x86_64-*.raw.xz
  qemu-img convert -f raw -O qcow2 openSUSE-Tumbleweed-x86_64-NEMO-efi.x86_64-*.raw nemo.qcow2
  ```
* Import it as a virtual machine with UEFI firmware and virtio graphics:
  ```
  virt-install --name nemo --memory 4096 --vcpus 2 \
      --disk path=nemo.qcow2,bus=virtio --import \
      --boot uefi --os-variant opensusetumbleweed \
      --graphics spice --video virtio
  ```
  In virt-manager, choose **Import existing disk image**, then **Customize configuration before install** and set **Firmware** to UEFI.
* If the screen stays black, enable 3D acceleration: `--video virtio,accel3d=yes --graphics spice,gl.enable=yes,listen=none`
* login `root/linux` or `nemo/1234`
