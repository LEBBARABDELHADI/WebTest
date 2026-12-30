terraform {
  required_version = ">= 1.9"
  required_providers {
    akamai = {
      source  = "akamai/akamai"
      version = "12.1.0"
    }
  }
}

provider "akamai" {
  edgerc         = var.edgerc # building rules needs no API call: the example file is enough
  config_section = "default"
}
