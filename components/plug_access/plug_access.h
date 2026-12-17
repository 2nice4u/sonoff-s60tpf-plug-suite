#pragma once
// Web-Zugangsschutz zur Laufzeit (optional).
//
// Steht in der YAML unter web_server: auth: das Passwort PLUG_ACCESS_RUNTIME_MARKER, kommen Benutzer und
// Passwort aus dem Flash und werden in der Web-App gesetzt. Ohne gesetzten Zugang ist die Web-App offen
// (und damit auch /update für firmware-liberator). Steht in der YAML ein eigenes Passwort, gilt die YAML.
// Die Technik (Zugriff auf die Zugangsdaten des Webservers) stammt aus dem Eqiva-Smart-Lock-Projekt.

#include "esphome/core/component.h"
#include <string>

namespace esphome {
namespace plug_access {

static const char *const PLUG_ACCESS_RUNTIME_MARKER = "plug-runtime-access";

class PlugAccess : public Component {
 public:
  void setup() override;
  float get_setup_priority() const override { return setup_priority::AFTER_WIFI; }
};

bool yaml_mode();          // Zugang steht fest in der YAML
bool active();             // Zugangsschutz aktiv (YAML oder in der Web-App gesetzt)
// Neuen Zugang setzen, Format "benutzer\npasswort". Gibt "" zurück oder eine Fehlermeldung.
std::string set(const std::string &value);
bool reset();              // gesetzten Zugang löschen (nicht im YAML-Modus); true = gelöscht
std::string status();      // "yaml", "on:<benutzer>" oder "off"
std::string password();    // gesetztes Passwort ("" = keins), z. B. für die ESPHome-OTA

// Hotspot auf Abruf (Taste 3×): Ersatz-WLAN zusätzlich zum WLAN öffnen bzw. schließen.
// Das gespeicherte WLAN bleibt, die Dose verbindet sich weiter, sobald es erreichbar ist.
bool ap_on();              // true = Hotspot läuft
void ap_off();

// WLAN-Liste: gespeichertes WLAN (1) plus zweites WLAN; ESPHome nimmt das mit dem besseren Empfang.
std::string wifi1_ssid();  // Name des gespeicherten WLANs ("" = keins)
void wifi1_changed();      // gespeichertes WLAN hat sich geändert (Zwischenspeicher verwerfen)
void wifi_list(const std::string &ssid2, const std::string &pass2);   // Liste an ESPHome geben
void wifi1_snapshot();     // WLAN 1 vor einem Wechsel sichern
void wifi1_restore();      // nach einem misslungenen Wechsel WLAN 1 wieder in den Speicher schreiben

}  // namespace plug_access
}  // namespace esphome
