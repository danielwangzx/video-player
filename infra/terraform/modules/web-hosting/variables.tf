variable "environment" {
  description = "Environment slug."
  type        = string
}

variable "host" {
  description = "Hosting provider or platform (vercel, cloudflare, etc)."
  type        = string
  default     = "vercel"
}

variable "env_vars" {
  description = "Additional environment variables exposed to the frontend."
  type        = map(string)
  default     = {}
}
