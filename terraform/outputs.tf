output "alb_url" {
  description = "Public URL of the Netflix page (ALB DNS name)."
  value       = "http://${aws_lb.app.dns_name}"
}

output "ecr_repository_url" {
  description = "ECR repository URL to push the Docker image to."
  value       = aws_ecr_repository.app.repository_url
}

output "ecs_cluster" {
  description = "Name of the ECS cluster."
  value       = aws_ecs_cluster.main.name
}

output "ecs_service" {
  description = "Name of the ECS service."
  value       = aws_ecs_service.app.name
}

output "aws_account_id" {
  description = "AWS account ID the resources were created in."
  value       = data.aws_caller_identity.me.account_id
}

output "vpc_id" {
  description = "ID of the VPC."
  value       = aws_vpc.main.id
}

output "log_group" {
  description = "CloudWatch log group receiving container logs."
  value       = aws_cloudwatch_log_group.app.name
}
