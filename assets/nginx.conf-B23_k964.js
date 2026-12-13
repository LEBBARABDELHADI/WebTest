var e=`# {{ ansible_managed }} — modifie roles/lb/templates/nginx.conf.j2, pas ce fichier
user www-data;
worker_processes auto;
pid /run/nginx.pid;

events {
    worker_connections 512;
}

http {
    access_log /var/log/nginx/access.log;
    error_log /var/log/nginx/error.log;

    # Les serveurs web de l'inventaire (groupe web), à tour de rôle.
    upstream boutique {
{% for serveur in groups['web'] %}
        server {{ serveur }}:80 max_fails=1 fail_timeout=5s;
{% endfor %}
    }

    server {
        listen 80 default_server;
        server_name _;

        location / {
            proxy_pass http://boutique;
            proxy_next_upstream error timeout http_502 http_503;   # un serveur indisponible ? le suivant répond
            add_header X-Repartiteur {{ inventory_hostname }} always;
        }

        location = /sante {
            default_type text/plain;
            return 200 "ok {{ inventory_hostname }}\\n";
        }
    }
}
`;export{e as default};