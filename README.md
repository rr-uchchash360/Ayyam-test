<!-- Ayyam README v1.1.0
     Changed: Releases-based install, screenshots, contributing, per-version history. -->
# Ayyam

[![Latest release](https://img.shields.io/github/v/release/OWNER/Ayyam?label=latest&color=0477BF)](https://github.com/OWNER/Ayyam/releases/latest)
[![iOS 15+](https://img.shields.io/badge/iOS-15%2B-555555)](#requirements)
[![Open source](https://img.shields.io/badge/open%20source-contributions%20welcome-0477BF)](#contributing)

English | [Bangla](README.bn.md)

Ayyam is an open source iOS widget for [Scriptable](https://scriptable.app). It shows live prayer times (waqt), forbidden times, Sehri and Iftar, the Hijri date with moon sighting, special-day countdowns, a year heatmap and weather in one widget. Everything about prayer times, Hijri dates and the heatmap is calculated on your device. The widget is available in English and Bangla, in light and dark themes, and in small, medium and large sizes.

- Live preview: https://OWNER.github.io/Ayyam/
- Latest release: https://github.com/OWNER/Ayyam/releases/latest
- All versions with their version history: https://OWNER.github.io/Ayyam/#versions

## Screenshots

Click an image to open it in full size. The website above also has a live preview that runs the real script.

### Small

<table>
<tr><th width="25%">English, light</th><th width="25%">English, dark</th><th width="25%">Bangla, light</th><th width="25%">Bangla, dark</th></tr>
<tr><td align="center"><a href="docs/images/small-en-light.png"><img src="docs/images/small-en-light.png" alt="Small widget, English, light" width="100%"></a></td><td align="center"><a href="docs/images/small-en-dark.png"><img src="docs/images/small-en-dark.png" alt="Small widget, English, dark" width="100%"></a></td><td align="center"><a href="docs/images/small-bn-light.png"><img src="docs/images/small-bn-light.png" alt="Small widget, Bangla, light" width="100%"></a></td><td align="center"><a href="docs/images/small-bn-dark.png"><img src="docs/images/small-bn-dark.png" alt="Small widget, Bangla, dark" width="100%"></a></td></tr>
</table>

### Medium

<table>
<tr><th width="25%">English, light</th><th width="25%">English, dark</th><th width="25%">Bangla, light</th><th width="25%">Bangla, dark</th></tr>
<tr><td align="center"><a href="docs/images/medium-en-light.png"><img src="docs/images/medium-en-light.png" alt="Medium widget, English, light" width="100%"></a></td><td align="center"><a href="docs/images/medium-en-dark.png"><img src="docs/images/medium-en-dark.png" alt="Medium widget, English, dark" width="100%"></a></td><td align="center"><a href="docs/images/medium-bn-light.png"><img src="docs/images/medium-bn-light.png" alt="Medium widget, Bangla, light" width="100%"></a></td><td align="center"><a href="docs/images/medium-bn-dark.png"><img src="docs/images/medium-bn-dark.png" alt="Medium widget, Bangla, dark" width="100%"></a></td></tr>
</table>

### Large

<table>
<tr><th width="25%">English, light</th><th width="25%">English, dark</th><th width="25%">Bangla, light</th><th width="25%">Bangla, dark</th></tr>
<tr><td align="center"><a href="docs/images/large-en-light.png"><img src="docs/images/large-en-light.png" alt="Large widget, English, light" width="100%"></a></td><td align="center"><a href="docs/images/large-en-dark.png"><img src="docs/images/large-en-dark.png" alt="Large widget, English, dark" width="100%"></a></td><td align="center"><a href="docs/images/large-bn-light.png"><img src="docs/images/large-bn-light.png" alt="Large widget, Bangla, light" width="100%"></a></td><td align="center"><a href="docs/images/large-bn-dark.png"><img src="docs/images/large-bn-dark.png" alt="Large widget, Bangla, dark" width="100%"></a></td></tr>
</table>

## Features

- Live clock (HH:MM:SS), a 24-hour bar with prayer periods, and a progress pill showing the current waqt with a ticking countdown.
- Prayer times calculated from the sun position: Fajr and Isha at 18 degrees, Asr by Standard or Hanafi method, adjustable offset for every prayer, configurable end of Isha (half of the night by default) and Tahajjud in the last third of the night.
- Forbidden times: after sunrise, at zenith and before sunset until Maghrib, with a warning 15 minutes ahead.
- Nafl windows: Ishraq, Chasht, Awwabin and Tahajjud.
- Sehri and Iftar countdowns on fasting days: Ramadan, Monday and Thursday, Ayyam al-Bid (13 to 15), Tasu'a and Ashura, Arafah, optional six fasts of Shawwal and your own dates. Eid days and the days of Tashriq are never marked as fasting days.
- Reminder for the next sunnah fast starting from Asr, and Ramadan day count with days left and marks for the odd nights of the last ten.
- Countdowns to Ramadan, Eid al-Fitr, Eid al-Adha, Shab-e-Barat, Shab-e-Meraj, Arafah and Ashura.
- Hijri date with a clear data-health mark when the month start is not announced yet. On the 29th the widget asks whether the moon was sighted and remembers your answer.
- Year heatmap: every day of the year, today filling as the day passes, Ramadan in green, weekends highlighted, Eid, Arafah and Ashura dotted.
- Weather (current, high and low) from Open-Meteo, place name, moon phase with illumination.
- English and Bangla (with Bangla digits), light, dark or automatic theme, custom accent colour, Celsius or Fahrenheit.
- Tap action: large widget, timetable with status, medium or small view.
- Local cache, retry logic, and an asterisk on the widget when location, weather or the Hijri month is not fresh.
- Optional once-a-day update check against GitHub Releases. It only notifies; it never downloads anything.

## Requirements

- iPhone with iOS 15 or later. The widget is tested on iOS 15 and above; earlier versions were not tested.
- The free [Scriptable](https://apps.apple.com/app/scriptable/id1405459188) app.
- Location permission for Scriptable (see step 5 below). Without it the widget uses the default location in the script.

## Installation

No copy and paste is needed.

1. Install Scriptable from the App Store.
2. Open the [latest release](https://github.com/OWNER/Ayyam/releases/latest) in Safari and download the file named `Ayyam vX.Y.Z.scriptable` (the version number is always the latest one shown on that page). Older versions are available from the [Releases page](https://github.com/OWNER/Ayyam/releases).
3. Open the downloaded file (Safari downloads or the Files app), tap Share, and choose Scriptable. The script is added to Scriptable directly.
4. Long-press the Home Screen, tap +, choose Scriptable, pick a size and add it. Tap the widget to edit it and set:
   - Script: Ayyam
   - When Interacting: Run Script
   - Parameter: optional, see Widget parameters below
5. Allow location: Settings, Privacy and Security, Location Services, Scriptable. Choose Always and turn on Precise Location.

If you prefer to copy the code, the project website has a Copy script button, and `ayyam.js` in this repository is the same source.

## Widget parameters

Set them in the widget's Parameter field. Separate with commas, in any order. Example: `bn, dark, hanafi`

| Parameter | Effect |
| --- | --- |
| `en` or `bn` | Language |
| `live` or `time` | Bangla countdown style: ticking timers or static end times |
| `hanafi` or `standard` | Asr method |
| `auto`, `dark` or `light` | Theme |
| `fast` | Treat every day as a fasting day (shows Sehri and Iftar) |
| `#RRGGBB` | Accent colour |
| `c` or `f` | Temperature unit |
| `-1`, `0`, `1` | Hijri day offset for tabular months (one digit) |
| `ds+N`, `di+N` | District offset in minutes for Sehri and Iftar |
| `isha0.5` | Isha ends at this share of the night (0.3 to 0.667) |

## Configuration

Open the script in Scriptable and edit the `CONFIG` block at the top.

| Option | Purpose |
| --- | --- |
| `language`, `banglaDigits` | Default language and digits |
| `asr`, `theme`, `bnCountdown` | Defaults for the parameters above |
| `tapAction` | `large`, `table`, `widget` or `small` |
| `accent`, `warnColor`, `alertColor` | Colours |
| `adj`, `forbidden`, `warnMinutes` | Per-prayer offsets, forbidden windows, warning lead time |
| `nafl`, `naflTimes` | Which nafl windows to show and how they are timed |
| `fasting`, `reminder`, `events` | Which fasts, reminders and countdowns are active |
| `hijriStarts`, `hijriPlanned`, `hijriOffset` | Hijri month starts and offset |
| `ifb` | District Sehri and Iftar minutes |
| `defaultLocation` | Used when location is unavailable |
| `refreshMin`, `locationAccuracy`, `locationMoveKm` | Refresh and location behaviour |
| `updateRepo` | `owner/repo` used by the update check |

### Hijri months

Priority: months you confirmed on the device, then `hijriStarts`, then `hijriPlanned` (shifted by your confirmations), then the tabular calendar. A mark in the footer means the current month is not announced yet. On the 29th of a month with no confirmed start, tap the widget and answer whether the moon was sighted.

## Updating

Download the newest `.scriptable` file from [Releases](https://github.com/OWNER/Ayyam/releases/latest) and add it through the Share sheet again. Each release has its own notes, so the version history of every version is on the Releases page and on the website under Versions. If `updateRepo` in the script is set to this repository, the widget shows an arrow in its footer when a newer release exists.

## Privacy

- Prayer times, Hijri dates and the heatmap are computed on your device.
- Weather is requested from Open-Meteo with coordinates rounded to three decimals.
- The place name comes from Apple reverse geocoding on iOS.
- The update check sends one request to GitHub per day, and only if enabled.
- No analytics, no accounts, no tracking.

## Notes

Prayer times are calculated. For worship decisions confirm with your local authority and use the offsets (`adj`, `ds`, `di`) to match it.

## Contributing

Ayyam is an open source project and anyone can contribute to make it better: bug fixes, calculation checks, translations, new features, design improvements and documentation.

1. Open an issue to report a bug or suggest an idea.
2. Fork the repository and create a branch.
3. Make your change. Keep `ayyam.js` a single self-contained file.
4. Open a pull request describing what changed and why.

## For maintainers

- `ayyam.js` in the repository root is the source. The website runs it directly, so replacing this file updates the live preview.
- To publish a version: set `VERSION` in `ayyam.js`, export the script from Scriptable, name the file `Ayyam vX.Y.Z.scriptable`, create a GitHub release with tag `vX.Y.Z`, write the changes in the release notes, and attach the file. The download button, the version badge and the Versions section of the website update from Releases automatically. GitHub may display spaces in asset names as dots.
- Screenshots live in `docs/images` and are named `{size}-{language}-{theme}.png`, for example `medium-en-dark.png`.
- Replace `OWNER` in this file with your GitHub user name.
