# ÉLARA Docker and CI/CD deployment

## Architecture

- `frontend`: React/Vite built into a static Nginx image. Nginx serves the SPA and proxies `/api/*` to NestJS.
- `backend`: NestJS API image.
- `db`: PostgreSQL 16 container with a persistent named volume.
- `docker-compose.yml`: local Docker deployment.
- `.github/workflows/ci-cd.yml`: CI build checks, GHCR image publishing, and optional SSH deployment.

## 1. Run locally with Docker Desktop

Install and start Docker Desktop, then open PowerShell in this project root (the folder containing `docker-compose.yml`). Run:

```powershell
docker compose up --build -d
docker compose ps
docker compose logs -f
```

Open `http://localhost:8080`. The frontend calls `/api/products`; Nginx forwards that request to the backend container. Orders are stored in PostgreSQL volume `elara_db_data`.

To stop without deleting database data:

```powershell
docker compose down
```

To stop AND delete the database volume (this permanently deletes local container database data):

```powershell
docker compose down -v
```

The default password in local compose is for coursework/local testing only. For a different password, create a root `.env` file containing `DB_PASSWORD=your_strong_password` (do not commit it).

## 2. Push source code to GitHub

Create a GitHub repository (use a lowercase repository owner/package naming convention), commit the project, and push the `main` branch. Do not commit `.env`, database passwords, SSH private keys, or other secrets.

The workflow runs on every push and pull request to `main`:

1. Installs dependencies and builds NestJS.
2. Installs dependencies and builds React/Vite.
3. For pushes to `main`, builds backend and frontend Docker images.
4. Publishes images to GitHub Container Registry (GHCR), tagged `latest` and with the commit SHA.

Check the **Actions** tab for the pipeline status and **Packages** for published images.

## 3. Optional automatic deployment to a Linux VPS

A Linux server with Docker Engine and the Docker Compose plugin is required. Create a deployment directory on the server and a `.env` file in that directory (never commit it):

```env
DB_PASSWORD=replace_with_a_long_random_password
```

If the GHCR packages are private, log in to GHCR on the server with a GitHub token that has `read:packages` permission. Public packages can be pulled without this step.

Add these GitHub repository Actions secrets:

- `DEPLOY_HOST`: server IP or hostname
- `DEPLOY_USER`: SSH username
- `DEPLOY_SSH_KEY`: private SSH key for that user
- `DEPLOY_PATH`: absolute deployment directory, e.g. `/opt/elara`

On a push to `main`, the deploy job copies `docker-compose.prod.yml`, pulls the exact commit's images, and restarts the services. The server's `.env` remains on the server and supplies the database password.

The workflow's deploy job is skipped until `DEPLOY_HOST` is configured. This means CI and image publishing can still be demonstrated without renting a VPS.

## 4. Useful commands

```powershell
docker compose ps
docker compose logs backend
docker compose logs frontend
docker compose logs db
docker compose down
```

## Important production notes

The existing coursework backend enables TypeORM `synchronize: true` and exposes the demo orders endpoint without customer authentication. These are not production-safe settings. Before a real public launch, use database migrations, proper authentication/authorization, HTTPS, restricted CORS, secure secrets, backups, and a protected admin interface. The current order access header is a demo mechanism only.
