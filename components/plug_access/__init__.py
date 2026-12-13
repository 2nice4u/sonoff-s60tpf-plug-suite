"""Web-Zugangsschutz zur Laufzeit (optional): Benutzer und Passwort werden in der Web-App gesetzt
und im Flash gespeichert. Ohne gesetzten Zugang ist die Web-App offen.

Voraussetzung in der YAML (steht im Image-Paket):
  web_server:
    auth: { type: digest, username: admin, password: plug-runtime-access }   # Passwort = Markierung, gilt nie
"""
import esphome.codegen as cg
import esphome.config_validation as cv
from esphome.const import CONF_ID

DEPENDENCIES = ["web_server"]
CODEOWNERS = ["@2nice4u"]

plug_access_ns = cg.esphome_ns.namespace("plug_access")
PlugAccess = plug_access_ns.class_("PlugAccess", cg.Component)

CONFIG_SCHEMA = cv.Schema({cv.GenerateID(): cv.declare_id(PlugAccess)}).extend(cv.COMPONENT_SCHEMA)


async def to_code(config):
    var = cg.new_Pvariable(config[CONF_ID])
    await cg.register_component(var, config)
    # Die Funktionen plug_access::set()/reset()/password() werden in Lambdas der YAML benutzt
    cg.add_global(cg.RawStatement('#include "esphome/components/plug_access/plug_access.h"'))
