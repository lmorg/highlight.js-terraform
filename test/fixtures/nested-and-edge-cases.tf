# hash-style comment
// slash-style comment
/* block comment with interpolation-like text ${not_real} */

locals {
  json_body = jsonencode({
    enabled = true
    retries = 3
    nested = {
      values = [1, 2.5, 3]
    }
  })

  startup_script = <<-EOT
    #!/bin/bash
    echo "service=${var.project_name}"
    echo "workspace=${terraform.workspace}"
  EOT
}

resource "null_resource" "example" {
  count = 1

  triggers = {
    checksum = sha256(local.startup_script)
    escaped  = "quoted \"text\" and path C:\\temp"
  }

  provisioner "local-exec" {
    command = <<-CMD
      echo "${replace(local.startup_script, "service", "svc")}" >/tmp/startup.sh
    CMD
  }

  lifecycle {
    ignore_changes = [triggers]
  }
}
