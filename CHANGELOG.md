# Changelog

## 1.6.0 – fertiges Image / prebuilt image
- **DE:** Fertige Images (`.ota.bin`, Deutsch und Englisch) über GitHub Actions, ohne Zugangsdaten. Ersteinrichtung in der Web-App (Ersatz-WLAN, WLAN-Auswahl, Home Assistant ja/nein), Home-Assistant-Fenster (30 min) für den API-Schlüssel, freiwilliges Web-Passwort (schützt Web-App, `/update` und ESPHome-OTA), WLAN-Wechsel im Betrieb, Update-Hinweis in der App, Rettung über die Taste (3–5 s Passwort entfernen, 6–9 s Einrichtung wie neu).
- **DE:** Hardware-Datei als Paket (`packages/s60-hardware.yaml`), `s60-plug.yaml` enthält nur noch Name, Sprache und die Zugangsdaten aus `secrets.yaml`.
- **EN:** Prebuilt images (`.ota.bin`, German and English) built by GitHub Actions, without credentials. First setup in the web app (hotspot, WiFi picker, Home Assistant yes/no), Home Assistant window (30 min) for the API key, optional web password (protects web app, `/update` and ESPHome OTA), WiFi change at runtime, update hint in the app, button rescue (3–5 s remove password, 6–9 s setup like new).
- **DE:** Eine kurze YAML für den ESPHome Builder (`examples/s60-plug-builder.yaml`), alles Weitere kommt per Remote-Paket von GitHub (`ref:` main/dev/Tag).
- **EN:** One short YAML for the ESPHome Builder (`examples/s60-plug-builder.yaml`), everything else comes as a remote package from GitHub (`ref:` main/dev/tag).
- **EN:** Hardware file is a package now (`packages/s60-hardware.yaml`); `s60-plug.yaml` only holds name, language and the credentials from `secrets.yaml`.

## 1.5.1
- Alle Plus-/Minus-Felder als Pille mit runden Buttons. Simulation: Fensterliste mit Klartext, Verhalten im Fenster eingeklappt, Fenster-Vorschau.
- All plus/minus fields as a pill with round buttons. Simulation: window list in plain text, collapsible behaviour, window preview.

## 1.5.0
- Anwesenheitssimulation (`plug-presence.yaml`): bis zu 4 Zeitfenster, zufällige Ein-Blöcke und Pausen, Urlaubsmodus, Überlastschutz hat Vorrang.
- Presence simulation (`plug-presence.yaml`): up to 4 time windows, random on-blocks and pauses, vacation mode, overload protection has priority.

## 1.4.3
- Überlast-Verzögerung einstellbar, Höchstwert 3680 W, Standby-Killer auch ohne Anlaufen, deutlich weniger Datenverkehr zu Home Assistant (Power/Voltage/Strom gedrosselt und gemeinsam gesendet).
- Adjustable overload delay, maximum 3680 W, standby killer also without start-up, much less traffic to Home Assistant (power/voltage/current throttled and sent together).

## 1.4
- Tab Statistik (Kosten, Verlauf, Zähler), Kurzzeit-Timer, Tageslimit, Standby-Killer; Korrekturen 1.4.1 und 1.4.2 (Klicks, Zähler, Tageslimit).
- Statistics tab (costs, history, counters), quick timer, daily limit, standby killer; fixes 1.4.1 and 1.4.2 (taps, counters, daily limit).

## 1.0 – 1.3
- Web-App mit 10 Timern, Sonnenzeiten, Zufall, Ereignisprotokoll und Live-Log, LED-Kranz, Handy-Ansicht, Überlastschutz mit Schieberegler.
- Web app with 10 timers, sun times, random offset, event log and live log, LED ring, phone layout, overload protection with slider.
