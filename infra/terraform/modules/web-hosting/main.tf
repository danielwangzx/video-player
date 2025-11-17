locals {
  deployment_config = {
    environment = var.environment
    host        = var.host
    env_vars    = var.env_vars
  }
}

resource "null_resource" "web_placeholder" {
  triggers = local.deployment_config
}
