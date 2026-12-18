# Changelog

## 1.7.1 – übersichtlichere Setup-Seite / clearer setup page

**Deutsch**
- Setup → Zugang und WLAN: Web-Passwort und WLAN sind mit Farbstreifen und farbigen Überschriften klar voneinander getrennt.
- Setup → Home Assistant: Verbindung und Kopplung (bisher unter Zugang und WLAN) und Datenverkehr stehen jetzt zusammen in einer Karte.
- Die Sendeleistung steht jetzt unter Setup → Zugang und WLAN beim WLAN (eigener Build: weiter unter Gerät).

**English**
- Setup → Access and WiFi: web password and WiFi are clearly separated by colour stripes and coloured headings.
- Setup → Home Assistant: connection and pairing (previously under Access and WiFi) and data traffic are now together in one card.
- Transmit power moved to Setup → Access and WiFi, in the WiFi part (own build: still under Device).

## 1.7.0 – weniger Entitäten, besserer Empfang / fewer entities, better reception

**Deutsch**

Geändert
- Home Assistant bekommt nur noch 26 statt 72 Entitäten. Feineinstellungen, Timer-Rohdaten, Zurücksetzen-Knöpfe und riskante Funktionen gibt es nur noch in der Web-App. Eigener Build: `ha_hide: "false"` stellt den alten Umfang her.
  Nach dem Update stehen die entfernten Entitäten in HA als „nicht mehr vorhanden“ und lassen sich dort löschen.
- WLAN-Energiesparen aus (stabilere Verbindung, schnellere Reaktion).

Neu
- Sendeleistung einstellbar (Setup → Gerät, 8,5–20 dB, wirkt sofort).
- Anzeige von Access Point und Kanal (Setup → Gerät).
- Währung einstellbar (Statistik → Strompreis, z. B. CHF). Die Einheit in Home Assistant setzt im eigenen Build `currency:`.
- Strompreis in ganzen Einheiten pro kWh (z. B. 0.321 €/kWh, 70 Ft/kWh) statt ct/kWh. Der gespeicherte Preis wird beim Update einmal umgerechnet. In HA hat die Preis-Entität jetzt die Einheit €/kWh.
- Zwei WLANs wie bei Tasmota (Setup → Zugang und WLAN): Liste mit zwei Plätzen, einzeln bearbeiten oder leeren. Sind beide erreichbar, nimmt die Dose das mit dem besseren Empfang, fällt eins aus, das andere. Eigener Build: mehrere WLANs unter `wifi: networks:`.
- Tab-Symbol im Browser (hellblaue Steckdose).
- Kopfzeile übersichtlicher: Signal (Balken, grün/gelb/rot), IP, Gerätename und Version als Pillen.
- Die App bleibt beim Neuladen (F5) auf der Seite und an der Stelle, an der man war.
- Ersteinrichtung: Die Dose testet das WLAN vor dem Neustart. Ein falsches Passwort wird sofort gemeldet, das Formular ist gleich wieder da. Die Fertig-Seite hat einen klickbaren Link zur Dose (`.local`) und den Hinweis, vorher den Neustart abzuwarten und zurück ins Heim-WLAN zu wechseln.
- Grundlage für weitere Steckdosen mit ESP32-C3: Hardware-Profile, ein Image je Profil, die App wählt beim Update die passende Datei.
- Kalibrierung: eigene Kopie der Sonoff-Werte, die keine Werkseinstellungen löschen; Eintragen von Hand oder direkt aus der Backup-Datei `flash.bin` von firmware-liberator (Setup → Gerät, die Datei bleibt im Browser).

Behoben
- Werkseinstellungen (Knopf oder 5× einstecken) löschten den ganzen Speicher samt Sonoff-Kalibrierung. Jetzt nur noch die Einstellungen der Suite.

**English**

Changed
- Home Assistant gets 26 instead of 72 entities. Fine settings, raw timer data, reset buttons and risky functions are only in the web app. Own build: `ha_hide: "false"` restores the previous set.
  After the update the removed entities show as "no longer provided" in HA and can be deleted there.
- WiFi power saving off (more stable connection, faster response).

New
- Adjustable transmit power (Setup → Device, 8.5–20 dB, takes effect immediately).
- Access point and channel shown (Setup → Device).
- Adjustable currency (Statistics → Electricity price, e.g. CHF). In your own build `currency:` sets the unit in Home Assistant.
- Electricity price in whole units per kWh (e.g. 0.321 €/kWh, 70 Ft/kWh) instead of ct/kWh. The stored price is converted once on update. The price entity in HA now uses €/kWh.
- Two WiFis like Tasmota (Setup → Access and WiFi): list with two slots, edit or clear each. If both are in range the plug takes the one with better reception, if one fails the other. Own build: several WiFis under `wifi: networks:`.
- Browser tab icon (light blue plug).
- Clearer header: signal (bars, green/yellow/red), IP, device name and version as pills.
- The app stays on the same page and position when reloading (F5).
- First setup: the plug tests the WiFi before restarting. A wrong password is reported right away and the form is back at once. The done page has a clickable link to the plug (`.local`) and a hint to wait for the restart and switch back to the home WiFi first.
- Groundwork for more ESP32-C3 plugs: hardware profiles, one image per profile, the app picks the matching update file.
- Calibration: own copy of the Sonoff values that no factory reset erases; enter by hand or read straight from the firmware-liberator backup file `flash.bin` (Setup → Device, the file stays in the browser).

Fixed
- Factory reset (button or 5× plugging) erased the whole storage including the Sonoff calibration. Now only the suite's settings.

## 1.6.0 – fertiges Image, Ersteinrichtung, Ablesemarken / prebuilt image, first setup, reading marks

**Deutsch**

Neu
- Fertiges Image (`.ota.bin`) über GitHub Actions, ohne Zugangsdaten. Übernimmt in der Regel das WLAN der firmware-liberator-Zwischenfirmware, sonst Ersteinrichtung über ein offenes Ersatz-WLAN (`s60-plug-xxxxxx`, `http://192.168.4.1`).
- Home Assistant optional: nach jedem Start 30 Minuten zum Hinzufügen, danach verschlüsselt. Nach der ersten Kopplung startet die Dose einmal selbst neu.
- Freiwilliges Web-Passwort (schützt Web-App, `/update` und ESPHome-OTA), WLAN-Wechsel in der App (bei falschem Passwort zurück ins alte WLAN).
- Eine kurze YAML für den ESPHome Builder (`examples/s60-plug-builder.yaml`), alles Weitere kommt von GitHub (`ref:` main, dev oder Tag).
- Betriebsstunden (Relais an / Gerät lief über einstellbarer Schwelle, auch als Sensoren in HA).
- 10 Ablesemarken mit Bemerkung: Zählerstand per Knopf oder von Hand, Verbrauch, Kosten, Ø pro Tag und Laufzeit seither.
- Name der Steckdose (Kopfzeile und Browser-Tab), Gerätename in der Kopfzeile.
- Verhalten nach Stromausfall einstellbar (`Power-on state`), Tastensperre (`Button lock`).
- Taste: 3× kurz öffnet den Hotspot für 15 Minuten (Ablesen ohne WLAN), 3–5 s entfernt das Web-Passwort, 6–9 s Einrichtung wie neu.
- Startseite: Überlastgrenze und Auslastung mit farbigem Balken, Antippen öffnet die Einstellung.
- Update über die App mit Rückmeldung: Die App wartet auf die neu gestartete Dose und meldet Erfolg (mit Firmware-Stand) oder Fehlschlag.
- Schriftgröße wählbar (Klein/Normal/Groß), auf Laptop/PC automatisch größer.

Geändert
- Entitätsnamen in Home Assistant immer englisch, die Web-App bleibt zweisprachig (Knopf in der Kopfzeile, Standard: Browsersprache). **Achtung:** Dosen mit deutschen Namen bekommen in HA neue Entitäten.
- Hardware als Paket (`packages/s60-hardware.yaml`), `s60-plug.yaml` enthält nur noch Name und Zugangsdaten.
- Neues Aussehen: Kopfzeilen der Karten mit Farbband, mehr Kontrast, Zahlenfelder als Zeile (Bezeichnung links, Feld rechts), kürzere Bezeichnungen.
- Timer-Editor: Wochentage → Aktion → Auslöser → Zeit → Zufall; Zufall „Beides · Später · Früher“. Simulation: „Kürzeste/Längste Laufzeit“ und „Pause“.
- Ereignisprotokoll auf 30 Einträge begrenzt. Taste: Einzeldruck schaltet ca. 0,4 s verzögert (wegen der Mehrfachklicks).
- Firmware-Angabe mit Bauzeit.

Behoben
- Web-App blieb auf „Lade …“ stehen: ESPHome kappt Web-Antworten bei etwa 5 KB, die Geräteinfo ist jetzt aufgeteilt.
- Rückfrage beim Zurücksetzen erschien am Seitenende statt am Knopf.
- Falsche Beschriftung bei den Zufall-Knöpfen.

**English**

New
- Prebuilt image (`.ota.bin`) built by GitHub Actions, without credentials. Usually takes over the WiFi of the firmware-liberator intermediate firmware, otherwise first setup via an open hotspot (`s60-plug-xxxxxx`, `http://192.168.4.1`).
- Home Assistant optional: 30 minutes after every start to add the plug, encrypted afterwards. After the first pairing the plug restarts once by itself.
- Optional web password (protects web app, `/update` and ESPHome OTA), WiFi change in the app (falls back to the old WiFi on a wrong password).
- One short YAML for the ESPHome Builder (`examples/s60-plug-builder.yaml`), everything else comes from GitHub (`ref:` main, dev or a tag).
- Operating hours (relay on / device running above an adjustable threshold, also as HA sensors).
- 10 reading marks with a note: meter reading taken over or entered by hand, consumption, costs, average per day and runtime since.
- Plug name (header and browser tab), device name in the header.
- Power-on behaviour adjustable (`Power-on state`), button lock (`Button lock`).
- Button: 3× short opens the hotspot for 15 minutes (reading without WiFi), 3–5 s removes the web password, 6–9 s setup like new.
- Start page: overload limit and load with a coloured bar, tapping opens the setting.
- Update via the app with feedback: the app waits for the restarted plug and reports success (with firmware build) or failure.
- Text size selectable (small/normal/large), automatically larger on laptop/PC.

Changed
- Entity names in Home Assistant are always English, the web app stays bilingual (button in the header, default: browser language). **Note:** plugs with German names get new entities in HA.
- Hardware as a package (`packages/s60-hardware.yaml`), `s60-plug.yaml` only holds name and credentials.
- New look: card headers with a coloured band, more contrast, number fields as a row (label left, field right), shorter labels.
- Timer editor: weekdays → action → trigger → time → random; random "Both · Later · Earlier". Simulation: "Shortest/Longest run" and "pause".
- Event log limited to 30 entries; button: a single press toggles after about 0.4 s.
- Firmware version with build time.

Fixed
- Web app stuck at "Loading …": ESPHome truncates web responses at about 5 KB, the device info is split up now.
- Reset confirmation appeared at the end of the page instead of at the button.
- Wrong labels on the random buttons.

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
