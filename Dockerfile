# L'Atelier des époques sur le serveur CEEP3 : le dossier jeu/ servi tel quel (aucune construction).
FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY jeu/ /srv/
EXPOSE 8080
