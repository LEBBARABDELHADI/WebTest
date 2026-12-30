# Load it in your terminal:  . ./lab.sh
# paris /path     asks the production edge near Paris     (options of curl can follow: paris / -H "Cookie: user=ana")
# tokyo /path     asks the production edge near Tokyo
# staging /path   asks the staging network
# origin_hits     what the origin really received         origin_reset   sets the counters back to zero
DEBUG='Pragma: akamai-x-cache-on, akamai-x-cache-remote-on, akamai-x-check-cacheable, akamai-x-get-cache-key, akamai-x-get-cache-tags, akamai-x-ew-debug'
_ask() {
  port=$1; page=$2; shift 2
  curl -s -o /dev/null -D - --resolve "www.shop.lab:$port:127.0.0.1" -H "$DEBUG" "$@" "http://www.shop.lab:$port$page" | tr -d '\r' |
    grep -iE '^(HTTP|x-cache|x-check|cache-control|location|edge-cache-tag|content-encoding|content-length|vary|x-akamai|x-country|x-content|set-cookie)'
}
paris()   { _ask 8080 "$@"; }
tokyo()   { _ask 8081 "$@"; }
staging() { _ask 8090 "$@"; }
origin_hits()  { curl -s localhost:3000/__lab; }
origin_reset() { curl -s 'localhost:3000/__lab?reset=1' > /dev/null; }
