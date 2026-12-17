# Sonoff S60TPF Plug Suite

[🇬🇧 English](README.md) · 🇩🇪 Deutsch

ESPHome-Firmware mit eingebauter Web-App für die **Sonoff S60TPF / S60TPG** (ESP32-C3, Schaltsteckdose mit Leistungsmessung).
Alles läuft auf der Dose, ohne Cloud und ohne Home Assistant. Mit Home Assistant geht es trotzdem (API, verschlüsselt).
Voraussetzung: Die Dose wird mit [firmware-liberator](https://github.com/adamsthws/firmware-liberator) von der Sonoff-Firmware auf ESPHome umgestellt.

> **Stand:** Image und Eigenbau laufen auf echten S60TPF-Dosen (Einrichtung, Home Assistant, Web-Passwort, Updates, Stromausfall, [firmware-liberator](https://github.com/adamsthws/firmware-liberator) hin und zurück).
> Fehler bitte als Issue melden.

<p align="center"><img src="docs/img/start-hell-dunkel.png" alt="Startseite der Web-App, links hell, rechts dunkel" width="720"></p>

## Was kann sie?

- **Web-App** (hell/dunkel, Deutsch/Englisch per Knopf in der Kopfzeile, Handy-tauglich): Watt-Knopf im LED-Kranz, Ein/Aus, Leistung, Spannung, Strom
- **10 Timer** (Ein/Aus/Wechseln, Wochentage, Uhrzeit oder Sonnenauf-/-untergang ±120 min, Zufall bis 60 min)
- **Anwesenheit simulieren** (bis zu 4 Zeitfenster, zufällige Ein-Blöcke und Pausen, Urlaubsmodus)
- **Kurzzeit-Timer** („aus in 30 min“, „jetzt ein, dann aus“)
- **Statistik und Kosten** (Leistung über den Tag, 30 Tage, Strompreis auf 0,1 ct), Tageslimit, Standby-Killer
- **Betriebsstunden** (Relais an / Gerät lief über einer einstellbaren Schwelle) und **10 Ablesemarken** mit Bemerkung: Verbrauch, Kosten und Laufzeit seit einem Zählerstand
- **Überlastschutz** mit einstellbarer Grenze (bis 3680 W) und Verzögerung, hat Vorrang vor Timern und Simulation
- **Name der Steckdose** (z. B. „Couchlicht“), **Verhalten nach Stromausfall** und **Tastensperre** einstellbar
- **Updates direkt in der App** mit Rückmeldung, ob die neue Firmware läuft
- Ereignisprotokoll und Live-Log in der App, weniger Datenverkehr zu Home Assistant (einstellbar)
- Funktioniert ohne Internet. Die Zeit kommt per SNTP, danach zählt die Dose selbst weiter.

## Installation mit dem fertigen Image

Du brauchst keine ESPHome-Installation und keine `secrets.yaml`. Im Image steht kein WLAN-Passwort und kein Schlüssel.

1. **Original-Dose auf ESPHome umstellen** mit [firmware-liberator](https://github.com/adamsthws/firmware-liberator) (Anleitung dort).
   Das Tool legt eine Sicherung unter `captures/devices/<MAC>/sonoff-backup/` an. Sie enthält dein WLAN-Passwort und die eWeLink-Schlüssel im Klartext: **nie veröffentlichen**.
2. Unter [Releases](../../releases) die Datei `s60-plug-vX.Y.Z.ota.bin` laden. Es gibt nur ein Image: Die Web-App ist zweisprachig, die Entitäten in Home Assistant heißen englisch.
3. Die Web-Oberfläche der umgestellten Dose öffnen (IP aus dem Router), dort über **Update** die `.ota.bin` hochladen.
4. Die Dose startet neu und übernimmt in der Regel das WLAN der Liberator-Zwischenfirmware. Sie ist dann sofort wieder im Netz, unter dem Namen `s60-plug-xxxxxx` (die letzten Zeichen der MAC-Adresse, z. B. in den DHCP-Leases des Routers). Fertig, weiter mit Schritt 6.
5. Klappt das nicht (kein WLAN übernommen, Dose außer Reichweite), öffnet sie nach etwa 30 Sekunden ein **offenes Ersatz-WLAN** `s60-plug-xxxxxx`. Handy damit verbinden, `http://192.168.4.1/` öffnen, in der Einrichtung **WLAN** wählen, Passwort eingeben und **Home Assistant** ja/nein wählen. Speichern: Die Dose testet das WLAN (bis zu 40 Sekunden). Bei falschem Passwort kommt gleich eine Meldung. Klappt es, startet sie neu. Handy zurück ins Heim-WLAN, dann führt der Link auf der Fertig-Seite zur Dose (`http://s60-plug-xxxxxx.local/`).
6. `http://s60-plug-xxxxxx.local/` oder die IP aus dem Router öffnen.

Wurde die Einrichtung übersprungen, steht Home Assistant auf „verwenden“ (HA hat nach jedem Start 30 Minuten zum Hinzufügen). Ändern unter Setup → Zugang und WLAN.

### Home Assistant

- Ist **Home Assistant** gewählt, hat HA nach jedem Start **30 Minuten** Zeit, die Dose zu finden (ESPHome-Integration) und hinzuzufügen. Dabei übergibt HA den API-Schlüssel. Danach läuft die Verbindung nur noch verschlüsselt. Nach der ersten Kopplung startet die Dose nach 10 Sekunden einmal selbst neu, damit HA sich sauber neu verbindet.
- „Ohne Home Assistant“: Die API nimmt keine Verbindung an. Die Dose läuft allein (Web-App, Timer, Simulation).
- Umschalten unter **Setup → Home Assistant**. Ausschalten löscht die Kopplung und startet die Dose neu.
- In HA erscheinen **26 Entitäten**: Relais, Messwerte, Betriebsstunden, Überlast, die Hauptschalter (Timer, Simulation, Standby-Killer, Tageslimit, Tastensperre), Verhalten nach Stromausfall, Überlastgrenze, Strompreis, Tageslimit-Wert, Neustart und Diagnose.
  Feineinstellungen, Timer-Rohdaten, Zurücksetzen-Knöpfe und riskante Funktionen (Werkseinstellungen, Web-Passwort zurücksetzen) gibt es nur in der Web-App. Im eigenen Build bekommt HA mit `ha_hide: "false"` alle Entitäten wie bis 1.6.0.

### Name der Steckdose

Unter **Setup → Name der Steckdose** gibst du der Dose einen eigenen Namen, z. B. „Couchlicht“. Er steht oben in der Kopfzeile und im Browser-Tab, darunter der Gerätename `s60-plug-xxxxxx`.
In Home Assistant benennst du das Gerät und die Entität `Relay` dort selbst um (Gerät → Stift-Symbol).

### Alexa (über Home Assistant)

Die Dose bringt keine eigene Alexa-Anbindung mit (wie die Hue-Nachahmung bei Tasmota). Der einfache Weg führt über Home Assistant:

- **Emulated Hue** (in HA eingebaut, lokal, kostenlos): HA gibt die Steckdose gegenüber Alexa als Hue-Lampe aus. In der `configuration.yaml` von Home Assistant:

  ```yaml
  emulated_hue:
    listen_port: 80                  # neuere Echos erwarten Port 80
    expose_by_default: false
    entities:
      switch.s60_plug_a73be0_relay:  # deine Relay-Entität aus HA
        name: "Couchlicht"
        hidden: false
  ```

  HA neu starten, dann in der Alexa-App „Geräte suchen“. Danach: „Alexa, Couchlicht an“. Echo und Home Assistant müssen im selben Netz (VLAN) sein.
- **Home Assistant Cloud** (Nabu Casa, kostenpflichtig): Alexa-Skill ohne Konfiguration, Namen kommen aus HA.

### Web-Passwort (freiwillig)

Ohne Passwort kann jeder im Heimnetz die Dose bedienen und Firmware hochladen. Die Web-App weist darauf hin.
Unter **Setup → Zugang und WLAN** lässt sich ein Passwort setzen. Es schützt Web-App, Firmware-Upload (`/update`) und die ESPHome-OTA.

Mit gesetztem Passwort fragt firmware-liberator beim Flashen danach (siehe [Zurück zur Original-Firmware oder zu Tasmota](#zurück-zur-original-firmware-oder-zu-tasmota)).

### Taste an der Dose

| Aktion | Wirkung |
|---|---|
| 1× kurz drücken | Relais umschalten (nach ca. 0,4 s; quittiert auch eine Überlast). Mit **Tastensperre** (Setup → Steckdose) schaltet die Taste nicht |
| 3× kurz drücken | Hotspot `s60-plug-xxxxxx` für 15 min öffnen, zum Ablesen ohne WLAN (nur fertiges Image; das Relais bleibt, wie es ist) |
| 3–5 s halten, loslassen | Web-Passwort entfernen |
| 6–9 s halten, loslassen | Einrichtung wie neu: WLAN löschen, Ersatz-WLAN öffnet |
| 10 s halten | Neustart im sicheren Modus |
| 5× schnell aus-/einstecken | Werkseinstellungen (löscht die Einstellungen, die Kalibrierung bleibt) |

### Ablesen ohne WLAN (z. B. Pumpe im Keller)

Die Dose zählt auch ohne WLAN weiter: Energie, Betriebsstunden und Marken. Ohne WLAN fehlt nur die Uhrzeit (Tageswerte, Timer).
Zum Ablesen 3× kurz auf die Taste drücken, mit dem Handy ins Ersatz-WLAN `s60-plug-xxxxxx` und `http://192.168.4.1/` öffnen.
Das Datum einer Marke kommt dabei vom Handy. Nach 15 Minuten schließt der Hotspot wieder (erneut 3× drücken verlängert).
Im eigenen Build öffnet das Ersatz-WLAN ohne erreichbares WLAN nach etwa 1 Minute von selbst (mit deinem `ap_password`).

### Zwei WLANs

Unter **Setup → Zugang und WLAN** stehen zwei Plätze, z. B. Haus-WLAN und Repeater im Garten. Jeder lässt sich bearbeiten, WLAN 2 auch leeren.
Sind beide erreichbar, nimmt die Dose das mit dem besseren Empfang. Fällt eins aus, wechselt sie zum anderen. „Einrichtung wie neu“ (Taste 6–9 s) und Werkseinstellungen löschen beide.
Im eigenen Build trägt man mehrere WLANs direkt in die YAML ein (`wifi: networks:`).

### Schlechter Empfang

Unter **Setup → Gerät** stehen Signal und Access Point (MAC-Adresse und Kanal), unter **Setup → Zugang und WLAN** die **Sendeleistung** (8,5–20 dB, wirkt sofort und bleibt gespeichert).
Meist ist 20 dB am besten, manche Dosen laufen mit weniger (z. B. 15 oder 8,5 dB) stabiler. Das WLAN-Energiesparen ist ab 1.7.0 aus.
Hängt die Dose an einem entfernten Access Point, hilft oft schon, sie neu zu starten. Unter etwa −80 dBm hilft meist nur ein näherer Access Point oder eine andere Steckdose.

### Kalibrierung

Die Messwerte werden mit der Werkskalibrierung von Sonoff korrigiert, die auf der Dose gespeichert ist. Unter **Setup → Gerät → Kalibrierung** steht, woher sie kommt:
`stock NVS` (Sonoff-Werte), `saved copy` (eigene Kopie), `manual` (von Hand eingetragen) oder `missing` (keine, die Werte sind dann einige Prozent ungenau).
Ab 1.7.0 legt die Firmware beim Start eine eigene Kopie an, und Werkseinstellungen lassen die Sonoff-Werte stehen.

Fehlen die Werte, lassen sie sich aus dem Backup von firmware-liberator holen. Am einfachsten unter **Setup → Gerät → Aus Backup-Datei lesen** die Datei `captures/devices/<MAC-Adresse>/sonoff-backup/flash.bin` wählen. Die App durchsucht sie im Browser und überträgt nur die Kalibrierzeile.
Oder im Terminal, im Ordner `captures/devices/<MAC-Adresse>` der Dose:

```bash
grep -r -a -o -h '"calib_coefficient0":"[^"]*"' . | sort -u
```

Die Zeile unter **Setup → Gerät → Kalibrierung eintragen** einfügen. Ein leeres Feld löscht die eigene Kopie.

### Nach Stromausfall

Unter **Setup → Steckdose** (und in Home Assistant als `Power-on state`): Letzter Zustand (sonst aus / sonst an), Immer aus, Immer an. Gilt auch nach Update und Neustart.
Während des Neustarts (ca. 1–2 s) ist das Relais aus. Für Geräte, die keine Unterbrechung vertragen (z. B. Serverschrank), vorher mit einer Lampe prüfen.

### Updates

Neue Version laden (Release-Seite, oder die App zeigt unter Setup → Update einen Link, wenn dein Browser Internet hat) und unter **Setup → Update** hochladen.
Nach dem Hochladen installiert die Dose die Firmware und startet neu. Die App wartet darauf und meldet dann „Update erfolgreich“ mit dem neuen Firmware-Stand (oder dass das Update nicht übernommen wurde). Einstellungen, Timer, Marken und Zähler bleiben erhalten. Das Relais schaltet dabei nicht.
Alternativ in der Web-Oberfläche unter `/update`.

**Entwicklungsstand:** Das Pre-Release [`dev-latest`](../../releases/tag/dev-latest) wird bei jeder Änderung auf `dev` neu gebaut (`s60-plug-dev-latest.ota.bin`). Zum Testen, nicht für den Alltag.
**Neue ESPHome-Versionen:** Ein monatlicher Prüflauf baut die Suite mit der neuesten ESPHome-Version und öffnet einen Pull Request. Ein neues Image gibt es erst nach dem Test auf der Dose, als eigene Version.

## Mit dem ESPHome Builder (eine YAML)

Für den Betrieb mit Home Assistant und eigenen Zugangsdaten brauchst du nur **eine kurze YAML**. Pakete, Web-App und alles andere holt ESPHome beim Bauen selbst von GitHub.

1. Im ESPHome Builder ein neues Gerät anlegen und den Inhalt von [examples/s60-plug-builder.yaml](examples/s60-plug-builder.yaml) einfügen.
2. In der `secrets.yaml` eintragen: `api_key`, `ota_password`, `wifi_ssid`, `wifi_password`, `ap_password`.
3. **Install** drücken. Das erste Aufspielen auf eine mit firmware-liberator umgestellte Dose geht über „Manual download“ und die Update-Seite der Dose.
4. Zum Aktualisieren genügt später wieder **Install**.

Mit `ref:` wählst du die Version: `main` (getestet), `dev` (Entwicklungsstand) oder ein Tag wie `v1.6.0`. `refresh: 1d` holt höchstens einmal am Tag neu, `refresh: 0s` bei jedem Install.
`packages/s60-remote.yaml` legt die Entitäten in Home Assistant mit englischen Namen an. Die Sprache der Web-App stellst du unabhängig davon mit dem Knopf in der Kopfzeile um.

## Zurück zur Original-Firmware oder zu Tasmota

Mit [firmware-liberator](https://github.com/adamsthws/firmware-liberator) kommst du jederzeit zurück zur Sonoff-Firmware, zu Tasmota oder einem anderen ESPHome.
Er lädt über die ESPHome-OTA hoch. Ist die Dose geschützt, fragt er in Stufe 4 nach:

```
 -- ESPHome's update password
     1. Type its update password
     2. Type its API encryption key
     3. Try again - I have removed it
```

| Firmware auf der Dose | Was du eingibst |
|---|---|
| Eigener Build | **1**, dein `ota_password` aus der `secrets.yaml` |
| Fertiges Image mit Web-Passwort | **1**, das **Web-Passwort** (die OTA nimmt dasselbe Passwort) |
| Fertiges Image ohne Web-Passwort | nichts, er sollte ohne Rückfrage durchlaufen |

Kommst du nicht weiter (Passwort vergessen, Image mit Home Assistant gekoppelt und er fragt trotzdem):
In der Web-App unter **Setup → Zugang und WLAN** das Web-Passwort entfernen und unter **Setup → Home Assistant** „Home Assistant nicht verwenden“ wählen. Die Dose startet neu und ist danach ungeschützt.
Ohne Zugang zur Web-App: Taste **3–5 s** halten entfernt das Web-Passwort. Dann im Liberator **3** wählen.

## Selbst bauen (ESPHome Builder, Home Assistant)

Für den eigenen Betrieb mit festem WLAN, API-Schlüssel und OTA-Passwort aus deiner `secrets.yaml`:

```
s60-plug.yaml            Geräte-YAML (Name, WLAN/API/OTA aus secrets.yaml)
plug-app.js              Web-App, wird in die Firmware eingebettet
packages/
  s60-hardware.yaml      Hardware: Relais, Messung (CSE7759B), Taste, Kalibrierung, Überlastschutz
  plug-lang-en.yaml      Namen der Entitäten in Home Assistant (englisch)
  plug-core.yaml         Web-App, Standort, Kanäle, Ereignisprotokoll, Geräte-Info (Pflicht)
  plug-channel.yaml      meldet ein Relais als Kanal an
  plug-timer.yaml        10 Timer (optional)
  plug-presence.yaml     Anwesenheitssimulation (optional)
  plug-energy.yaml       Statistik, Kosten, Kurzzeit-Timer, Standby-Killer, Tageslimit (optional)
  plug-image.yaml        nur für das fertige Image: Einrichtung, Web-Passwort, HA-Fenster
  s60-remote.yaml        Gesamtpaket für die Ein-YAML-Variante
components/plug_access/  Web-Passwort zur Laufzeit (nur Image)
firmware/                Gerätedatei des fertigen Images
```

Alles in den Ordner `/config/esphome/` legen. In `secrets.yaml` müssen stehen: `api_key`, `ota_password`, `wifi_ssid`, `wifi_password`, `ap_password`.
Das erste Aufspielen auf eine mit firmware-liberator umgestellte Dose:

```
esphome run s60-plug.yaml --device <ip-oder-name>.local
```

Der Kommentar „Sonoff-S60“ und die Namen `Relay`, `Voltage`, `Power`, `WiFi Signal` bleiben unverändert, damit firmware-liberator die Dose erkennt.
Die Entitätsnamen in Home Assistant sind immer englisch, die Sprache der Web-App hängt nicht daran.

### Zeitzone

Die Zeitzone ist `Europe/Berlin` (Substitution `timezone`). Sie bestimmt, wann Timer und Sonnenzeiten schalten. Im fertigen Image ist sie fest eingebaut.
Andere Zeitzone: eigener Build mit `timezone: America/New_York` (IANA-Name) unter `substitutions:` in `s60-plug.yaml`.

### Andere Hardware

Die Pakete laufen auch mit anderer Hardware mit Relais. Die Geräte-YAML braucht `time:` mit `id: sntp_time`, je Relais einen Schalter und eine Zeile `plug-channel.yaml` (bis zu 8 Kanäle),
optional `ui_*`-Substitutionen für Leistung, Spannung usw. und ein Global `plug_block_on`, solange nicht eingeschaltet werden darf. Beispiel mit 2 Relais:

```yaml
packages:
  lang:  !include packages/plug-lang-en.yaml
  core:  !include packages/plug-core.yaml
  ch1: !include
    file: packages/plug-channel.yaml
    vars: { ch: 1, switch_id: relay1, switch_name: "Relay 1", ch_name: "Lampe" }
  ch2: !include
    file: packages/plug-channel.yaml
    vars: { ch: 2, switch_id: relay2, switch_name: "Relay 2", ch_name: "Lüfter" }
  timer: !include packages/plug-timer.yaml
```

### Neues Hardware-Profil (andere Steckdose mit ESP32-C3)

Alles Gerätespezifische steht in einem Hardware-Paket (`packages/s60-hardware.yaml`). Ein neues Profil, z. B. für Athom V3 oder Shelly Plug S Gen3, braucht:

1. `packages/<profil>-hardware.yaml` mit Relais (`id: relay`), Messung (`id: power`, Live-Sensoren `Power Live`/`Voltage Live`/`Current Live`), Taste, Überlastschutz und den Substitutionen `hw_profile`, `hw_name`, `button_pin`, `button_inverted`, dazu die Globals `plug_block_on` und `plug_ap_req`.
2. Eine **Platinenprüfung** beim Start (wie bei der S60): Passt die Platine nicht, schaltet die Firmware keinen Pin.
3. `firmware/<profil>-plug-image.yaml` (wie `s60-plug-image.yaml`, mit dem neuen Hardware-Paket) und `packages/<profil>-remote.yaml` für den Builder.
4. Eine Zeile `profile:` im Workflow. Das Release bekommt dann `<profil>-plug-vX.Y.Z.ota.bin`, und die App bietet beim Update die passende Datei an.

Neue Profile kommen dazu, sobald jemand sie auf echter Hardware testet. Wer eine passende Dose hat, bitte als Issue melden.

## So arbeiten die Funktionen

- **Timer** laufen komplett auf der Dose, ohne HA und ohne Internet (Uhrzeit per SNTP nötig). Ein Zeitpunkt, der bei einem Neustart schon vorbei ist, wird nicht nachgeholt. Sonnenzeiten brauchen den Standort (Setup → Standort).
- **Simulation:** jede Dose einzeln, keine Gruppen. Ohne gültige Uhrzeit tut sie nichts, die App blendet den Tab aus. Nach einem Stromausfall braucht die Dose wieder einen Zeitabgleich (kein Akku für die Uhr).
- **Überlastschutz** hat Vorrang: Eine ausgelöste Dose wird von Timern, Simulation und Kurzzeit-Timer nicht eingeschaltet. Einschalten von Hand quittiert die Überlast.
- **Statistik:** Zähler stündlich, Tageswerte täglich, Einstellungen nur bei Änderung (zusammen etwa 30–40 Schreibvorgänge am Tag im Flash).
- **Ortssuche:** Der Browser fragt OpenStreetMap, die Dose braucht kein Internet. „Standort vom Gerät“ geht nur über HTTPS und wird unter `http://` meist blockiert. Koordinaten lassen sich auch von Hand eintragen.
- Alle Zahlenwerte: tippen oder −/+ (gedrückt halten = schneller). Dezimalpunkt, keine Tausendertrennung.

Ausführlicher Verlauf: [CHANGELOG.md](CHANGELOG.md).

## Sicherheit

- Im Image und im Repo steht **kein** WLAN-Passwort, Schlüssel oder OTA-Passwort. `secrets.yaml` und die Sicherungen von firmware-liberator stehen in der `.gitignore`.
- Das Ersatz-WLAN der Einrichtung ist **offen** (kein Passwort). Es ist nur für die Ersteinrichtung und den Notfall gedacht und geht nach der ersten WLAN-Verbindung nur noch per Taste an (3× kurz oder 6–9 s).
- Die Dose nur in vertrauten Netzen betreiben (IoT-VLAN). Die Web-App läuft über http, nicht https.

## Lizenz

MIT, siehe [LICENSE](LICENSE). Die fertigen Images enthalten die ESPHome-Laufzeit (ESPHome-Lizenz: MIT und GPL-3.0). Symbole: [Tabler Icons](https://tabler.io/icons) (MIT).
