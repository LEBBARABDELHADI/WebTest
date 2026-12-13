var e=`# {{ ansible_managed }} — modifie roles/web/templates/nginx.conf.j2, pas ce fichier
user www-data;
worker_processes auto;
pid /run/nginx.pid;

events {
    worker_connections 512;
}

http {
    include /etc/nginx/mime.types;
    default_type application/octet-stream;
    access_log /var/log/nginx/access.log;
    error_log /var/log/nginx/error.log;

    server {
        listen 80 default_server;
        server_name _;
        root {{ web_racine }};
        index index.html;
        add_header X-Servi-Par {{ inventory_hostname }} always;

        location = /sante {
            default_type text/plain;
            return 200 "ok {{ inventory_hostname }}\\n";
        }
    }
}
`;export{e as default};