variable "edgerc" {
  type    = string
  default = "./edgerc.example"
}
variable "hostname" {
  type    = string
  default = "www.shop.lab"
}
variable "origin" {
  type    = string
  default = "origin-www.shop.lab"
}
variable "cp_code" {
  type    = number
  default = 123456
}
variable "static_ttl" {
  type    = string
  default = "7d"
  validation {
    condition     = can(regex("^[0-9]+[smhd]$", var.static_ttl))
    error_message = "Use a number and a unit: 30s, 10m, 6h or 7d."
  }
}
