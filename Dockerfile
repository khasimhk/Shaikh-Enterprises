# Static site. SITE_URL fills in the sitemap, robots and share-image addresses at build time.
FROM debian:bookworm-slim AS site
ARG SITE_URL=https://shaikhenterprises.swayama.com
WORKDIR /site
COPY . .
RUN ./set-site-url.sh "$SITE_URL" && ! grep -rn "SITE_URL/" --include='*.xml' --include='*.txt' . \
 && rm -rf signboard Dockerfile nginx.conf set-site-url.sh .site-url .htaccess .gitignore .dockerignore README.md

FROM nginxinc/nginx-unprivileged:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=site /site /usr/share/nginx/html
