terraform {
  required_version = ">= 1.6.0"
}

provider "supabase" {
  access_token = var.supabase_access_token
}

module "supabase" {
  source            = "../../modules/supabase"
  project_name      = "newcomer-classroom-dev"
  project_ref       = var.supabase_project_ref
  access_token      = var.supabase_access_token
  database_password = var.supabase_db_password
  environment       = "dev"
  anon_key          = var.supabase_anon_key
  api_url           = var.supabase_api_url
}

module "web_hosting" {
  source      = "../../modules/web-hosting"
  environment = "dev"
  host        = var.web_host
  env_vars = merge(
    {
      NEXT_PUBLIC_APP_ENV = "dev"
    },
    module.supabase.env,
  )
}
