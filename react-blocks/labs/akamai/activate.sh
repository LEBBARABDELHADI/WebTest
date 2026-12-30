#!/bin/sh
# Usage: ./activate.sh <version> <staging|production>
# In real life: Property Manager > Activate, or POST /papi/v1/properties/{propertyId}/activations
set -eu
version=${1:?version}; network=${2:?staging or production}
case "$network" in staging|production) ;; *) echo "Unknown network: $network"; exit 1 ;; esac
file="property/v$version.json"
[ -f "$file" ] || { echo "Version $version does not exist ($file)"; exit 1; }
before=$(sed -n 's/.*"propertyVersion": *\([0-9]*\).*/\1/p' "config/$network.json" 2>/dev/null || true)
cp "$file" "config/$network.json.new" && mv "config/$network.json.new" "config/$network.json"
before=${before:+v$before}; before=${before:-nothing}
echo "$(date -u +%Y-%m-%dT%H:%M:%SZ) $network $before -> v$version" >> config/activations.log
echo "v$version is ACTIVE on $network (before: $before)"
