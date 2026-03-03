# syntax=docker/dockerfile:1.4

# Stage 1: Build Angular app with Nx
FROM node:20-alpine AS builder

WORKDIR /app

# Cache npm install layer
COPY package*.json ./
RUN --mount=type=cache,target=/root/.npm \
    npm install

# Now copy the rest of the source
COPY . .

RUN npx nx run-many --target=build --projects=graphics,learning --configuration=ua --base-href=/learning-2024/


# Stage 2: Serve with http-server
FROM node:20-alpine

WORKDIR /srv/app
RUN npm install -g http-server

COPY --from=builder /app/dist/apps/learning/ua/ .


EXPOSE 8080
CMD ["http-server", ".", "-p", "8080", "--spa"]
