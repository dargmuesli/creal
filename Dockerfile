# syntax=docker/dockerfile:1@sha256:572cebbc2b15e6f84c077742952674889cb63cd5e9b80abdffcbe587b6f19183

# the image whose skew protection storage seeds this build
ARG SKEW_PROTECTION_SOURCE_IMAGE=ghcr.io/dargmuesli/creal:latest

# <DEPENDENCIES>
FROM ghcr.io/dargmuesli/creal-strapi:5.0.16@sha256:83d01faeb5a183067d8f0bb73c6c7e7eed49d482fa7037b62785d86f5e89a012
# </DEPENDENCIES>

FROM ${SKEW_PROTECTION_SOURCE_IMAGE} AS skew-protection-source

#############
# Create base image.

FROM node:26.14.0-slim@sha256:0266f6c9d930c7e62881a56f737231ea23fc02b0e96703da0784a09032f71389 AS base-image

# The `CI` environment variable must be set for pnpm to run in headless mode
ENV CI=true

WORKDIR /srv/app/

# upgrade to receive Debian security fixes before the upstream image is rebuilt
RUN npm i -g pnpm \
  && apt-get update \
  && apt-get upgrade -y \
  && apt-get clean \
  && rm -rf /var/lib/apt/lists/*



#############
# Serve Nuxt in development mode.

FROM base-image AS development

ENV CI=false

# Update and install dependencies.
# - `libdbd-pg-perl postgresql-client sqitch` is required by the entrypoint
# - `mkcert` is required by the development server's certificates
# renovate: datasource=deb distro=debian depName=libdbd-pg-perl suite=trixie
ENV LIBDBD_PG_PERL_VERSION="3.18.0-1+b3"
# renovate: datasource=deb distro=debian depName=mkcert suite=trixie
ENV MKCERT_VERSION="1.4.4-1+b18"
# renovate: datasource=deb distro=debian depName=postgresql-client suite=trixie
ENV POSTGRESQL_CLIENT_VERSION="17+278+deb13u1"
# renovate: datasource=deb distro=debian depName=sqitch suite=trixie
ENV SQITCH_VERSION="1.5.2-1"
RUN apt-get update \
    && apt-get install --no-install-recommends -y \
        libdbd-pg-perl="${LIBDBD_PG_PERL_VERSION}" \
        mkcert="${MKCERT_VERSION}" \
        postgresql-client="${POSTGRESQL_CLIENT_VERSION}" \
        sqitch="${SQITCH_VERSION}" \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/* \
    && mkdir \
        /srv/.pnpm-store \
        /srv/app/node_modules \
    && chown node:node \
        /srv/.pnpm-store \
        /srv/app/node_modules

VOLUME /srv/.pnpm-store
VOLUME /srv/app
VOLUME /srv/app/node_modules

# hadolint ignore=DL3066
USER node

ENTRYPOINT ["/srv/app/docker-entrypoint.sh"]
CMD ["pnpm", "run", "--dir", "src", "dev", "--host", "0.0.0.0"]
EXPOSE 3000

# TODO: support healthcheck while starting (https://github.com/nuxt/framework/issues/6915)
# HEALTHCHECK --interval=10s --start-period=60s CMD wget -O /dev/null http://localhost:3000/api/healthcheck || exit 1


########################
# Prepare Nuxt.

FROM base-image AS prepare

COPY ./pnpm-lock.yaml ./package.json ./pnpm-workspace.yaml ./
COPY ./patches ./patches

RUN --mount=type=cache,id=pnpm-store,target=/root/.local/share/pnpm/store \
    pnpm fetch

COPY ./ ./

RUN pnpm install --offline


########################
# Build for Node deployment.

FROM prepare AS build-node

ARG NUXT_PUBLIC_I18N_BASE_URL=https://creal.jonas-thelemann.de
ENV NUXT_PUBLIC_I18N_BASE_URL=${NUXT_PUBLIC_I18N_BASE_URL}

ENV NODE_ENV=production

# restore previous builds' assets from the source image and keep this build's assets for the next one
RUN --mount=type=bind,from=skew-protection-source,source=/srv/app,target=/tmp/skew-protection-source \
    if [ -d /tmp/skew-protection-source/.skew-protection ]; then \
      mkdir -p src/node_modules/.cache/nuxt-seo \
      && cp -r /tmp/skew-protection-source/.skew-protection src/node_modules/.cache/nuxt-seo/skew-protection; \
    fi \
    && pnpm run --dir src build:node \
    && mkdir -p src/node_modules/.cache/nuxt-seo/skew-protection


# ########################
# # Build for static deployment.

# FROM prepare AS build-static

# ARG NUXT_PUBLIC_I18N_BASE_URL=https://creal.jonas-thelemann.de
# ENV NUXT_PUBLIC_I18N_BASE_URL=${NUXT_PUBLIC_I18N_BASE_URL}

# ENV NODE_ENV=production
# RUN pnpm run --dir src build:static


# ########################
# # Build for static e2e test.

# FROM prepare AS build-static-test

# RUN pnpm run --dir src build:static:test


########################
# Nuxt: lint

FROM prepare AS lint

RUN pnpm -r run lint


# ########################
# # Nuxt: test (unit)

# FROM prepare AS test-unit

# RUN pnpm -r run test


########################
# Nuxt: test (e2e, base-image)

FROM mcr.microsoft.com/playwright:v1.66.0 AS test-e2e-base-image

# The `CI` environment variable must be set for pnpm to run in headless mode
ENV CI=true
ENV PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1

WORKDIR /srv/app/

# renovate: datasource=deb distro=ubuntu depName=mkcert suite=resolute
ENV MKCERT_VERSION="1.4.4-1ubuntu2"
RUN npm i -g pnpm \
  && apt-get update \
  && apt-get install --no-install-recommends -y mkcert="${MKCERT_VERSION}" \
  && rm -rf /var/lib/apt/lists/*


########################
# Nuxt: test (e2e)

FROM test-e2e-base-image AS test-e2e_development

ARG USER_NAME=e2e
ARG USER_ID=1000
ARG GROUP_ID=1000

RUN groupadd -g $GROUP_ID -o $USER_NAME \
    && useradd -m -l -u $USER_ID -g $GROUP_ID -o -s /bin/bash $USER_NAME \
    && mkdir \
        /srv/.pnpm-store \
        /srv/app/node_modules \
    && chown $USER_ID:$GROUP_ID \
        /srv/.pnpm-store \
        /srv/app/node_modules

USER $USER_NAME

VOLUME /srv/.pnpm-store
VOLUME /srv/app
VOLUME /srv/app/node_modules

ENTRYPOINT ["/srv/app/docker-entrypoint.sh"]


########################
# Nuxt: test (e2e, preparation)

FROM test-e2e-base-image AS test-e2e-prepare

COPY --from=prepare /srv/app/ ./


# ########################
# # Nuxt: test (e2e, development)

# FROM test-e2e-prepare AS test-e2e-dev

# ENV NODE_ENV=development

# RUN pnpm run --dir tests test:e2e:server:dev


########################
# Nuxt: test (e2e, node)

FROM test-e2e-prepare AS test-e2e-node

COPY --from=build-node /srv/app/src/.output ./src/.output

RUN pnpm run --dir tests test:e2e:server:node


# ########################
# # Nuxt: test (e2e, static)

# FROM test-e2e-prepare AS test-e2e-static

# COPY --from=build-static-test /srv/app/src/.output/public ./src/.output/public

# RUN pnpm run --dir tests test:e2e:server:static


#######################
# Collect build, lint and test results.

FROM base-image AS collect

RUN chown node:node .

COPY --from=build-node --chown=node /srv/app/src/.output ./src/.output
COPY --from=build-node --chown=node /srv/app/src/node_modules/.cache/nuxt-seo/skew-protection ./.skew-protection
COPY --from=build-node --chown=node /srv/app/src/node/server/node.mjs ./src/node/server/node.mjs
COPY --from=build-node --chown=node /srv/app/src/package.json ./src/package.json
COPY --from=build-node --chown=node /srv/app/docker-entrypoint.sh ./docker-entrypoint.sh
COPY --from=build-node --chown=node /srv/app/package.json ./package.json
# COPY --from=build-static /srv/app/package.json /dev/null
COPY --from=lint /srv/app/package.json /dev/null
# COPY --from=test-unit /srv/app/package.json /dev/null
# COPY --from=test-e2e-dev /srv/app/package.json /dev/null
COPY --from=test-e2e-node /srv/app/package.json /dev/null
# COPY --from=test-e2e-static /srv/app/package.json /dev/null


# #######################
# # Provide a web server.

# FROM nginx:1.25.2-alpine AS production

# WORKDIR /usr/share/nginx/html

# COPY ./docker/nginx.conf /etc/nginx/nginx.conf

# COPY --from=collect /srv/app/.output/public/ ./

# HEALTHCHECK --interval=10s CMD wget -O /dev/null http://localhost:3000/api/healthcheck || exit 1
# EXPOSE 3000
# LABEL org.opencontainers.image.source="https://github.com/dargmuesli/creal"
# LABEL org.opencontainers.image.description="DJ cReal's website."


#######################
# Provide a web server.
# Requires node (cannot be static) as the server acts as backend too.

FROM collect AS production

ENV CI=false
ENV NODE_ENV=production

# Update and install dependencies.
# - `libdbd-pg-perl postgresql-client sqitch` is required by the entrypoint
# - `wget` is required by the healthcheck
# renovate: datasource=deb distro=debian depName=libdbd-pg-perl suite=trixie
ENV LIBDBD_PG_PERL_VERSION="3.18.0-1+b3"
# renovate: datasource=deb distro=debian depName=postgresql-client suite=trixie
ENV POSTGRESQL_CLIENT_VERSION="17+278+deb13u1"
# renovate: datasource=deb distro=debian depName=sqitch suite=trixie
ENV SQITCH_VERSION="1.5.2-1"
# renovate: datasource=deb distro=debian depName=wget suite=trixie
ENV WGET_VERSION="1.25.0-2"
RUN apt-get update \
    && apt-get install --no-install-recommends -y \
        libdbd-pg-perl="${LIBDBD_PG_PERL_VERSION}" \
        postgresql-client="${POSTGRESQL_CLIENT_VERSION}" \
        sqitch="${SQITCH_VERSION}" \
        wget="${WGET_VERSION}" \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Remove the package managers, which the server never runs and whose packages would only add vulnerabilities to the image.
RUN npm rm -g pnpm \
    && rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx

COPY ./sqitch/ ./sqitch/

# hadolint ignore=DL3066
USER node

# The server ran from `src` through `pnpm --dir src` before, so it keeps that working directory.
WORKDIR /srv/app/src

ENTRYPOINT ["/srv/app/docker-entrypoint.sh"]
CMD ["node", "node/server/node.mjs"]
HEALTHCHECK --interval=10s CMD ["wget", "-O", "/dev/null", "http://localhost:3000/api/healthcheck"]
EXPOSE 3000
LABEL org.opencontainers.image.source="https://github.com/dargmuesli/creal"
LABEL org.opencontainers.image.description="DJ cReal's website."
