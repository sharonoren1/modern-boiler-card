# Modern Boiler Card

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://github.com/hacs/integration)
[![GitHub Release](https://img.shields.io/github/release/sharonoren1/modern-boiler-card.svg)](https://github.com/sharonoren1/modern-boiler-card/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-FFDD00?style=flat&logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/orensharon)

A modern, zero-dependency Lovelace **boiler & solar water heater card** for **Home Assistant**, built with crisp animated CSS/SVG graphics, **Full & Compact Tile modes**, dynamic thermal colors, thermostat standby detection, estimated hot showers, live current/power & countdown timer display, drag-and-drop quick timer presets, multi-language & RTL support, Sections View sizing, and a built-in Visual Editor.

If you find this card useful and want to support its ongoing development, feel free to buy me a coffee!

<a href="https://www.buymeacoffee.com/orensharon" target="_blank">
  <img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="45" />
</a>

---

## Features

- **Full & Compact Tile Modes (`compact`)** — Display either a detailed animated water tank card or a sleek compact tile that combines boiler status, temperature, current/power load, and live countdown timer in a single row.
- **Dynamic Thermal CSS/SVG Tank** — Pure CSS/SVG water tank whose fill level and color gradient automatically adapt to real-time water temperature (cold blue → warm amber → hot red), complete with animated water waves, rising bubbles, and a glowing heating coil when active.
- **Smart Thermostat Standby Detection** — When linked to a current (`A`) or power (`W`) sensor, automatically distinguishes between active **Heating** and **On (At Temp)** when the thermostat cuts off power.
- **Solar Water Heater Indicator (`show_solar`)** — Displays a subtle daytime solar indicator using Home Assistant's `sun.sun` state when water is warm without electric heating.
- **Estimated Hot Showers (`show_showers`)** — Calculates the approximate number of hot showers available based on your configured tank volume (`tank_volume`) and current water temperature.
- **Live Countdown Timer & Current/Power Load** — Supports both native Home Assistant `timer.*` entities (with live 1-second countdown) and remaining-time `sensor.*` entities (e.g. Switcher), plus click-through More Info dialogs.
- **Drag-and-Drop Quick Timer Presets** — One-tap customizable timer buttons (default `15m`, `30m`, `45m`, `60m`) with active state highlighting, editable and reorderable via drag-and-drop inside the Visual Editor.
- **Works with Any Boiler Setup** — Supports `water_heater.*`, `switch.*` (Shelly, Switcher, Tuya, Zigbee, ESPHome), and `input_boolean.*` entities, with optional temperature, power/current, and timer entities.
- **Multi-Language & Full RTL Support** — Auto-detects Home Assistant's language (or set manually) with built-in translations for **English, Hebrew (עברית), Arabic (العربية), Russian (Русский), French (Français), German (Deutsch), Spanish (Español), Italian (Italiano), and Dutch (Nederlands)** — for both the card and the Visual Editor.
- **Home Assistant Sections View & Accessibility** — Implements `getGridOptions()` for native drag-to-resize layouts, uses official Home Assistant theme variables (Light & Dark Mode), and respects `prefers-reduced-motion` plus an `animate` toggle.

---

## Installation

### Via HACS (Custom Repository)

1. Open **HACS** in Home Assistant.
2. Click the three-dot menu in the top right and select **Custom repositories**.
3. Add repository URL:
   ```text
   [https://github.com/sharonoren1/modern-boiler-card](https://github.com/sharonoren1/modern-boiler-card)
   ```
4. Select category **Dashboard** (or **Lovelace**) and click **Add**.
5. Search for **Modern Boiler Card** and click **Download**.
6. Reload your browser / Home Assistant app.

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
timer_entity: timer.small_boiler
tank_volume: 60
min_temp: 20
max_temp: 70
compact: false
show_showers: true
show_presets: true
show_solar: true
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
compact: true
```

### Native `water_heater` Entity Example

```yaml
type: custom:modern-boiler-card
entity: water_heater.main_boiler
tank_volume: 150
```

---

## Options Reference

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `entity` | `string` | **Required** | Primary boiler entity (`switch.*`, `water_heater.*`, or `input_boolean.*`). |
| `name` | `string` | Friendly name | Optional custom display name. |
| `temperature_entity` | `string` | `""` | Optional `sensor.*` for water temperature (auto-read from `water_heater` if omitted). |
| `power_entity` | `string` | `""` | Optional `sensor.*` for electric current (`A`) or power (`W`); also enables thermostat standby detection. |
| `timer_entity` | `string` | `""` | Optional `timer.*` (live countdown + started by quick presets) or remaining-time `sensor.*`. |
| `compact` | `boolean` | `false` | Render as a compact single-row tile instead of the full tank view. |
| `language` | `string` | `auto` | UI language: `auto`, `en`, `he`, `ar`, `ru`, `fr`, `de`, `es`, `it`, `nl`. |
| `tank_volume` | `number` | `120` | Tank capacity in liters (`15`–`500`) used for shower estimation. |
| `min_temp` | `number` | `20` | Cold reference temperature (°C) for tank fill level scaling. |
| `max_temp` | `number` | `70` | Hot reference temperature (°C) for tank fill level scaling. |
| `show_showers` | `boolean` | `true` | Show estimated available hot showers in full mode. |
| `show_presets` | `boolean` | `true` | Show quick timer preset buttons in full mode. |
| `timer_presets` | `list` | `15/30/45/60m` | Custom list of `{ label, minutes }` objects (editable and reorderable via drag-and-drop in the Visual Editor). |
| `show_solar` | `boolean` | `true` | Show daytime solar indicator when `sun.sun` is above the horizon and water is warm without electric heating. |
| `animate` | `boolean` | `true` | Enable or disable water wave, bubble, and heating coil animations (also respects `prefers-reduced-motion`). |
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
