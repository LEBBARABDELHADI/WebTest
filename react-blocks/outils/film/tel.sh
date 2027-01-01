g(){ [ -s "$2" ] || curl -s -L -C - --retry 3 -m 1500 -o "$2.part" "https://archive.org/download/$1" && mv -f "$2.part" "$2" 2>/dev/null; echo "$2 $(stat -c %s "$2" 2>/dev/null)"; }
g "gov.archives.arc.39013/gov.archives.arc.39013.mpeg" dday.mpeg
g "1944-06-26_The_Battle_of_France/1944-06-26_The_Battle_of_France.mpeg" bataille-france.mpeg
g "lumiere-films-1895-1897/Lumiere%20Films%201895-1897.mp4" lumiere.mp4
g "joan-of-arc-1900-jeanne-d-arc-directed-by-georges-melies-1/Joan%20of%20Arc%20%281900%29%20%27Jeanne%20d%27Arc%27%20Directed%20by%20Georges%20M%C3%A9li%C3%A8s.mp4" melies.mp4
