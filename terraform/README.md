# Netflix — Terraform

Infrastructure for the Netflix landing page on AWS: ECS Fargate behind an
Application Load Balancer, image in ECR, logs and alarms in CloudWatch,
CPU target-tracking autoscaling.

## File layout

| File | Purpose |
|---|---|
| `versions.tf` | Terraform and AWS provider version constraints |
| `provider.tf` | AWS provider (region + default tags) |
| `backend.tf` | Optional S3 + DynamoDB remote state (commented out, instructions inside) |
| `variables.tf` | All input variables, typed with validation |
| `locals.tf` | Shared name and common tags |
| `data.tf` | Availability zones and caller identity lookups |
| `vpc.tf` | VPC, internet gateway, 2 public subnets, route table |
| `security-groups.tf` | ALB security group (HTTP in) and task security group (ALB only) |
| `ecr.tf` | ECR repository (scan on push) and lifecycle policy (keep last 10 images) |
| `iam.tf` | ECS execution role and task role |
| `alb.tf` | Application Load Balancer, target group (`/health` checks), HTTP listener |
| `cloudwatch.tf` | Log group plus CPU and memory alarms |
| `ecs.tf` | ECS cluster, Fargate task definition, service |
| `autoscaling.tf` | Application Auto Scaling target and CPU target-tracking policy |
| `outputs.tf` | ALB URL, ECR URL, cluster/service names, account ID, VPC ID, log group |
| `terraform.tfvars.example` | Example variable values — copy to `terraform.tfvars` |

## Prerequisites

- Terraform >= 1.5
- AWS CLI configured with credentials for your account
  (`aws configure` or environment variables)
- Docker, to build and push the image

## Deploy order (important)

The ECS service cannot become healthy until an image exists in ECR, so:

1. Create the infrastructure:
   ```bash
   cd terraform
   cp terraform.tfvars.example terraform.tfvars   # edit if needed
   terraform init
   terraform plan
   terraform apply
   ```
2. Build and push the image (from the project root; use the
   `ecr_repository_url` output, or run `../scripts/push-image.sh`):
   ```bash
   aws ecr get-login-password --region ap-south-1 | \
     docker login --username AWS --password-stdin <account-id>.dkr.ecr.ap-south-1.amazonaws.com
   docker build -t netflix ..
   docker tag netflix:latest <ecr_repository_url>:latest
   docker push <ecr_repository_url>:latest
   ```
3. Wait for the service to become healthy, then open the `alb_url` output:
   ```bash
   terraform output alb_url
   ```

Later deploys are handled by CI/CD (Jenkins / GitHub Actions), which pushes
a new image and registers a new task definition revision. Terraform ignores
task-definition and desired-count changes on the service so it does not
fight the pipeline or autoscaling.

## Destroy

```bash
terraform destroy
```

The ECR repository has `force_delete = true`, so destroy also removes the
images inside it.

## Cost note

Running costs are mainly the ALB (hourly + LCU) and the Fargate tasks
(2 tasks x 0.25 vCPU / 512 MiB by default), plus small CloudWatch logs and
ECR storage. There is deliberately **no NAT Gateway** — tasks run in public
subnets with public IPs and only accept inbound traffic from the ALB
security group — which keeps the bill low for a learning project. Destroy
the stack when you are done practising.
