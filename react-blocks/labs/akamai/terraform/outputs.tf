# The same envelope as GET /papi/v1/properties/{id}/versions/{v}/rules, plus the hostnames: what the mini edge reads.
output "property" {
  value = {
    propertyName    = var.hostname
    propertyVersion = 4
    hostnames       = [var.hostname]
    ruleFormat      = data.akamai_property_rules_builder.default.rule_format
    rules           = jsondecode(data.akamai_property_rules_builder.default.json).rules
  }
}
