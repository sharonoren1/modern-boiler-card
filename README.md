# Modern Boiler Card

[![hacs_badge](https://img.shields.io/badge/HACS-Default-41BDF5.svg)](https://github.com/hacs/integration)
[![GitHub Release](https://img.shields.io/github/release/sharonoren1/modern-boiler-card.svg)](https://github.com/sharonoren1/modern-boiler-card/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-FFDD00?style=flat&logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/orensharon)

A modern, zero-dependency Lovelace **boiler & solar water heater card** for **Home Assistant**, built with crisp animated CSS/SVG graphics, **Full & Compact Tile modes**, smooth thermal water colors, consistent theme-colored UI controls, universal quick-timer support, thermostat standby detection, opt-in solar collector badge, multi-language & RTL support, Sections View sizing, and a built-in Visual Editor.

![Modern Boiler Card Demo](images/modern-boiler-card.gif)

![Modern Boiler Card Configurations](images/modern-boiler-card-configurations.gif)

---

## Features

- **Full & Compact Tile Modes (`compact`)** — Display either a detailed animated water tank card or a sleek compact tile that combines boiler status, temperature, current/power load, and live countdown timer in a single row.
- **Full Animated CSS/SVG Tank with Clean Thermal Colors** — Pure CSS/SVG water tank that smoothly transitions from cool ocean/sky blue (`min_temp`) to warm apricot, tangerine, and hot coral-red (`max_temp`) based on real-time temperature, with rising bubbles and a glowing heating coil while active — while keeping UI buttons, icons, and badges cleanly aligned with your Home Assistant theme color (`--primary-color`).
- **Clean Display Without Temperature Sensor** — If no temperature sensor is configured or available, the tank renders cleanly with no `--` placeholder clutter.
- **Universal Quick-Timer Engine (`timer_mode`)** — Tapping **Turn On** performs a standard `turn_on`, while tapping a quick timer preset (up to 4 per row, drag-and-drop reorderable in the Visual Editor) automatically triggers the right timer method for your device:
  - Home Assistant `timer.*` entities (with live 1-second countdown)
  - Countdown `number.*` / `input_number.*` entities (Tuya, Zigbee2MQTT, ESPHome)
  - Switcher (`switcher_kis.turn_on_with_timer`)
  - Any custom service or script (`timer_service` + `timer_service_field`)
- **Remaining Timer Display & Toggle (`show_timer`)** — Show or hide the live countdown timer in both full and compact modes directly from the Visual Editor (enabled by default).
- **Smart Thermostat Standby Detection** — When linked to a current (`A`) or power (`W`) sensor, automatically distinguishes between active **Heating** and **On (At Temp)** when the thermostat cuts off power.
- **Opt-In Solar Collectors Indicator (`show_solar`)** — Enable for solar-connected boilers to display a subtle daytime **Solar** badge alongside **Off** using Home Assistant's `sun.sun` state.
- **Works with Any Boiler Setup** — Supports `water_heater.*`, `switch.*` (Shelly, Switcher, Tuya, Zigbee, ESPHome), and `input_boolean.*` entities.
- **Multi-Language & Full RTL Support** — Auto-detects Home Assistant's language (or set manually) with built-in translations for **English, Hebrew (עברית), Arabic (العربية), Russian (Русский), French (Français), German (Deutsch), Spanish (Español), Italian (Italiano), and Dutch (Nederlands)** — for both the card and the Visual Editor.
- **Home Assistant Sections View & Accessibility** — Implements `getGridOptions()` for native drag-to-resize layouts, adapts to Light & Dark Mode via official Home Assistant CSS variables, and respects `prefers-reduced-motion` plus an `animate` toggle.

---

## Installation

### Via HACS (Recommended)

Modern Boiler Card is available in **HACS**.

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=sharonoren1&repository=modern-boiler-card&category=plugin)

1. Open **HACS** in Home Assistant.
2. Search for **Modern Boiler Card**.
3. Click **Download**.
4. Reload your browser / Home Assistant app.

### Manual Installation

1. Download `modern-boiler-card.js` from the latest release.
2. Copy it to `/config/www/modern-boiler-card/modern-boiler-card.js`.
3. Go to **Settings → Dashboards → Resources → Add Resource**:
   - URL: `/local/modern-boiler-card/modern-boiler-card.js`
   - Resource type: **JavaScript Module**

---

## Configuration

You can configure the card completely via the **Visual Editor**, or using YAML:

### Full Mode Example (Switch + Temperature + Current + Timer)

```yaml
type: custom:modern-boiler-card
name: Small Boiler
entity: switch.small_boiler
temperature_entity: sensor.small_boiler_temperature
power_entity: sensor.small_boiler_electric_current
timer_entity: sensor.small_boiler_remaining_time
timer_mode: auto
min_temp: 20
max_temp: 70
compact: false
show_timer: true
show_presets: true
show_solar: false
animate: true
language: auto
timer_presets:
  - label: 15m
    minutes: 15
  - label: 30m
    minutes: 30
  - label: 45m
    minutes: 45
  - label: 60m
    minutes: 60
```

### Compact Tile Mode Example

```yaml
type: custom:modern-boiler-card
name: Small Boiler
entity: switch.small_boiler
temperature_entity: sensor.small_boiler_temperature
power_entity: sensor.small_boiler_electric_current
timer_entity: timer.small_boiler
show_timer: true
compact: true
```

### Solar Boiler Without Temperature Sensor Example

```yaml
type: custom:modern-boiler-card
name: Big Boiler
entity: switch.big_boiler
power_entity: sensor.big_boiler_electric_current
timer_entity: sensor.big_boiler_remaining_time
show_solar: true
```

### Custom Timer Script Example

```yaml
type: custom:modern-boiler-card
name: Main Boiler
entity: switch.main_boiler
timer_entity: timer.main_boiler
timer_mode: custom
timer_service: script.start_boiler_timer
timer_service_field: minutes
```

---

## Options Reference

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `entity` | `string` | **Required** | Primary boiler entity (`switch.*`, `water_heater.*`, or `input_boolean.*`). |
| `name` | `string` | Friendly name | Optional custom display name. |
| `temperature_entity` | `string` | `""` | Optional `sensor.*` for water temperature (auto-read from `water_heater` if omitted; tank stays clean if none is configured). |
| `power_entity` | `string` | `""` | Optional `sensor.*` for electric current (`A`) or power (`W`); also enables thermostat standby detection. |
| `timer_entity` | `string` | `""` | Optional `timer.*`, `number.*` / `input_number.*`, or remaining-time `sensor.*`. |
| `timer_mode` | `string` | `auto` | Quick timer method: `auto`, `ha_timer`, `switcher`, `number`, or `custom`. |
| `timer_service` | `string` | `""` | Custom service/script to call when `timer_mode: custom` (e.g. `script.boiler_timer`). |
| `timer_service_field` | `string` | `timer_minutes` | Parameter name for the selected minutes passed to `timer_service`. |
| `compact` | `boolean` | `false` | Render as a compact single-row tile instead of the full tank view. |
| `language` | `string` | `auto` | UI language: `auto`, `en`, `he`, `ar`, `ru`, `fr`, `de`, `es`, `it`, `nl`. |
| `min_temp` | `number` | `20` | Cold reference temperature (°C) for the thermal color gradient. |
| `max_temp` | `number` | `70` | Hot reference temperature (°C) for the thermal color gradient. |
| `show_timer` | `boolean` | `true` | Show or hide the remaining timer display in both full and compact modes. |
| `show_presets` | `boolean` | `true` | Show quick timer preset buttons in full mode (up to 4 per row). |
| `timer_presets` | `list` | `15/30/45/60m` | Custom list of `{ label, minutes }` objects (editable and reorderable via drag-and-drop in the Visual Editor). |
| `show_solar` | `boolean` | `false` | Enable if connected to solar collectors to show the daytime **Solar** badge when the boiler is off. |
| `animate` | `boolean` | `true` | Enable or disable bubble and heating coil animations (also respects `prefers-reduced-motion`). |
| `haptic` | `boolean` | `true` | Trigger subtle haptic feedback on tap. |
| `rtl` | `auto \| boolean` | `auto` | Force RTL or auto-detect from language / Home Assistant direction. |

---

## Support

If you find this card useful and want to support its ongoing development, feel free to buy me a coffee!

<a href="https://www.buymeacoffee.com/orensharon" target="_blank">
  <img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="45" />
</a>

---

## License

MIT License © 2026 [Oren Sharon](https://github.com/sharonoren1)
