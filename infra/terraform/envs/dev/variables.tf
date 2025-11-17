variable "supabase_access_token" {
  description = "Supabase PAT."
  type        = string
  sensitive   = true
}

variable "supabase_project_ref" {
  description = "Reference from the Supabase dashboard."
  type        = string
}

variable "supabase_db_password" {
  description = "Postgres password."
  type        = string
  sensitive   = true
}

variable "supabase_anon_key" {
  description = "Anon key for the project."
  type        = string
  sensitive   = true
}

variable "supabase_api_url" {
  description = "Base Supabase API url."
  type        = string
}

variable "web_host" {
  description = "Hosting platform (e.g. vercel, cloudflare)."
  type        = string
  default     = "vercel"
}
