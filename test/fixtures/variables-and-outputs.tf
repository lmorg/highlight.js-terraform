variable "project_name" {
  type        = string
  description = "Project name used for resource prefixes"
  default     = "highlight-js-terraform"
}

variable "instance_count" {
  type        = number
  description = "How many instances to create"
  default     = 2
}

variable "common_tags" {
  type = map(string)
  default = {
    owner   = "platform"
    service = "docs"
  }
}

locals {
  prefixed_name = "${var.project_name}-${terraform.workspace}"
  upper_name    = upper(local.prefixed_name)
}

output "prefixed_name" {
  description = "Computed resource prefix"
  value       = local.prefixed_name
}

output "tag_keys" {
  value = keys(var.common_tags)
}
