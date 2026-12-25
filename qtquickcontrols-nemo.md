---
layout: post
permalink: /qtquickcontrols-nemo/
title: "Components"
---

Nemo apps are written in QML with Qt 6. They use two libraries of the project.

## libglacierapp

[libglacierapp](https://github.com/nemomobile-ux/libglacierapp) starts the app: it loads the translations and the main QML file, and it opens the
window in the same way for each app. We recommend it for new apps.

## Qt Quick Controls Nemo

[qtquickcontrols-nemo](https://github.com/nemomobile-ux/qtquickcontrols-nemo) contains the controls with the Nemo design. They work with touch and
with a keyboard, in portrait and in landscape.

To try all controls on a device, open the app **Glacier components**. Its
[source code](https://github.com/nemomobile-ux/qtquickcontrols-nemo/tree/master/examples) shows how to use each control.
Its Live Coding Arena runs QML that you type, on the device.

[![Live Coding Arena](/images/glacier/controls/livecoding-160.png)](/images/glacier/controls/livecoding.png)

### Controls

Import `Nemo.Controls`.

#### Windows and pages

* ApplicationWindow
* Page
* Header
* HeaderToolsLayout
* HeaderToolsIndicator
* ToolButton

[![Window with a header, tools, and a list](/images/glacier/controls/window-160.png)](/images/glacier/controls/window.png)

#### Buttons

* Button
* ButtonRow
* IconButton
* CheckBox

[![Button](/images/glacier/controls/buttons-160.png)](/images/glacier/controls/buttons.png)
[![IconButton](/images/glacier/controls/iconbutton-160.png)](/images/glacier/controls/iconbutton.png)
[![CheckBox](/images/glacier/controls/switch-160.png)](/images/glacier/controls/switch.png)
[![ButtonRow](/images/glacier/controls/buttonrow-320.png)](/images/glacier/controls/buttonrow.png)

#### Tabs

* TabButton

[![TabButton](/images/glacier/controls/tabs1-160.png)](/images/glacier/controls/tabs1.png)

#### Text and icons

* Label
* TextField
* NemoIcon

[![Label](/images/glacier/controls/label-160.png)](/images/glacier/controls/label.png)
[![TextField](/images/glacier/controls/text_input-160.png)](/images/glacier/controls/text_input.png)
[![NemoIcon](/images/glacier/controls/nemoicon-160.png)](/images/glacier/controls/nemoicon.png)

#### Values and progress

* Slider
* ProgressBar
* Spinner
* RingIndicator

[![Slider](/images/glacier/controls/sliders-160.png)](/images/glacier/controls/sliders.png)
[![ProgressBar](/images/glacier/controls/progressbars-160.png)](/images/glacier/controls/progressbars.png)
[![Spinner](/images/glacier/controls/spinner-160.png)](/images/glacier/controls/spinner.png)
[![RingIndicator](/images/glacier/controls/ringindicator-160.png)](/images/glacier/controls/ringindicator.png)

#### Lists

* ListView
* ListViewItemWithActions
* ActionButton
* ScrollDecorator
* GlacierRoller
* GlacierRollerItem

To open the actions of an item, touch and hold it.

[![ListView with an open action of an item](/images/glacier/controls/listview-160.png)](/images/glacier/controls/listview.png)
[![GlacierRoller](/images/glacier/controls/select_roller-160.png)](/images/glacier/controls/select_roller.png)

#### Date and time

* DatePicker
* TimePicker

[![DatePicker](/images/glacier/controls/date_picker-160.png)](/images/glacier/controls/date_picker.png)
[![TimePicker](/images/glacier/controls/time_picker-160.png)](/images/glacier/controls/time_picker.png)

### Dialogs

Import `Nemo.Dialogs`.

* Dialog: a message with one button
* QueryDialog: a question, on the full screen or inline
* SelectionDialog: a choice from a list
* CustomDialog: a dialog with your own content

[![Dialog](/images/glacier/controls/dialog-160.png)](/images/glacier/controls/dialog.png)
[![QueryDialog](/images/glacier/controls/querydialog-160.png)](/images/glacier/controls/querydialog.png)
[![QueryDialog, inline](/images/glacier/controls/querydialog-inline-160.png)](/images/glacier/controls/querydialog-inline.png)
[![SelectionDialog](/images/glacier/controls/selectiondialog-160.png)](/images/glacier/controls/selectiondialog.png)
[![CustomDialog](/images/glacier/controls/customdialog-160.png)](/images/glacier/controls/customdialog.png)

### Theme

Import `Nemo`. `Theme` gives the sizes and colors of the theme. Sizes follow the density of the screen, so a control
has the same physical size on every device. `Theme.colorToTheme()` fits a color that does not come from the theme,
such as the color of a calendar, to the theme; `Theme.textColorOn()` picks a readable text color for it.

[![Sizes of the theme](/images/glacier/controls/sizes-160.png)](/images/glacier/controls/sizes.png)
[![Colors in the theme](/images/glacier/controls/colors-160.png)](/images/glacier/controls/colors.png)

### Notifications and status icons

Import `Nemo.Notifications` to show a notification, and `org.nemomobile.statusnotifier` for an icon in the status bar.
The pages of Glacier components send them; they appear in the notification area and the status bar.

[![Notifications](/images/glacier/controls/notifications-160.png)](/images/glacier/controls/notifications.png)
[![Status icon](/images/glacier/controls/statusnotify-160.png)](/images/glacier/controls/statusnotify.png)
