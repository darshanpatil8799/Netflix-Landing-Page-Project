# Remote state (optional, recommended once you deploy for real).
#
# Terraform state is stored locally by default. To share state and get
# locking, create the S3 bucket and DynamoDB table FIRST (they cannot be
# created by this same configuration), for example:
#
#   aws s3api create-bucket --bucket netflix-tfstate-<your-account-id> \
#     --region ap-south-1 \
#     --create-bucket-configuration LocationConstraint=ap-south-1
#   aws s3api put-bucket-versioning --bucket netflix-tfstate-<your-account-id> \
#     --versioning-configuration Status=Enabled
#   aws dynamodb create-table --table-name netflix-tf-lock \
#     --attribute-definitions AttributeName=LockID,AttributeType=S \
#     --key-schema AttributeName=LockID,KeyType=HASH \
#     --billing-mode PAY_PER_REQUEST --region ap-south-1
#
# Then uncomment the block below, fill in your bucket name, and run:
#   terraform init -migrate-state
#
# terraform {
#   backend "s3" {
#     bucket         = "netflix-tfstate-<your-account-id>"
#     key            = "netflix/terraform.tfstate"
#     region         = "ap-south-1"
#     dynamodb_table = "netflix-tf-lock"
#     encrypt        = true
#   }
# }
