locals {
  # Resource names keep using var.app_name (e.g. "netflix-alb") so existing
  # resource addresses and names do not change.
  name = var.app_name

  common_tags = {
    Project     = "netflix"
    ManagedBy   = "terraform"
    Environment = var.environment
  }
}
