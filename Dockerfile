FROM nginx:alpine
COPY webapp /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=15s --timeout=5s --start-period=15s --retries=3 \
  CMD wget -qO- http://localhost/ | grep -q "School Record Dashboard" || exit 1
