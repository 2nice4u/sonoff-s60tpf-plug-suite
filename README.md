# Sonoff S60TPF Plug Suite

🇬🇧 English · [🇩🇪 Deutsch](README.de.md)

ESPHome firmware with a built-in web app for the **Sonoff S60TPF / S60TPG** (ESP32-C3 smart plug with power metering).
Everything runs on the plug: no cloud, no Home Assistant needed. Works with Home Assistant too (encrypted API).
Prerequisite: the plug is converted from the Sonoff firmware to ESPHome with [firmware-liberator](https://github.com/adamsthws/firmware-liberator).

> **Status:** image and own build run on real S60TPF plugs (setup, Home Assistant, web password, updates, power loss, [firmware-liberator](https://github.com/adamsthws/firmware-liberator) back and forth).
> Please report problems as an issue.

<p align="center"><img src="docs/img/start-hell-dunkel.png" alt="Start page of the web app, light on the left, dark on the right" width="720"></p>

## Features

- **Web app** (light/dark, German/English via the button in the header, phone friendly): watt knob in an LED ring, on/off, power, voltage, current
- **10 timers** (on/off/toggle, weekdays, clock time or sunrise/sunset ±120 min, random up to 60 min)
- **Presence simulation** (up to 4 time windows, random on-blocks and pauses, vacation mode)
- **Quick timer** ("off in 30 min", "on now, then off")
- **Statistics and costs** (power over the day, 30 days, price to 0.1 ct), daily limit, standby killer
- **Operating hours** (relay on / device running above an adjustable threshold) and **10 reading marks** with a note: consumption, costs and runtime since a meter reading
- **Overload protection** with adjustable limit (up to 3680 W) and delay; it beats timers and simulation
- **Plug name** (e.g. "Couch light"), **power-on behaviour** and **button lock** adjustable
- **Updates right in the app** with feedback whether the new firmware runs
- Event log and live log in the app, less traffic to Home Assistant (adjustable)
- Works without internet. Time comes via SNTP, then the plug keeps counting on its own.

## Install the prebuilt image

You need no ESPHome install and no `secrets.yaml`. The image contains no WiFi password and no key.

1. **Convert the stock plug to ESPHome** with [firmware-liberator](https://github.com/adamsthws/firmware-liberator) (see its instructions).
   The tool saves a backup under `captures/devices/<MAC>/sonoff-backup/`. It contains your WiFi password and the eWeLink keys in plain text: **never publish it**.
2. Download `s60-plug-vX.Y.Z.ota.bin` from [Releases](../../releases). There is only one image: the web app is bilingual, entities in Home Assistant have English names.
3. Open the web page of the converted plug (IP from your router) and upload the `.ota.bin` with its **update** function.
4. The plug restarts and usually takes over the WiFi of the liberator's intermediate firmware. It is back on your network right away, named `s60-plug-xxxxxx` (the last characters of its MAC address, e.g. in your router's DHCP leases). Done, continue with step 6.
5. If that does not work (no WiFi taken over, plug out of range), it opens an **open hotspot** `s60-plug-xxxxxx` after about 30 seconds. Connect your phone, open `http://192.168.4.1/`, pick your **WiFi** in the setup, enter the password and choose whether you use **Home Assistant**. Save: the plug tests the WiFi (up to 40 seconds). A wrong password gives a message right away. If it works, the plug restarts. Put your phone back on your home WiFi, then the link on the done page opens the plug (`http://s60-plug-xxxxxx.local/`).
6. Open `http://s60-plug-xxxxxx.local/` or the IP from your router.

If the setup was skipped, Home Assistant is set to "use" (HA has 30 minutes after every start to add the plug). Change it under Setup → Access and WiFi.

### Home Assistant

- With **Home Assistant** selected, HA has **30 minutes** after every start to find the plug (ESPHome integration) and add it. HA hands over the API key. After that the connection is encrypted only. After the first pairing the plug restarts once after 10 seconds so HA reconnects cleanly.
- "Without Home Assistant": the API accepts no connections. The plug runs on its own (web app, timers, simulation).
- Change it under **Setup → Home Assistant**. Switching off deletes the pairing and restarts the plug.
- HA gets **26 entities**: relay, measurements, operating hours, overload, the main switches (timers, simulation, standby killer, daily limit, button lock), power-on state, overload threshold, electricity price, daily limit value, restart and diagnostics.
  Fine settings, raw timer data, reset buttons and risky functions (factory reset, reset web password) are only in the web app. In your own build `ha_hide: "false"` gives HA all entities as up to 1.6.0.

### Plug name

Under **Setup → Plug name** you give the plug its own name, e.g. "Couch light". It is shown in the header and the browser tab, with the device name `s60-plug-xxxxxx` below.
In Home Assistant you rename the device and the `Relay` entity there yourself (device → pencil icon).

### Alexa (via Home Assistant)

The plug has no built-in Alexa support (like Tasmota's Hue emulation). The easy way is through Home Assistant:

- **Emulated Hue** (built into HA, local, free): HA presents the plug to Alexa as a Hue lamp. In Home Assistant's `configuration.yaml`:

  ```yaml
  emulated_hue:
    listen_port: 80                  # newer Echo devices expect port 80
    expose_by_default: false
    entities:
      switch.s60_plug_a73be0_relay:  # your Relay entity in HA
        name: "Couch light"
        hidden: false
  ```

  Restart HA, then "Discover devices" in the Alexa app. After that: "Alexa, turn on couch light". Echo and Home Assistant must be on the same network (VLAN).
- **Home Assistant Cloud** (Nabu Casa, paid): Alexa skill without configuration, names come from HA.

### Web password (optional)

Without a password, anyone on your home network can control the plug and upload firmware. The web app points this out.
Set a password under **Setup → Access and WiFi**. It protects the web app, the firmware upload (`/update`) and ESPHome OTA.

With a password set, firmware-liberator asks for it when flashing (see [Back to the stock firmware or to Tasmota](#back-to-the-stock-firmware-or-to-tasmota)).

### Button on the plug

| Action | Effect |
|---|---|
| press 1× | toggle the relay (after about 0.4 s; also acknowledges an overload). With **button lock** (Setup → Plug) the button does not switch |
| press 3× quickly | open hotspot `s60-plug-xxxxxx` for 15 min to read the plug without WiFi (prebuilt image only; the relay stays as it is) |
| hold 3–5 s, release | remove web password |
| hold 6–9 s, release | setup like new: erase WiFi, hotspot opens |
| hold 10 s | restart in safe mode |
| unplug/plug 5× quickly | factory reset (erases the settings, calibration is kept) |

### Reading without WiFi (e.g. a pump in the basement)

The plug keeps counting without WiFi: energy, operating hours and marks. Only the clock is missing (daily values, timers).
To read it, press the button 3× quickly, connect your phone to the hotspot `s60-plug-xxxxxx` and open `http://192.168.4.1/`.
The date of a mark comes from the phone. The hotspot closes after 15 minutes (pressing 3× again extends it).
In your own build the fallback hotspot opens by itself after about 1 minute without WiFi (with your `ap_password`).

### Two WiFis

**Setup → Access and WiFi** has two slots, e.g. house WiFi and a repeater in the garden. Each can be edited, WiFi 2 also cleared.
If both are in range the plug takes the one with better reception. If one fails it switches to the other. "Setup like new" (button 6–9 s) and factory reset erase both.
In your own build list several WiFis directly in the YAML (`wifi: networks:`).

### Poor reception

**Setup → Device** shows signal and access point (MAC address and channel), **Setup → Access and WiFi** the **transmit power** (8.5–20 dB, takes effect immediately and is saved).
20 dB is usually best, some plugs run more stable with less (e.g. 15 or 8.5 dB). WiFi power saving is off from 1.7.0.
If the plug is connected to a distant access point, a restart often helps. Below about −80 dBm usually only a closer access point or another socket helps.

### Calibration

Readings are corrected with Sonoff's factory calibration stored on the plug. **Setup → Device → Calibration** shows where it comes from:
`stock NVS` (Sonoff values), `saved copy` (own copy), `manual` (entered by hand) or `missing` (none, readings are then a few percent off).
From 1.7.0 the firmware keeps its own copy at start, and a factory reset leaves the Sonoff values in place.

If the values are missing, get them from the firmware-liberator backup. Easiest: **Setup → Device → Read from backup file** and pick `captures/devices/<MAC address>/sonoff-backup/flash.bin`. The app searches it in the browser and sends only the calibration line.
Or in a terminal, in the plug's folder `captures/devices/<MAC address>`:

```bash
grep -r -a -o -h '"calib_coefficient0":"[^"]*"' . | sort -u
```

Paste the line under **Setup → Device → Enter calibration**. An empty field deletes the own copy.

### After power loss

Under **Setup → Plug** (and in Home Assistant as `Power-on state`): last state (else off / else on), always off, always on. Also applies after updates and restarts.
During the restart (about 1–2 s) the relay is off. For loads that must not be interrupted (e.g. a server rack), check with a lamp first.

### Updates

Download the new version (Releases page; the app shows a link under Setup → Update when your browser has internet) and upload it under **Setup → Update**.
After the upload the plug installs the firmware and restarts. The app waits for it and then reports "Update successful" with the new firmware build (or that the update was not applied). Settings, timers, marks and counters are kept. The relay does not switch.
Alternatively use the web page at `/update`.

**Development build:** the pre-release [`dev-latest`](../../releases/tag/dev-latest) is rebuilt on every change on `dev` (`s60-plug-dev-latest.ota.bin`). For testing, not for daily use.
**New ESPHome versions:** a monthly check builds the suite with the newest ESPHome and opens a pull request. A new image only follows after testing on a plug, as its own version.

## With the ESPHome Builder (one YAML)

For use with Home Assistant and your own credentials you only need **one short YAML**. ESPHome fetches the packages, the web app and everything else from GitHub while building.

1. In the ESPHome Builder create a new device and paste [examples/s60-plug-builder.yaml](examples/s60-plug-builder.yaml).
2. Add to `secrets.yaml`: `api_key`, `ota_password`, `wifi_ssid`, `wifi_password`, `ap_password`.
3. Press **Install**. The first install onto a plug converted with firmware-liberator goes through "Manual download" and the plug's update page.
4. To update later, just press **Install** again.

`ref:` selects the version: `main` (tested), `dev` (development) or a tag like `v1.6.0`. `refresh: 1d` fetches at most once a day, `refresh: 0s` on every install.
`packages/s60-remote.yaml` creates the Home Assistant entities with English names. The web app language is switched independently with the button in the header.

## Back to the stock firmware or to Tasmota

With [firmware-liberator](https://github.com/adamsthws/firmware-liberator) you can go back to the Sonoff firmware, to Tasmota or to another ESPHome at any time.
It uploads via ESPHome OTA. If the plug is protected, it asks in stage 4:

```
 -- ESPHome's update password
     1. Type its update password
     2. Type its API encryption key
     3. Try again - I have removed it
```

| Firmware on the plug | What to enter |
|---|---|
| Own build | **1**, your `ota_password` from `secrets.yaml` |
| Prebuilt image with web password | **1**, the **web password** (OTA uses the same password) |
| Prebuilt image without web password | nothing, it should run through without asking |

If you are stuck (password forgotten, image paired with Home Assistant and it still asks):
in the web app remove the web password under **Setup → Access and WiFi** and choose "Do not use Home Assistant" under **Setup → Home Assistant**. The plug restarts and is unprotected afterwards.
Without access to the web app: hold the button for **3–5 s** to remove the web password. Then choose **3** in the liberator.

## Build it yourself (ESPHome Builder, Home Assistant)

For your own setup with fixed WiFi, API key and OTA password from your `secrets.yaml`:

```
s60-plug.yaml            device YAML (name, WiFi/API/OTA from secrets.yaml)
plug-app.js              web app, embedded into the firmware
packages/
  s60-hardware.yaml      hardware: relay, metering (CSE7759B), button, calibration, overload protection
  plug-lang-en.yaml      entity names in Home Assistant (English)
  plug-core.yaml         web app, location, channels, event log, device info (required)
  plug-channel.yaml      registers a relay as a channel
  plug-timer.yaml        10 timers (optional)
  plug-presence.yaml     presence simulation (optional)
  plug-energy.yaml       statistics, costs, quick timer, standby killer, daily limit (optional)
  plug-image.yaml        prebuilt image only: setup, web password, HA window
  s60-remote.yaml        all-in-one package for the one-YAML setup
components/plug_access/  runtime web password (image only)
firmware/                device file of the prebuilt image
```

Put everything into `/config/esphome/`. `secrets.yaml` needs: `api_key`, `ota_password`, `wifi_ssid`, `wifi_password`, `ap_password`.
First flash onto a plug converted with firmware-liberator:

```
esphome run s60-plug.yaml --device <ip-or-name>.local
```

The comment "Sonoff-S60" and the names `Relay`, `Voltage`, `Power`, `WiFi Signal` stay unchanged so firmware-liberator recognises the plug.
Entity names in Home Assistant are always English; the web app language does not depend on them.

### Time zone

The time zone is `Europe/Berlin` (substitution `timezone`). It decides when timers and sun times switch. It is fixed in the prebuilt image.
For another zone, build it yourself with `timezone: America/New_York` (IANA name) under `substitutions:` in `s60-plug.yaml`.

### Other hardware

The packages work with other relay hardware as well. The device YAML needs `time:` with `id: sntp_time`, a switch per relay and one `plug-channel.yaml` line each (up to 8 channels),
optionally `ui_*` substitutions for power, voltage etc., and a global `plug_block_on` while switching on must be blocked. Example with 2 relays:

```yaml
packages:
  lang:  !include packages/plug-lang-en.yaml
  core:  !include packages/plug-core.yaml
  ch1: !include
    file: packages/plug-channel.yaml
    vars: { ch: 1, switch_id: relay1, switch_name: "Relay 1", ch_name: "Lamp" }
  ch2: !include
    file: packages/plug-channel.yaml
    vars: { ch: 2, switch_id: relay2, switch_name: "Relay 2", ch_name: "Fan" }
  timer: !include packages/plug-timer.yaml
```

### New hardware profile (another ESP32-C3 plug)

Everything device specific lives in a hardware package (`packages/s60-hardware.yaml`). A new profile, e.g. for Athom V3 or Shelly Plug S Gen3, needs:

1. `packages/<profile>-hardware.yaml` with relay (`id: relay`), metering (`id: power`, live sensors `Power Live`/`Voltage Live`/`Current Live`), button, overload protection and the substitutions `hw_profile`, `hw_name`, `button_pin`, `button_inverted`, plus the globals `plug_block_on` and `plug_ap_req`.
2. A **board check** at start (like on the S60): if the board does not match, the firmware switches no pin.
3. `firmware/<profile>-plug-image.yaml` (like `s60-plug-image.yaml`, with the new hardware package) and `packages/<profile>-remote.yaml` for the builder.
4. One `profile:` line in the workflow. The release then gets `<profile>-plug-vX.Y.Z.ota.bin`, and the app offers the matching file for updates.

New profiles are added once someone tests them on real hardware. If you have a suitable plug, please open an issue.

## How the features work

- **Timers** run entirely on the plug, without HA and without internet (time via SNTP needed). A time that has already passed at a restart is not caught up. Sun times need the location (Setup → Location).
- **Simulation:** each plug on its own, no groups. Without a valid time it does nothing and the app hides the tab. After a power loss the plug needs a time sync again (no battery for the clock).
- **Overload protection** has priority: a tripped plug is not switched on by timers, simulation or the quick timer. Switching on by hand acknowledges the overload.
- **Statistics:** counters hourly, daily values daily, settings only on change (about 30–40 flash writes per day in total).
- **Location search:** the browser asks OpenStreetMap, the plug needs no internet. "Use device location" only works over HTTPS and is usually blocked on `http://`. You can enter coordinates by hand.
- All numbers: type them or use −/+ (hold to go faster). Decimal point, no thousands separator.

History: [CHANGELOG.md](CHANGELOG.md).

## Security

- The image and the repo contain **no** WiFi password, key or OTA password. `secrets.yaml` and firmware-liberator backups are in `.gitignore`.
- The setup hotspot is **open** (no password). It is only for first setup and emergencies and after the first WiFi connection it only comes up via the button (3× short or 6–9 s).
- Run the plug in trusted networks only (IoT VLAN). The web app uses http, not https.

## License

MIT, see [LICENSE](LICENSE). The prebuilt images contain the ESPHome runtime (ESPHome license: MIT and GPL-3.0). Icons: [Tabler Icons](https://tabler.io/icons) (MIT).
