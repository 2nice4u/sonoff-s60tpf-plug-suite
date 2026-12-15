#include "plug_access.h"
#include "esphome/core/defines.h"
#include "esphome/core/log.h"
#include "esphome/core/preferences.h"
#include <cstring>

#ifdef USE_WEBSERVER_AUTH
#include "esphome/components/web_server_base/web_server_base.h"
#endif
#ifdef USE_WIFI_AP
#include "esphome/components/wifi/wifi_component.h"
#endif

namespace esphome {
namespace plug_access {

static const char *const TAG = "plug_access";
static const uint32_t WEB_ACCESS_KEY = 0x5C60A001;   // Benutzer + Passwort (Version 1)

struct Stored {
  uint8_t ver;
  char user[33];
  char pass[65];
} __attribute__((packed));

static ESPPreferenceObject pref_;
static Stored cur_{};
static bool yaml_ = false;
static bool ready_ = false;
static char empty_[1] = "";

#ifdef USE_WEBSERVER_AUTH
// WebServerBase hält die Zugangsdaten nur als Zeiger (credentials_ ist protected, die Klasse final).
// Lesender Zugriff über die explizite Template-Instanziierung (dort gilt die Zugriffsprüfung nicht).
using CredPtr = web_server_base::internal::Credentials web_server_base::WebServerBase::*;
struct CredTag {
  friend CredPtr cred_member(CredTag);
};
template<CredPtr M> struct CredRob {
  friend CredPtr cred_member(CredTag) { return M; }
};
template struct CredRob<&web_server_base::WebServerBase::credentials_>;

static web_server_base::internal::Credentials *creds_() {
  if (web_server_base::global_web_server_base == nullptr) return nullptr;
  return &(web_server_base::global_web_server_base->*cred_member(CredTag{}));
}
#endif

// Zugangsdaten an den Webserver geben (Zeiger auf die statischen Puffer, wirken sofort)
static void apply_() {
#if defined(USE_WEBSERVER_AUTH) && (defined(USE_ESP32) || defined(USE_WEBSERVER_AUTH_DIGEST))
  if (yaml_) return;
  auto *c = creds_();
  if (c == nullptr) return;
  if (cur_.user[0] != 0 && cur_.pass[0] != 0) {
    c->username = cur_.user;
    c->password = cur_.pass;
  } else {
    c->username = empty_;   // leerer Benutzer = keine Anmeldung nötig (Einrichtungsseite)
    c->password = empty_;
  }
#endif
}

static void access_setup_() {
  if (ready_) return;
  ready_ = true;
#if defined(USE_WEBSERVER_AUTH) && (defined(USE_ESP32) || defined(USE_WEBSERVER_AUTH_DIGEST))
  auto *c = creds_();
  yaml_ = c != nullptr && c->password != nullptr && strcmp(c->password, PLUG_ACCESS_RUNTIME_MARKER) != 0;
#else
  yaml_ = false;
#endif
  pref_ = global_preferences->make_preference<Stored>(WEB_ACCESS_KEY);
  Stored s{};
  if (pref_.load(&s) && s.ver == 1) {
    s.user[sizeof(s.user) - 1] = 0;
    s.pass[sizeof(s.pass) - 1] = 0;
    cur_ = s;
  }
  apply_();
  if (yaml_) ESP_LOGI(TAG, "Web-Zugang aus der YAML (Laufzeit-Einstellung aus)");
  else if (active()) ESP_LOGI(TAG, "Web-Zugang aktiv (Benutzer %s)", cur_.user);
  else ESP_LOGI(TAG, "Kein Web-Zugang eingerichtet – Web-App und /update sind offen (Passwort optional unter Einstellungen)");
}

void PlugAccess::setup() { access_setup_(); }

bool yaml_mode() { return yaml_; }

std::string password() { return (!yaml_ && cur_.user[0] != 0 && cur_.pass[0] != 0) ? std::string(cur_.pass) : std::string(); }

bool active() {
#ifdef USE_WEBSERVER_AUTH
  return yaml_ || (cur_.user[0] != 0 && cur_.pass[0] != 0);
#else
  return false;
#endif
}

static bool user_ok_(const std::string &u) {
  if (u.empty() || u.size() > 32) return false;
  for (char ch : u)
    if (!((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') || (ch >= '0' && ch <= '9') || ch == '.' || ch == '_' ||
          ch == '-'))
      return false;
  return true;
}

static bool pass_ok_(const std::string &p) {
  if (p.size() < 8 || p.size() > 64) return false;
  for (char ch : p)
    if (ch < 0x20 || ch > 0x7E || ch == '"' || ch == '\\') return false;
  return true;
}

std::string set(const std::string &value) {
#ifndef USE_WEBSERVER_AUTH
  return "Firmware without access protection (web_server: auth missing)";
#else
  if (yaml_) return "yaml";
  const size_t nl = value.find('\n');
  if (nl == std::string::npos) return "format";
  const std::string u = value.substr(0, nl), p = value.substr(nl + 1);
  if (!user_ok_(u)) return "user";
  if (!pass_ok_(p)) return "pass";
  Stored s{};
  s.ver = 1;
  strncpy(s.user, u.c_str(), sizeof(s.user) - 1);
  strncpy(s.pass, p.c_str(), sizeof(s.pass) - 1);
  cur_ = s;
  pref_.save(&cur_);
  global_preferences->sync();
  apply_();
  ESP_LOGI(TAG, "Web-Zugang gesetzt (Benutzer %s)", cur_.user);
  return "";
#endif
}

bool reset() {
  if (yaml_) {
    ESP_LOGW(TAG, "Web-Zugang steht in der YAML – Zurücksetzen nicht möglich");
    return false;
  }
  memset(&cur_, 0, sizeof(cur_));
  cur_.ver = 1;
  pref_.save(&cur_);
  global_preferences->sync();
  apply_();
  ESP_LOGW(TAG, "Web-Zugang zurückgesetzt – Web-App und /update sind wieder offen");
  return true;
}

std::string status() {
#ifndef USE_WEBSERVER_AUTH
  return "off";
#else
  if (yaml_) return "yaml";
  if (active()) return std::string("on:") + cur_.user;
  return "off";
#endif
}

// ---------- Hotspot auf Abruf ----------
#ifdef USE_WIFI_AP
// setup_ap_config_(), start_ap_portal_() und disable_ap_() sind protected; Zugriff wie oben über die
// explizite Template-Instanziierung.
using WifiFn = void (wifi::WiFiComponent::*)();
struct ApSetupTag { friend WifiFn ap_setup_fn(ApSetupTag); };
struct ApPortalTag { friend WifiFn ap_portal_fn(ApPortalTag); };
struct ApOffTag { friend WifiFn ap_off_fn(ApOffTag); };
template<WifiFn M> struct ApSetupRob { friend WifiFn ap_setup_fn(ApSetupTag) { return M; } };
template<WifiFn M> struct ApPortalRob { friend WifiFn ap_portal_fn(ApPortalTag) { return M; } };
template<WifiFn M> struct ApOffRob { friend WifiFn ap_off_fn(ApOffTag) { return M; } };
template struct ApSetupRob<&wifi::WiFiComponent::setup_ap_config_>;
template struct ApPortalRob<&wifi::WiFiComponent::start_ap_portal_>;
template struct ApOffRob<&wifi::WiFiComponent::disable_ap_>;
#endif

bool ap_on() {
#ifdef USE_WIFI_AP
  auto *w = wifi::global_wifi_component;
  if (w == nullptr || !w->has_ap()) return false;
  (w->*ap_setup_fn(ApSetupTag{}))();
  (w->*ap_portal_fn(ApPortalTag{}))();
  ESP_LOGI(TAG, "Hotspot auf Abruf geöffnet");
  return true;
#else
  return false;
#endif
}

void ap_off() {
#ifdef USE_WIFI_AP
  auto *w = wifi::global_wifi_component;
  if (w == nullptr) return;
  (w->*ap_off_fn(ApOffTag{}))();
  ESP_LOGI(TAG, "Hotspot auf Abruf geschlossen");
#endif
}

}  // namespace plug_access
}  // namespace esphome
