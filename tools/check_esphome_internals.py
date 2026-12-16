#!/usr/bin/env python3
"""Prüft, ob die installierte ESPHome-Version noch die Interna hat, auf die sich die Plug Suite verlässt.

Die Suite greift an wenigen Stellen in ESPHome hinein (Hotspot auf Abruf, WLAN-Liste, WLAN-Speicherplatz,
Werkseinstellungen). Baut ein Image mit einer neuen ESPHome-Version fehlerfrei, kann es trotzdem falsch
laufen, z. B. wenn sich der Speicherplatz des WLANs ändert und die Dose nach dem Update ihr WLAN vergisst.
Dieses Skript findet solche Änderungen vor dem Bauen. Aufruf ohne Argumente; Rückgabe 1 bei Abweichungen.
"""
import pathlib
import sys

import esphome
from esphome.const import __version__ as ESPHOME_VERSION

ROOT = pathlib.Path(esphome.__file__).parent / "components"

# (Datei, gesuchter Text, wofür die Suite das braucht)
CHECKS = [
    ("wifi/wifi_component.cpp", "App.get_config_version_hash() : 88491487UL",
     "WLAN-Speicherplatz 88491487 (plug-image.yaml: Einrichtung wie neu, Ersteinrichtung; plug_access: WLAN-Liste)"),
    ("wifi/wifi_component.h", "struct SavedWifiSettings {", "Aufbau des gespeicherten WLANs (plug_access)"),
    ("wifi/wifi_component.h", "char ssid[33];", "SavedWifiSettings: Name 33 Byte"),
    ("wifi/wifi_component.h", "char password[65];", "SavedWifiSettings: Passwort 65 Byte"),
    ("wifi/wifi_component.h", "int8_t selected_sta_index_", "gewähltes WLAN (plug_access: WLAN-Liste)"),
    ("wifi/wifi_component.h", "FixedVector<WiFiAP> sta_;", "WLAN-Liste (init_sta/add_sta)"),
    ("wifi/wifi_component.h", "void init_sta(size_t count);", "WLAN-Liste anlegen"),
    ("wifi/wifi_component.h", "void add_sta(const WiFiAP &ap);", "WLAN anhängen"),
    ("wifi/wifi_component.h", "void clear_sta();", "WLAN-Liste leeren"),
    ("wifi/wifi_component.h", "void setup_ap_config_();", "Hotspot auf Abruf (plug_access::ap_on)"),
    ("wifi/wifi_component.h", "void start_ap_portal_();", "Hotspot auf Abruf (plug_access::ap_on)"),
    ("wifi/wifi_component.h", "void disable_ap_();", "Hotspot schließen (plug_access::ap_off)"),
    ("wifi/wifi_component.cpp", "this->disable_ap_();", "ESPHome schließt den Hotspot beim Verbinden (Ersteinrichtung öffnet ihn wieder)"),
    ("esp32/preferences.cpp", 'nvs_open("esphome"', "NVS-Bereich der Einstellungen (Werkseinstellungen löschen nur diesen)"),
]


def main() -> int:
    print(f"ESPHome {ESPHOME_VERSION} unter {ROOT}")
    bad = 0
    for rel, needle, why in CHECKS:
        f = ROOT / rel
        ok = f.is_file() and needle in f.read_text(errors="replace")
        print(f"{'OK  ' if ok else 'FEHLT'} {rel}: {needle}")
        if not ok:
            print(f"      -> gebraucht für: {why}")
            bad += 1
    print("Alles wie erwartet." if not bad else f"{bad} Abweichung(en): vor einem Release prüfen und anpassen.")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
