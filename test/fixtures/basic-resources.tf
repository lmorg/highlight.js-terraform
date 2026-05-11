terraform {
  required_version = ">= 1.6.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = "eu-west-1"
}

resource "aws_s3_bucket" "logs" {
  bucket = "example-terraform-logs"

  tags = {
    Name        = "logs"
    Environment = "dev"
  }
}

data "aws_caller_identity" "current" {}
