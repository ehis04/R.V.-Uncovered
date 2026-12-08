UV ?= uv
PNPM ?= pnpm
WEB_PACKAGE := @rv-uncovered/web

.PHONY: setup check lint format types test build dev-api dev-web \
	eval-ask eval-ask-smoke eval-metrics eval-vision

setup:
	$(UV) sync --locked
	$(PNPM) install --frozen-lockfile

check: format lint types test

format:
	$(UV) run ruff format --check .

lint:
	$(UV) run ruff check .
	$(PNPM) --filter $(WEB_PACKAGE) run lint

types:
	$(UV) run mypy
	$(PNPM) --filter $(WEB_PACKAGE) run typecheck

test:
	$(UV) run pytest
	$(PNPM) --filter $(WEB_PACKAGE) run test

build:
	$(PNPM) --filter $(WEB_PACKAGE) run build

dev-api:
	@echo "The API development server is not implemented yet."

dev-web:
	$(PNPM) --filter $(WEB_PACKAGE) run dev

eval-ask eval-ask-smoke:
	@echo "Ask evaluation is not implemented yet."

eval-metrics:
	@echo "Metrics evaluation is not implemented yet."

eval-vision:
	@echo "Vision evaluation is not implemented yet."
