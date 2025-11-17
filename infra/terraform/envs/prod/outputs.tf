output "frontend_env" {
  description = "Environment variables to feed into deployment pipelines."
  value       = module.web_hosting.env
  sensitive   = true
}
