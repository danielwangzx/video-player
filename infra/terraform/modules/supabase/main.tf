terraform {
  required_providers {
    supabase = {
      source  = "supabase/supabase"
      version = "~> 1.1"
    }
  }
}

provider "supabase" {
  access_token = var.access_token
}

locals {
  supabase_env = {
    NEXT_PUBLIC_SUPABASE_URL      = var.api_url
    NEXT_PUBLIC_SUPABASE_ANON_KEY = var.anon_key
    SUPABASE_PROJECT_REF          = var.project_ref
    SUPABASE_DB_PASSWORD          = var.database_password
  }
}

# Placeholder resource to keep the module concrete until real Supabase resources are described.
resource "null_resource" "supabase_placeholder" {
  triggers = {
    project_ref = var.project_ref
    env         = var.environment
  }
}
