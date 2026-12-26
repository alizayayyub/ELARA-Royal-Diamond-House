ELARA - REACT + NESTJS + POSTGRESQL + DOCKER + CI/CD

LOCAL DOCKER RUN
1. Install and start Docker Desktop.
2. Open PowerShell in this folder.
3. Run: docker compose up --build -d
4. Open: http://localhost:8080

CI/CD
The GitHub Actions workflow is at .github/workflows/ci-cd.yml. Push to main to build the frontend/backend, build Docker images, and publish them to GitHub Container Registry. Optional VPS deployment is enabled by adding DEPLOY_HOST, DEPLOY_USER, DEPLOY_SSH_KEY and DEPLOY_PATH as GitHub Actions repository secrets.

Read DEPLOYMENT_GUIDE.md for full instructions. Never upload .env or real passwords to GitHub.
