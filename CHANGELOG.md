# Changelog

## 2.17 (2026-12-03)
- Long press on a room pad opens a view (`nav`) or the more-info dialog (`more_info`, otherwise `temp`, `heat` or the first light).
- Clock, valve watch and resize observer stop while the card is not shown and start again when it comes back. Before, each view change left them running.

## 2.16 (2026-12-01)
- Calendar entries in the display show only the text before the first `/` ("Yellow bin/Yellow bag" becomes "yellow bin").

## 2.15 (2026-12-01)
- `lang: de | en` for all built-in labels, `radio_display.news_title`.

## 2.14 (2026-11-29)
- `led_covers: all_closed`.

## 2.13 (2026-11-29)
- `radio_display.footer`: extra lines under the news, for example energy cost.

## 2.12 (2026-11-27)
- Playlist name from `radio_display.source`.

## 2.11 (2026-11-27)
- `radio_display.hold`: keep the radio view for a few seconds after playback stops.

## 2.8 to 2.10 (2026-11-27)
- News headlines in the radio display while the player is off, clock in the header.

## 2.4 to 2.7 (2026-11-27)
- Numpad next to the faders, radio display, keys spread across the full width, `display_columns`.

## 2.2 and 2.3 (2026-11-27)
- `fader.key` (key above a fader), `led_covers`.

## 2.1 (2026-11-26)
- Render only when the card's own entities change.

## 2.0 (2026-11-25)
- Display kind `motion`, meters section.

## 1.0 (2026-11-24)
- First version: display, keys, faders, room pads.
