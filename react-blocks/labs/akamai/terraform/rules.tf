# The rule tree of the shop, one data source per rule. The provider turns it into PAPI JSON.
data "akamai_property_rules_builder" "default" {
  rules_v2026_09_30 {
    name     = "default"
    comments = "Applies to every request, unless a rule below overrides it."
    behavior {
      origin {
        origin_type           = "CUSTOMER"
        hostname              = var.origin
        forward_host_header   = "REQUEST_HOST_HEADER"
        cache_key_hostname    = "REQUEST_HOST_HEADER"
        http_port             = 3000
        enable_true_client_ip = true
      }
    }
    behavior {
      cp_code {
        value {
          id = var.cp_code
        }
      }
    }
    behavior {
      caching {
        behavior = "NO_STORE" # safe by default: nothing is cached unless a rule says so
      }
    }
    children = [
      data.akamai_property_rules_builder.offload.json,
      data.akamai_property_rules_builder.performance.json,
      data.akamai_property_rules_builder.security_headers.json,
      data.akamai_property_rules_builder.redirects.json,
    ]
  }
}

# ---------- Offload: what may be cached, and for how long ----------
data "akamai_property_rules_builder" "offload" {
  rules_v2026_09_30 {
    name = "Offload"
    behavior {
      tiered_distribution {
        enabled = true
      }
    }
    behavior {
      cache_error {
        enabled        = true
        ttl            = "10s"
        preserve_stale = true
      }
    }
    children = [
      data.akamai_property_rules_builder.html.json,
      data.akamai_property_rules_builder.static.json,
      data.akamai_property_rules_builder.uncacheable.json,
    ]
  }
}

data "akamai_property_rules_builder" "html" {
  rules_v2026_09_30 {
    name                  = "HTML pages"
    criteria_must_satisfy = "any"
    criterion {
      path {
        match_operator       = "MATCHES_ONE_OF"
        match_case_sensitive = false
        values               = ["/", "/product/*", "/search", "/legacy"]
      }
    }
    behavior {
      caching {
        behavior        = "CACHE_CONTROL" # let the origin decide with max-age
        honor_no_store  = true
        honor_private   = true
        must_revalidate = false
        default_ttl     = "1m"
      }
    }
    behavior {
      cache_key_query_params {
        behavior    = "INCLUDE"
        exact_match = true
        parameters  = ["q", "page"] # utm_source and friends no longer create copies
      }
    }
  }
}

data "akamai_property_rules_builder" "static" {
  rules_v2026_09_30 {
    name = "Static files"
    criterion {
      file_extension {
        match_operator       = "IS_ONE_OF"
        match_case_sensitive = false
        values               = ["css", "js", "svg", "png", "jpg", "webp", "woff2"]
      }
    }
    behavior {
      caching {
        behavior        = "MAX_AGE"
        ttl             = var.static_ttl
        must_revalidate = false
      }
    }
    behavior {
      prefresh_cache {
        enabled     = true
        prefreshval = 90
      }
    }
    behavior {
      cache_key_query_params {
        behavior = "IGNORE_ALL"
      }
    }
  }
}

data "akamai_property_rules_builder" "uncacheable" {
  rules_v2026_09_30 {
    name                  = "Never cached"
    criteria_must_satisfy = "any"
    criterion {
      path {
        match_operator       = "MATCHES_ONE_OF"
        match_case_sensitive = false
        values               = ["/account*", "/api/*"]
      }
    }
    criterion {
      request_method {
        match_operator = "IS_NOT"
        value          = "GET"
      }
    }
    behavior {
      caching {
        behavior = "NO_STORE"
      }
    }
    behavior {
      downstream_cache {
        behavior = "BUST"
      }
    }
  }
}

# ---------- Performance ----------
data "akamai_property_rules_builder" "performance" {
  rules_v2026_09_30 {
    name = "Compress text"
    criterion {
      file_extension {
        match_operator       = "IS_ONE_OF"
        match_case_sensitive = false
        values               = ["css", "js", "svg", "html", "EMPTY_STRING"]
      }
    }
    behavior {
      gzip_response {
        behavior = "ALWAYS"
      }
    }
  }
}

# ---------- Response headers ----------
data "akamai_property_rules_builder" "security_headers" {
  rules_v2026_09_30 {
    name = "Security headers"
    behavior {
      modify_outgoing_response_header {
        action                      = "MODIFY"
        standard_modify_header_name = "OTHER"
        custom_header_name          = "X-Content-Type-Options"
        new_header_value            = "nosniff"
      }
    }
    behavior {
      modify_outgoing_response_header {
        action                      = "DELETE"
        standard_delete_header_name = "OTHER"
        custom_header_name          = "X-Powered-By"
      }
    }
  }
}

# ---------- Redirects ----------
data "akamai_property_rules_builder" "redirects" {
  rules_v2026_09_30 {
    name = "Old addresses"
    criterion {
      path {
        match_operator       = "MATCHES_ONE_OF"
        match_case_sensitive = false
        values               = ["/shop", "/shop/*"]
      }
    }
    behavior {
      redirect {
        mobile_default_choice  = "DEFAULT"
        destination_protocol   = "SAME_AS_REQUEST"
        destination_hostname   = "SAME_AS_REQUEST"
        destination_path       = "OTHER"
        destination_path_other = "/"
        query_string           = "IGNORE"
        response_code          = 301
      }
    }
  }
}
