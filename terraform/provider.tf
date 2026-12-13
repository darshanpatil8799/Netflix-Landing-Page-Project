provider "aws" {
  region = var.region

  default_tags {
    tags = {
      Project     = "netflix"
      ManagedBy   = "terraform"
      Environment = var.environment
    }
  }
}
