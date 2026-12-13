variable "region" {
  description = "AWS region to deploy into."
  type        = string
  default     = "ap-south-1"
}

variable "app_name" {
  description = "Application name. Used as the prefix for resource names and as the ECR repository / ECS family name."
  type        = string
  default     = "netflix"

  validation {
    condition     = can(regex("^[a-z0-9][a-z0-9-]*$", var.app_name))
    error_message = "app_name must be lowercase letters, numbers and hyphens only."
  }
}

variable "environment" {
  description = "Deployment environment, used for tagging."
  type        = string
  default     = "dev"

  validation {
    condition     = contains(["dev", "staging", "prod"], var.environment)
    error_message = "environment must be one of: dev, staging, prod."
  }
}

variable "container_port" {
  description = "Port the Netflix container listens on."
  type        = number
  default     = 8000

  validation {
    condition     = var.container_port >= 1 && var.container_port <= 65535
    error_message = "container_port must be between 1 and 65535."
  }
}

variable "image_tag" {
  description = "Docker image tag in ECR that the ECS task definition runs."
  type        = string
  default     = "latest"
}

variable "desired_count" {
  description = "Number of ECS tasks to run initially (autoscaling manages it afterwards)."
  type        = number
  default     = 2

  validation {
    condition     = var.desired_count >= 1
    error_message = "desired_count must be at least 1."
  }
}

variable "cpu" {
  description = "Fargate task CPU units (256 = 0.25 vCPU)."
  type        = number
  default     = 256

  validation {
    condition     = contains([256, 512, 1024, 2048, 4096], var.cpu)
    error_message = "cpu must be a valid Fargate value: 256, 512, 1024, 2048 or 4096."
  }
}

variable "memory" {
  description = "Fargate task memory in MiB."
  type        = number
  default     = 512

  validation {
    condition     = var.memory >= 512
    error_message = "memory must be at least 512 MiB."
  }
}

variable "vpc_cidr" {
  description = "CIDR block for the VPC. Public subnets are carved out of this range."
  type        = string
  default     = "10.0.0.0/16"

  validation {
    condition     = can(cidrhost(var.vpc_cidr, 0))
    error_message = "vpc_cidr must be a valid CIDR block, e.g. 10.0.0.0/16."
  }
}

variable "log_retention_days" {
  description = "How long ECS container logs are kept in CloudWatch."
  type        = number
  default     = 7

  validation {
    condition     = contains([1, 3, 5, 7, 14, 30, 60, 90, 180, 365], var.log_retention_days)
    error_message = "log_retention_days must be a value CloudWatch accepts (1, 3, 5, 7, 14, 30, 60, 90, 180 or 365)."
  }
}

variable "min_capacity" {
  description = "Minimum number of ECS tasks for autoscaling."
  type        = number
  default     = 2

  validation {
    condition     = var.min_capacity >= 1
    error_message = "min_capacity must be at least 1."
  }
}

variable "max_capacity" {
  description = "Maximum number of ECS tasks for autoscaling."
  type        = number
  default     = 6

  validation {
    condition     = var.max_capacity >= 1
    error_message = "max_capacity must be at least 1."
  }
}
