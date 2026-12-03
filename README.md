# te-deck-card

A Home Assistant dashboard card in the style of [Teenage Engineering](https://teenage.engineering): a small amber display, round keys with LEDs, vertical faders, a numpad, a radio/news display and room pads. One card, one JavaScript file, everything configured in YAML.

> Deutsch: Eine Home-Assistant-Karte im Look von Teenage Engineering. Display, runde Tasten mit LED, Fader, Numpad als Radio, Nachrichten-Display und Raum-Pads. Alle Texte gibt es auf Deutsch (`lang: de`, Standard) und Englisch (`lang: en`).

![te-deck-card](images/te-deck.png)

## Features

- **Display** with any entity or attribute, motion sensors, times and calendars, in one to four columns.
- **Keys**: round buttons with a status LED. One tap runs any action or a list of actions. The LED follows an entity (`on` or `playing`) or a group of covers (all open, all closed).
- **Faders** for lights (brightness), covers (position), climate (target temperature, also several thermostats at once), numbers and media players (volume).
- **Numpad** (1 to 9, `*`, `0`, `#`) next to the faders, for example as radio presets. The playing station is highlighted.
- **Radio display** between faders and numpad: station, title, artist, volume and a clock. When the player is off it shows news headlines and optional extra lines (for example today's electricity cost).
- **Room pads**: tap to toggle all lights of a room, hold to open the room view or the more-info dialog. Small icons show heating (valve open), cold room, high humidity and decoration.
- **Meters** with value and bar, optional highlight above a threshold.
- **Watch**: warns when heating valves have been fully open for hours.
- Renders only when its own entities change and stops its timers while another view is shown, so it stays fast on wall tablets.

## Installation

### HACS (custom repository)

1. HACS, three-dot menu, **Custom repositories**.
2. Add `https://github.com/schwabochino/te-deck-card` with type **Dashboard**.
3. Install **TE Deck Card** and reload the browser.

### Manual

1. Copy `te-deck-card.js` to `/config/www/te-deck-card.js`.
2. Settings, Dashboards, three-dot menu, **Resources**, add `/local/te-deck-card.js` as **JavaScript module**.
3. Reload the browser.

## Configuration

Minimal:

```yaml
type: custom:te-deck-card
title: home deck
display:
  - label: outside
    entity: sensor.outdoor_temperature
    unit: °c
keys:
  - label: all off
    color: black
    action:
      action: light.turn_off
      target:
        area_id: [living_room, kitchen]
pads:
  - label: kitchen
    lights: [light.kitchen_ceiling, light.kitchen_counter]
```

A complete example with every section is in [`examples/deck.yaml`](examples/deck.yaml).

### Card options

| Option | Description |
|---|---|
| `title`, `subtitle` | Header text, top left and top right |
| `nav`, `nav_label` | Optional link button in the header, for example to a second view |
| `lang` | `de` (default) or `en` for all built-in labels |
| `display` | List of display fields, see below |
| `display_columns` | Maximum number of columns in the display (fewer on phones) |
| `keys`, `faders`, `numpad`, `radio_display`, `pads`, `meters`, `watch` | Sections, each optional |
| `meters_title` | Heading of the meters section |

### display

| Key | Description |
|---|---|
| `label` | Text on the left |
| `entity` | Any entity |
| `attribute` | Use an attribute instead of the state |
| `unit` | Appended unit |
| `round` | Decimal places for numbers |
| `kind` | `time` (shows a timestamp as HH:MM) or `motion` (blinks while motion is detected, otherwise shows the last time) |

Calendars show the next event and date, persons show home or away.

### keys

| Key | Description |
|---|---|
| `label` | Text under the key |
| `color` | `orange`, `red`, `yellow`, `blue`, `green`, `grey`, `white`, `black` or any CSS color |
| `action` | One action or a list: `{action: domain.service, target: {...}, data: {...}}` |
| `led` | Entity whose state `on` or `playing` lights the LED |
| `led_covers` | `all_open`, `all_closed` or `not_all_open`. Uses the covers in the key's action target |

### faders

| Key | Description |
|---|---|
| `label`, `unit` | Text under and above the fader |
| `entity` or `entities` | One entity, or several that are set together (for example all thermostats) |
| `kind` | Optional, taken from the entity domain: `light`, `cover`, `climate`, `number`, `media_player` |
| `min`, `max`, `step` | Range, defaults 0 to 100 |
| `key` | Label of a key to show directly above this fader, like a mixer channel |

Light faders cap brightness at 253 because some DALI gateways treat 255 as a special value.

### numpad

Twelve entries in the order 1 2 3, 4 5 6, 7 8 9, * 0 #.

| Key | Description |
|---|---|
| `key` | Big character, for example `1` or `*` |
| `label` | Small text, for example the station name |
| `action` | Action like for keys |
| `led`, `media` | Highlight the key while `led` (a media player) plays content whose id ends with `media` |

### radio_display

| Key | Description |
|---|---|
| `entity` | The media player |
| `label` | Text in the header, for example `radio kitchen` |
| `source` | Optional `input_text` with the name of the last selected playlist (media players usually report only the track) |
| `hold` | Seconds to keep the radio view after playback stops, avoids flicker while skipping (default 6) |
| `news` | List of sensors whose state is a headline, shown while the player is off. Format `HH:MM · text` puts the time in front |
| `news_title` | Header of the news view (default `nachrichten` / `news`) |
| `footer` | Extra lines under a thin divider in the news view, list of `{label, entity}` |

### pads

| Key | Description |
|---|---|
| `label` | Room name |
| `lights` | Lights and switches toggled together. The pad is orange while any is on |
| `heat`, `heat_min` | Valve or heating sensor. Shows the heat icon above `heat_min` (default 0) |
| `temp`, `cold_below` | Thermostat or temperature sensor. Shows a snowflake below `cold_below` (default 15) |
| `humidity`, `wet_above` | Humidity sensor. Shows a window icon above `wet_above` (default 65) |
| `deco` | Switch that shows a small Santa while on |
| `nav` | Path to open on a long press (about half a second), for example `/dashboard-haus/bedroom` |
| `more_info` | Entity whose more-info dialog opens on a long press. Without `nav` and `more_info` the dialog of `temp`, `heat` or the first light opens |

### meters

`label`, `entity`, optional `attribute`, `unit`, `round`, `max` (bar full scale, default 100) and `hi` (highlight from this value).

### watch

Checks the history every `interval` minutes (default 15). If a valve sensor in `entities` stayed at or above `min_pct` (default 98) for at least `share` (default 0.9) of the last `hours` (default 12), a red warning appears at the top. `names` maps entity ids to short names.

## Radio presets with Music Assistant

The numpad pairs well with a small script that starts a stream or playlist on one speaker and remembers the name for the radio display:

```yaml
alias: Radio kitchen
fields:
  url: {required: true}
  typ: {default: radio}
  name: {}
sequence:
  - action: media_player.volume_mute
    target: {entity_id: media_player.kitchen}
    data: {is_volume_muted: false}
  - action: music_assistant.play_media
    target: {entity_id: media_player.kitchen}
    data:
      media_id: "{{ url }}"
      media_type: "{{ typ }}"
      enqueue: replace
  - action: input_text.set_value
    target: {entity_id: input_text.radio_source}
    data: {value: "{{ name | default(url) }}"}
```

## Notes

- Design and behaviour were developed for a real home with free@home thermostats, a Viessmann heat pump and Sonos speakers. Everything is entity based, so other systems work the same way.
- Labels are lower case on purpose, like on Teenage Engineering devices.

## License

MIT, see [LICENSE](LICENSE).
