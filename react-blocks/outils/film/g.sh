g(){ [ -s "$2" ] || curl -s -L -C - --retry 3 -m 1500 -o "$2.part" "https://archive.org/download/$1" && mv -f "$2.part" "$2" 2>/dev/null; echo "$2 $(stat -c %s "$2" 2>/dev/null)"; }
