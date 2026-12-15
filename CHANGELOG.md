# Changelog

## 1.6.0 – fertiges Image / prebuilt image
- **DE:** Ein fertiges Image (`.ota.bin`) über GitHub Actions; Entitätsnamen in Home Assistant englisch, Sprache der Web-App per Knopf (Standard: Browsersprache), ohne Zugangsdaten. Ersteinrichtung in der Web-App (Ersatz-WLAN, WLAN-Auswahl, Home Assistant ja/nein), Home-Assistant-Fenster (30 min) für den API-Schlüssel, freiwilliges Web-Passwort (schützt Web-App, `/update` und ESPHome-OTA), WLAN-Wechsel im Betrieb, Update-Hinweis in der App, Rettung über die Taste (3–5 s Passwort entfernen, 6–9 s Einrichtung wie neu).
- **DE:** Hardware-Datei als Paket (`packages/s60-hardware.yaml`), `s60-plug.yaml` enthält nur noch Name, Namensdatei und die Zugangsdaten aus `secrets.yaml`.
- **EN:** One prebuilt image (`.ota.bin`) built by GitHub Actions; entity names in Home Assistant are English, web app language via button (default: browser language), without credentials. First setup in the web app (hotspot, WiFi picker, Home Assistant yes/no), Home Assistant window (30 min) for the API key, optional web password (protects web app, `/update` and ESPHome OTA), WiFi change at runtime, update hint in the app, button rescue (3–5 s remove password, 6–9 s setup like new).
- **DE:** Eine kurze YAML für den ESPHome Builder (`examples/s60-plug-builder.yaml`), alles Weitere kommt per Remote-Paket von GitHub (`ref:` main/dev/Tag).
- **EN:** One short YAML for the ESPHome Builder (`examples/s60-plug-builder.yaml`), everything else comes as a remote package from GitHub (`ref:` main/dev/tag).
- **EN:** Hardware file is a package now (`packages/s60-hardware.yaml`); `s60-plug.yaml` only holds name, names file and the credentials from `secrets.yaml`.
- **DE:** Geräteinfo für die Web-App aufgeteilt (`Plug Info` + je Funktion `Plug F <name>`): ESPHome kappt Web-Antworten bei etwa 5 KB, die Web-App blieb sonst auf „Lade …“ stehen. Ereignisprotokoll auf 30 Einträge begrenzt.
- **DE:** Entitätsnamen in Home Assistant überall englisch (Image, eigener Build, Ein-YAML). Deutsche Namensdatei entfällt. Achtung: Bestehende Dosen mit deutschen Namen bekommen in HA neue Entitäten.
- **EN:** Device info for the web app split up (`Plug Info` + one `Plug F <name>` per feature): ESPHome truncates web responses at about 5 KB, so the app got stuck at "Loading …". Event log limited to 30 entries.
- **EN:** Entity names in Home Assistant are English everywhere (image, own build, one YAML). German names file removed. Note: existing plugs with German names get new entities in HA.
- **DE:** Lesbarkeit: größere Mindestschrift, kräftigere Nebentexte (hell und dunkel), auf Laptop/PC (ab 900 px Breite) automatisch 20 % größer, neue Auswahl Schriftgröße (Klein/Normal/Groß) unter Setup → Darstellung.
- **EN:** Readability: larger minimum text, stronger secondary text (light and dark), automatically 20 % larger on laptop/PC (900 px and wider), new text size choice (small/normal/large) under Setup → Appearance.
- **DE:** Betriebsstunden (Relais an / Gerät lief über einstellbarer Schwelle, auch als Sensoren in HA) und 10 Ablesemarken mit Bemerkung (Zählerstand per Knopf oder von Hand, Verbrauch/Kosten/Ø pro Tag/Laufzeit seither). Taste 3× kurz öffnet im Image den Hotspot für 15 min zum Ablesen ohne WLAN; Einzeldruck schaltet dafür ca. 0,4 s verzögert. Ereignisse „Zähler zurückgesetzt“ jetzt übersetzt.
- **EN:** Operating hours (relay on / device running above an adjustable threshold, also as HA sensors) and 10 reading marks with a note (meter reading taken over or entered by hand; consumption/costs/avg per day/runtime since). Pressing the button 3× opens the hotspot for 15 min in the image to read the plug without WiFi; a single press now toggles after about 0.4 s. "Counter reset" events are now translated.
- **DE:** Verhalten nach Stromausfall in Web-App und HA einstellbar (`Power-on state`), Tastensperre (`Button lock`), z. B. für den Serverschrank.
- **EN:** Power-on behaviour adjustable in the web app and HA (`Power-on state`), button lock (`Button lock`), e.g. for a server rack.
- **DE:** Kopfzeilen der Karten mit farbigem Band, gefülltem Symbol und größerem Titel (Setup, Automatik, Strompreis, Ablesemarken, Betriebsstunden).
- **EN:** Card headers with a coloured band, filled icon and larger title (setup, automation, price, reading marks, operating hours).
- **DE:** README: Abschnitt „Zurück zur Original-Firmware oder zu Tasmota“ (firmware-liberator fragt nach OTA-/Web-Passwort). Hinweis in der App korrigiert.
- **EN:** README: section "Back to the stock firmware or to Tasmota" (firmware-liberator asks for the OTA/web password). Hint in the app corrected.
- **DE:** Image übernimmt in der Regel das WLAN der Liberator-Zwischenfirmware (getestet), README angepasst. Kopfzeile zeigt den Gerätenamen (`s60-plug-xxxxxx`).
- **EN:** The image usually takes over the WiFi of the liberator's intermediate firmware (tested), README updated. Header shows the device name (`s60-plug-xxxxxx`).
- **DE:** Name der Steckdose zur Laufzeit (Setup → Name der Steckdose), steht in Kopfzeile und Browser-Tab. README: Alexa über Home Assistant (Emulated Hue).
- **EN:** Plug name at runtime (Setup → Plug name), shown in the header and browser tab. README: Alexa via Home Assistant (Emulated Hue).
- **DE:** Zahlenfelder schmal (4–6 Stellen), Einheit direkt neben der Zahl, Bezeichnung links und Feld rechts in einer Zeile; Bezeichnungen gekürzt.
- **EN:** Number fields narrow (4–6 digits), unit right next to the number, label left and field right in one row; labels shortened.
- **DE:** Image: Nach der ersten Kopplung mit Home Assistant startet die Dose nach 10 s selbst neu (vorher blieben Entitäten „nicht verfügbar“ bis zum Neustart).
- **EN:** Image: after the first pairing with Home Assistant the plug restarts itself after 10 s (before, entities stayed "unavailable" until a restart).
- **DE:** Timer-Editor: Reihenfolge Wochentage → Aktion → Auslöser → Zeit → Zufall.
- **EN:** Timer editor: order weekdays → action → trigger → time → random.
- **DE:** Update über die App: Anzeige „Wird installiert“ ab 100 %, die App wartet auf die neu gestartete Dose und meldet eindeutig Erfolg (mit Firmware-Stand) oder Fehlschlag; Live-Verbindung ruht während des Uploads. Firmware-Sensor mit Bauzeit.
- **EN:** Update via the app: "Installing" shown from 100 %, the app waits for the restarted plug and clearly reports success (with firmware build) or failure; live connection paused during upload. Firmware sensor with build time.
- **DE:** Startseite: Überlastgrenze und Auslastung groß unter dem Knopf, mit farbigem Balken; Antippen öffnet die Einstellung.
- **EN:** Start page: overload limit and load shown large below the button with a coloured bar; tapping opens the setting.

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
