# =========================================
# main.tf
# AWS <-> Datadog Integration
# =========================================

# ---- AWS Provider ----
provider "aws" {
  region = "ap-south-1"   # tumcha AWS region ithe taka
}

# ---- Datadog Provider ----
provider "datadog" {
  api_key = var.datadog_api_key
  app_key = var.datadog_app_key
}

# ---- Variables (values tumhi group leader kadun ghyal) ----
variable "datadog_api_key" {
  type      = string
  sensitive = true
}

variable "datadog_app_key" {
  type      = string
  sensitive = true
}

variable "datadog_external_id" {
  type      = string
  sensitive = true
}

variable "aws_account_id" {
  type = string
}

# ---- IAM Role: Datadog la AWS baghnyachi parvangi denara role ----
resource "aws_iam_role" "datadog_integration_role" {
  name = "DatadogIntegrationRole"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Principal = {
          AWS = "arn:aws:iam::464622532012:root"  # Datadog cha official AWS account
        }
        Action = "sts:AssumeRole"
        Condition = {
          StringEquals = {
            "sts:ExternalId" = var.datadog_external_id
          }
        }
      }
    ]
  })
}

# ---- Policy: Role la kay kay baghayla milel (read-only) ----
resource "aws_iam_role_policy_attachment" "datadog_policy" {
  role       = aws_iam_role.datadog_integration_role.name
  policy_arn = "arn:aws:iam::aws:policy/SecurityAudit"
}

# ---- Datadog Integration: AWS account la Datadog shi jodne ----
resource "datadog_integration_aws" "main" {
  account_id = var.aws_account_id
  role_name  = aws_iam_role.datadog_integration_role.name
}

# ---- Output: role cha ARN dakhavnyasathi ----
output "datadog_role_arn" {
  value = aws_iam_role.datadog_integration_role.arn
}
