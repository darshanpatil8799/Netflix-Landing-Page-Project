# Netflix — Realtime Landing Page

A realistic Netflix-style landing page built by **Darshan Patil** as a complete
DevOps portfolio project: Node.js + Express app, Docker image, CI/CD pipelines
(GitHub Actions, Jenkins, Azure Pipelines), and AWS infrastructure as code
(Terraform → ECR + ECS Fargate + ALB).

> Educational project. Not affiliated with Netflix, Inc. All movie/show names
> and posters belong to their respective owners. No actual streaming takes place.

![Architecture](docs/architecture.png)

## Features

- "Who's watching?" profile picker (Darshan, Family, Kids, Guest)
- Cinematic rotating hero with Play / More Info
- Rows: Trending Now, Top 10 in India Today, Blockbuster Movies,
  Binge-Worthy TV Shows, Critically Acclaimed, My List
- 16 real titles with posters, match %, ratings, cast and genres
- Live search by title, genre or cast
- Hover-expanding cards, detail modal, fake live player UI
- My List + likes saved in `localStorage`
- JSON API: `GET /api/titles`, `GET /api/titles/:id`, `GET /api/stats`,
  `GET /api/meta`, `GET /health`

## Project structure

```
netflix/
  views/index.html          landing page markup
  public/style.css          styles
  public/app.js             front-end logic + catalog
  public/assets/posters/    16 poster images
  app.js                    Express server (port 8000)
  test.js                   node --test API tests
  Dockerfile                multi-stage node:20-alpine, non-root
  docker-compose.yaml       local one-command run
  Jenkinsfile               CI: test -> build -> ECR -> ECS
  DevSecOps/Jenkinsfile     + SonarQube, OWASP, Trivy
  .github/workflows/        GitHub Actions deploy to ECS
  azure-pipelines.yml       Azure DevOps pipeline
  terraform/                VPC, ALB, ECS Fargate, ECR, IAM, logs
  ecs/task-definition.json  ECS task definition (placeholders)
  scripts/                  push-image.sh, deploy.sh
  docs/architecture.png     architecture diagram
```

## Run locally (Node)

```bash
npm install
npm start          # http://localhost:8000
npm test           # API tests
```

## Run with Docker

```bash
docker build -t netflix .
docker run -d --name netflix -p 8000:8000 netflix
# open http://localhost:8000
```

Or with Compose:

```bash
docker compose up -d --build
```

## Deploy to AWS

See [DEPLOY.md](DEPLOY.md) for the full ECR + ECS Fargate + Terraform flow,
and [ARCHITECTURE.md](ARCHITECTURE.md) for the design.

## Tech stack

Node.js 20 · Express · Docker · Amazon ECR · ECS Fargate · ALB ·
Terraform · GitHub Actions · Jenkins · Trivy · SonarQube
