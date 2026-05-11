.DEFAULT_GOAL := help

SHELL := /bin/bash
.SHELLFLAGS := -euo pipefail -c

# --- Setup ---

.PHONY: setup
setup: ## Install pre-commit hooks and run all checks
	pre-commit install
	pre-commit install --hook-type commit-msg
	pre-commit run --all-files
	@echo ""
	@echo "Setup complete."

.PHONY: update-hooks
update-hooks: ## Update pre-commit hooks to latest versions
	pre-commit autoupdate

# --- Quality ---

.PHONY: pre-commit
pre-commit: ## Run all pre-commit hooks on all files
	pre-commit run --all-files

.PHONY: build
build: ## Build the Astro site
	pnpm build

.PHONY: dev
dev: ## Start the dev server
	pnpm dev

.PHONY: check-links
check-links: ## Check for broken links
	npx lychee --no-progress --exclude-mail \
		"src/**/*.md" "src/**/*.astro"

# --- Help ---

.PHONY: help
help: ## Show available commands
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) \
		| sort \
		| awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-18s\033[0m %s\n", $$1, $$2}'
