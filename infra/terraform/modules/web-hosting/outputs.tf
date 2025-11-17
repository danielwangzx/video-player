output "env" {
  description = "Environment variables destined for the Next.js app."
  value       = local.deployment_config.env_vars
}
