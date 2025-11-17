# Terraform Layout

```
infra/terraform
├── modules
│   ├── supabase          # Provider scaffold + env var outputs
│   └── web-hosting       # Placeholder for Vercel/Cloudflare (inject env vars)
└── envs
    ├── dev               # `terraform init` and `apply` here for dev
    └── prod
```

The modules are intentionally light-weight – they simply keep the contract for
inputs/outputs so that infra engineers can drop in the real Supabase/Web
resources without breaking CI pipelines. `module.supabase.env` already exposes
the variables you need to inject into Docker/Next.js deployments.

## Usage

```bash
cd infra/terraform/envs/dev
terraform init
terraform plan \
  -var supabase_access_token=... \
  -var supabase_project_ref=... \
  -var supabase_api_url=... \
  -var supabase_anon_key=... \
  -var supabase_db_password=...
```

The `frontend_env` output is a map you can pass verbatim into CI/CD secrets for
Vercel, Cloudflare Pages or any other hosting provider.
