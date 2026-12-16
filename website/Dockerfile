# docker developpement
ARG MIN_UID=1000
ARG MAX_UID=1500
FROM node:22 AS dev
ARG MIN_UID
ARG MAX_UID
SHELL ["/bin/bash", "-c"]
RUN mkdir /etc/skel/.config /etc/skel/.npm && userdel -rf node
RUN for (( uid=${MIN_UID}; uid<=${MAX_UID}; uid++ )); do useradd --uid $uid --user-group --create-home --shell /bin/bash user${uid}; done
VOLUME ["/app"]
WORKDIR /app

# building stage
ARG MIN_UID=1000
ARG MAX_UID=1500
FROM node:22 AS build
ARG MIN_UID
ARG MAX_UID
SHELL ["/bin/bash", "-c"]
RUN mkdir /etc/skel/.config /etc/skel/.npm && userdel -rf node
RUN for (( uid=${MIN_UID}; uid<=${MAX_UID}; uid++ )); do useradd --uid $uid --user-group --create-home --shell /bin/bash user${uid}; done
VOLUME ["/app"]
WORKDIR /app
COPY ./app/package*.json ./
RUN npm install
COPY ./app .
RUN npx nuxi build

# mise en production
FROM node:22-slim AS prod
WORKDIR /app
# Copier uniquement le dossier de build généré
COPY --from=build /app/.output ./.output
# - /app/.data/views : vues du blog (serveur Nitro), à monter en volume persistant
# - .output/server/.data : base SQLite de Nuxt Content, recréée à chaque démarrage
RUN mkdir -p /app/.data/views /app/.output/server/.data \
    && chown -R node:node /app/.data /app/.output/server/.data
ENV NUXT_VIEWS_DIR=/app/.data/views
VOLUME ["/app/.data"]
USER node
# Exposer le port pour Nuxt
EXPOSE 3000
# Lancer l'application
CMD ["node", ".output/server/index.mjs"]
