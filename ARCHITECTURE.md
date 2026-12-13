# Architecture

![Architecture diagram](docs/architecture.png)

## Request flow

1. User opens the ALB DNS name (HTTP :80).
2. The Application Load Balancer forwards to healthy ECS Fargate tasks
   (target group health-checks `GET /health` every 15s).
3. Each task runs the `netflix` container (Node.js 20 + Express, port 8000,
   non-root user) serving `views/index.html`, static assets from `public/`
   and the JSON API (`/api/titles`, `/api/stats`, `/api/meta`).
4. Container logs stream to CloudWatch Logs (`/ecs/netflix`, 7-day retention).

## Network

- VPC `10.0.0.0/16`, two public subnets across AZs, internet gateway.
- Public subnets only — no NAT gateway cost. Tasks get public IPs for ECR pulls.
- ALB security group: inbound 80 from anywhere.
- Task security group: inbound 8000 **only from the ALB security group**.

## Compute & scaling

- ECS Fargate, 256 CPU / 512 MB per task, `desired_count = 2` for HA.
- Deployment circuit breaker with automatic rollback on failed deploys.
- Container Insights enabled on the cluster.

## CI/CD

- **GitHub Actions** (`.github/workflows/deploy.yml`): test -> docker build ->
  Trivy scan -> push to ECR (git SHA tag) -> render + deploy task definition.
- **Jenkins** (`Jenkinsfile`): test -> build -> push ECR -> force ECS deployment.
- **DevSecOps Jenkins** (`DevSecOps/Jenkinsfile`): adds SonarQube analysis +
  quality gate, OWASP Dependency Check and Trivy image scan.
- **Azure Pipelines** (`azure-pipelines.yml`): same build/push/deploy flow.
- **Scripts**: `scripts/push-image.sh` (first image), `scripts/deploy.sh`
  (subsequent releases).

## Registry

Amazon ECR repository `netflix`, scan-on-push enabled, lifecycle policy keeps
the last 10 images.

## Infrastructure as code

Terraform (`terraform/`) provisions everything: VPC, subnets, IGW, route
table, security groups, ECR + lifecycle, ALB + target group + listener, IAM
execution/task roles, CloudWatch log group, ECS cluster, task definition and
service. Defaults: region `ap-south-1`, app name `netflix`, port `8000`.
