# Ayyam

**English** · [বাংলা](README.bn.md)

An iOS home-screen widget (for [Scriptable](https://scriptable.app)) that shows the progress of the year and the day together with prayer times, forbidden times, fasting countdowns and the Hijri date. Available in English and বাংলা, small, medium and large sizes, light and dark.

Version 1.0.0

## Screenshots

### English

**Light**

<table>
  <tr>
    <td align="center"><img src="screenshots/small-en-light.png" width="150" alt="Small widget (English, Light)"><br><sub>Small</sub></td>
    <td align="center"><img src="screenshots/medium-en-light.png" width="320" alt="Medium widget (English, Light)"><br><sub>Medium</sub></td>
    <td align="center"><img src="screenshots/large-en-light.png" width="320" alt="Large widget (English, Light)"><br><sub>Large</sub></td>
  </tr>
</table>

**Dark**

<table>
  <tr>
    <td align="center"><img src="screenshots/small-en-dark.png" width="150" alt="Small widget (English, Dark)"><br><sub>Small</sub></td>
    <td align="center"><img src="screenshots/medium-en-dark.png" width="320" alt="Medium widget (English, Dark)"><br><sub>Medium</sub></td>
    <td align="center"><img src="screenshots/large-en-dark.png" width="320" alt="Large widget (English, Dark)"><br><sub>Large</sub></td>
  </tr>
</table>

### বাংলা

**Light**

<table>
  <tr>
    <td align="center"><img src="screenshots/small-bn-light.png" width="150" alt="Small widget (বাংলা, Light)"><br><sub>Small</sub></td>
    <td align="center"><img src="screenshots/medium-bn-light.png" width="320" alt="Medium widget (বাংলা, Light)"><br><sub>Medium</sub></td>
    <td align="center"><img src="screenshots/large-bn-light.png" width="320" alt="Large widget (বাংলা, Light)"><br><sub>Large</sub></td>
  </tr>
</table>

**Dark**

<table>
  <tr>
    <td align="center"><img src="screenshots/small-bn-dark.png" width="150" alt="Small widget (বাংলা, Dark)"><br><sub>Small</sub></td>
    <td align="center"><img src="screenshots/medium-bn-dark.png" width="320" alt="Medium widget (বাংলা, Dark)"><br><sub>Medium</sub></td>
    <td align="center"><img src="screenshots/large-bn-dark.png" width="320" alt="Large widget (বাংলা, Dark)"><br><sub>Large</sub></td>
  </tr>
</table>

## Features

- **Year and day progress:** a heatmap of every day of the year and a 24-hour bar showing the prayer periods, with a live clock.
- **Prayer times:** Fajr, Dhuhr (Jumu'ah on Fridays), Asr, Maghrib, Isha and Tahajjud, with the current period, a live countdown and what comes next.
- **Forbidden times:** sunrise, noon and sunset, with a warning before they start.
- **Nafl windows:** Ishraq, Chasht and Awwabin.
- **Fasting:** Sehri and Iftar countdowns on fasting days (Ramadan, Mondays and Thursdays, Ayyam al-Bid, Ashura, Arafah), and a reminder the evening before.
- **Hijri date:** with moon-sighting confirmation (see [Hijri dates](#hijri-dates)).
- **Special days:** countdowns to Ramadan, Eid al-Fitr, Eid al-Adha, Shab-e-Barat, Shab-e-Meraj, Arafah and Ashura, and a mark for the odd nights of the last ten nights of Ramadan.
- **Extras:** weather (Open-Meteo), moon phase, place name, Bangla digits.

## Installation

1. Install [Scriptable](https://apps.apple.com/app/scriptable/id1405459188) from the App Store.
2. Open Scriptable, tap **+**, paste the contents of `ayyam.js` and name the script **Ayyam**.
3. On the Home Screen, long-press → **+** → **Scriptable** → pick a size → **Add Widget**.
4. Long-press the widget → **Edit Widget**:
   - **Script:** Ayyam
   - **When Interacting:** Run Script (needed for tap actions)
5. Settings → Privacy & Security → Location Services → **Scriptable** → **Always** and **Precise Location**.
6. Recommended: turn on iCloud Drive for Scriptable so your moon-sighting answers sync across devices.

## Widget parameters

Set them in **Edit Widget → Parameter**. Separate with a comma, space, `|` or `;`, in any order.

| Parameter | Effect |
|---|---|
| `en` / `bn` | Language |
| `live` / `time` | Bangla only: ticking timers / static end times |
| `standard` / `hanafi` | Asr method |
| `auto` / `dark` / `light` | Theme |
| `fast` | Treat today as a fasting day |
| `#RRGGBB` | Accent colour |
| `c` / `f` | Temperature unit |
| `-1` / `0` / `1` | Hijri date shift (only for months calculated by formula) |
| `ds+N` / `di+N` | Move Sehri end / Iftar by N minutes (for your district's table) |
| `isha0.5` | Isha ends at this share of the night (0.3 to 0.667) |

Example: `bn, hanafi, ds+1, di+2`

## Configuration

Everything else is in the `CONFIG` block at the top of `ayyam.js`: tap action, colours, which fasts and events are shown, weather on or off, location accuracy, and more. Each option has a short comment.

`tapAction` decides what a tap opens: `"large"`, `"table"` (timetable and status), `"widget"` (medium) or `"small"`.

## How prayer times are calculated

- Method: Karachi (Fajr and Isha at 18°). Asr is Standard (shadow 1×) or Hanafi (shadow 2×).
- Sehri end is the start of Fajr, rounded down to the minute. Iftar is the start of Maghrib, rounded up.
- Times are calculated on the device from your GPS position. No prayer-time service is used.
- Isha lasts until half of the night by default, then "No Waqt" until Tahajjud (the last third of the night).

## Hijri dates

Hijri months start with the moon sighting, so they cannot be calculated exactly in advance. Ayyam uses, in this order:

1. Your own confirmations (saved in `config/hijri.json`).
2. The dates written in `hijriStarts` (announced).
3. The dates in `hijriPlanned` (the Islamic Foundation Bangladesh advance calendar), shifted by your latest confirmation.
4. A tabular calculation.

A `*` after the Hijri date means it is planned or calculated, not announced.

**Moon-sighting question.** On the 29th of a Hijri month, from Asr until Tahajjud, the widget shows "Moon sighting tonight". Once the announcement is made, tap the widget and answer one question: sighted or not sighted. The answer is saved and the next month starts accordingly. You can still answer for about two days.

**Data coverage.** The built-in dates run until the end of 2027 (Hijri 1449-08). After that the widget falls back to the tabular calculation until the script is updated.

## Symbols

| Symbol | Meaning |
|---|---|
| `*` (accent colour) | Stale, failed or predicted data (location, weather or Hijri date) |
| `↑` | A new version is available |
| `✦` | An odd night of the last ten nights of Ramadan |
| Red | Forbidden time now |
| Orange | Forbidden time starts soon |
| Green cells | Ramadan days in the year heatmap |

## Updates

Once a day the script checks the latest GitHub release. If a newer version exists, a small `↑` appears at the end of the date line, and tapping the widget shows a notice with a link to the release page. Nothing is ever downloaded or changed automatically. To update, copy the new `ayyam.js` into Scriptable.

To turn this off, set `checkUpdates: false`. If you fork the project, set `updateRepo` to your own `"owner/name"`.

## Data and privacy

- **Location:** read on your device. A cached copy is kept in `cache/ayyam.json` (Scriptable's local folder) and deleted after 24 hours.
- **Weather:** your coordinates, rounded to three decimals, are sent to [Open-Meteo](https://open-meteo.com). Set `showWeather: false` to stop this.
- **Place name:** looked up by iOS.
- **Updates:** one request to the GitHub API per day.
- **Moon-sighting answers:** stored in `config/hijri.json` in iCloud Drive › Scriptable (or only on the device if iCloud Drive is off).

No account, no tracking, no analytics.

## Limitations

- Calculated times can differ by a minute or two from your local mosque or the Islamic Foundation table. Use `ds+N` / `di+N` to match your district.
- Only the Karachi method is built in.
- At high latitudes, where the sun does not reach 18° below the horizon in summer, the widget falls back to the default location (Dhaka). Do not rely on it there.
- Times follow the phone's time zone. Keep "Set Automatically" on when travelling.
- Built-in Hijri dates follow the Bangladesh moon sighting. Elsewhere, confirm the month starts yourself or edit `hijriStarts`.

Ayyam is a convenience tool, not a religious authority. For anything important, such as Ramadan and Eid, follow your local announcement.

## Troubleshooting

| Problem | What to do |
|---|---|
| Wrong city or a `*` next to the place | Allow **Always** and **Precise Location** for Scriptable, then open the script once in the app |
| No weather (cloud icon with a slash) | Check your internet connection; it retries automatically |
| Tapping the widget does nothing | Edit Widget → **When Interacting** → **Run Script** |
| Moon-sighting question never appears | It appears only on the 29th, after Asr, and only when the next month start is not already known |
| Times are off by a minute or two | Use `ds+N` and `di+N` |