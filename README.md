# 📘 Sitedev

<a alt="Nx logo" href="https://nx.dev" target="_blank" rel="noreferrer">
  <img src="https://raw.githubusercontent.com/nrwl/nx/master/images/nx-logo.png" width="45">
</a>

✨ **This workspace is powered by [Nx – Smart Monorepos · Fast CI](https://nx.dev)** ✨

---

## 📦 Start the Application (Dev Mode)

### ▶️ Local frontend + local backend
```bash
nx serve learning --configuration=local-dev --devRemotes=graphics
```

### ▶️ Local frontend + remote backend
```bash
nx serve learning --configuration=local-remote --devRemotes=graphics
```

### ▶️ Local frontend with production config
```bash
nx serve learning --configuration=ua --devRemotes=graphics
```

---

## 🔨 Build for Production

### ▶️ Build both frontend and remote (graphics):
```bash
nx run-many --target=build --projects=graphics,learning --configuration=ua
```

Output will be in:
```
dist/apps/learning
dist/apps/graphics
```

---

## 🐳 Docker Deployment

### 📄 Dockerfile

```Dockerfile
# Stage 1: Build Angular app with Nx
FROM node:20-alpine AS builder

WORKDIR /app
COPY . .
RUN npm install
RUN npx nx run-many --target=build --projects=graphics,learning --configuration=ua

# Stage 2: Serve with http-server
FROM node:20-alpine

WORKDIR /srv/app
RUN npm install -g http-server
COPY --from=builder /app/dist/apps/learning .

EXPOSE 8080
CMD ["http-server", ".", "-p", "8080"]
```

### ▶️ Build & Push Multi-Platform Docker Image

```bash
docker buildx build \
  --platform linux/amd64,linux/arm64\
  -t registry.gitlab.com/mathparlearning/sitedev:2024_lts\
  --push .

docker run -d \
  --name sitedev2024 \
  --network mathpar-2024-network \
  --network-alias frontend2024 \
  -p 4200:8080 \
  registry.gitlab.com/mathparlearning/sitedev:2024_lts

```

---
##  🗣️ Internationalization (i18n)
```bash
# Extract i18n strings from Angular templates

nx extract-i18n learning --format=json

# where `learning` is the name of the Angular application
```


---

## 🧰 Useful Nx Commands

```bash
# View dependency graph
npx nx graph

# Clean install
rm -rf node_modules package-lock.json dist && npm install

# Run multiple targets
npx nx run-many -t build lint
```

---

## 💡 Tips

- Install [Nx Console](https://nx.dev/nx-console) for an enhanced UI
- Disable Nx Cloud if you're not using it by setting `"useNxCloud": false` in `nx.json`

---
