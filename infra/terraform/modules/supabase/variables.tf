variable "project_name" {
  description = "Friendly name for the Supabase project."
  type        = string
}

variable "project_ref" {
  description = "Supabase project ref value."
  type        = string
}

variable "access_token" {
  description = "Personal access token used by the Supabase Terraform provider."
  type        = string
  sensitive   = true
}

variable "database_password" {
  description = "Initial Postgres password."
  type        = string
  sensitive   = true
}

variable "environment" {
  description = "Environment slug (dev, prod, etc)."
  type        = string
}

variable "anon_key" {
  description = "Anon key generated in the Supabase dashboard."
  type        = string
  sensitive   = true
}

variable "api_url" {
  description = "Supabase API url."
  type        = string
}
