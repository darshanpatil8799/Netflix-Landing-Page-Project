# Deploying Netflix to AWS (ECR + ECS Fargate + Terraform)

Region: `ap-south-1` (Mumbai). App port: `8000`. Desired tasks: `2`.

## Prerequisites

- AWS CLI configured (`aws configure`) with permissions for ECR, ECS, EC2/VPC,
  ELB, IAM and CloudWatch Logs
- Docker running locally
- Terraform >= 1.5

## Step 1 — Create the infrastructure

```bash
cd terraform
cp terraform.tfvars.example terraform.tfvars   # edit if needed
terraform init
terraform plan
terraform apply
```

This creates: VPC with 2 public subnets + IGW, security groups, ECR repository
`netflix` (scan-on-push, keep last 10 images), Application Load Balancer with
target group health-checking `/health`, ECS cluster `netflix-cluster`, Fargate
service `netflix-service` (2 tasks), IAM execution/task roles and the
CloudWatch log group `/ecs/netflix`.

Note the outputs: `ecr_repository_url` and `alb_url`.

## Step 2 — Push the first image

The ECS service needs an image before tasks can start:

```bash
cd ..
./scripts/push-image.sh            # builds + pushes :latest to ECR
```

## Step 3 — Open the app

Open the `alb_url` output in your browser. Tasks become healthy after the
`/health` checks pass (about a minute).

## Step 4 — Ship updates

Any of these redeploy paths works:

```bash
./scripts/deploy.sh                # build -> push (timestamp tag) -> force ECS deployment
```

- **GitHub Actions**: push to `main` — `.github/workflows/deploy.yml` runs
  tests, builds, Trivy-scans, pushes to ECR and deploys a new task definition
  revision. Set repo secrets `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`,
  `AWS_ACCOUNT_ID` (or switch to OIDC with `role-to-assume`).
- **Jenkins**: `Jenkinsfile` (test -> build -> ECR -> ECS) or
  `DevSecOps/Jenkinsfile` (adds SonarQube, OWASP Dependency Check, Trivy).
  Needs Jenkins credentials `aws-account-id` (secret text) and `aws-creds`.
- **Azure Pipelines**: `azure-pipelines.yml` with pipeline variables
  `AWS_ACCOUNT_ID`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`.

Terraform ignores `task_definition`/`desired_count` changes on the service, so
CI/CD-registered revisions are not fought by later `terraform apply` runs.

## Manual ECS deploy (without Terraform)

`ecs/task-definition.json` contains `<AWS_ACCOUNT_ID>` / `<AWS_REGION>`
placeholders. Replace them, then:

```bash
aws ecs register-task-definition --cli-input-json file://ecs/task-definition.json
aws ecs update-service --cluster netflix-cluster --service netflix-service \
  --task-definition netflix --force-new-deployment --region ap-south-1
```

## Cost note

Fargate 0.25 vCPU / 0.5 GB x2 tasks + ALB is a few USD/month if left running.
Destroy when done:

```bash
cd terraform && terraform destroy
```

## Troubleshooting

- Tasks stuck `PENDING`/`STOPPED`: check CloudWatch logs `/ecs/netflix` and
  that the image exists in ECR (`aws ecr list-images --repository-name netflix`).
- ALB 503: target group health checks failing — confirm `/health` returns 200
  (`docker run -p 8000:8000 netflix`, then `curl localhost:8000/health`).
- `CannotPullContainerError`: execution role / ECR permissions or wrong tag.
