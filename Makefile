DEV_COMPOSE=docker compose -f docker-compose.yml -f docker-compose.dev.yml
TEST_COMPOSE=docker compose -f docker-compose.yml -f docker-compose.test.yml

dev:
	$(DEV_COMPOSE) up

test-up:
	$(TEST_COMPOSE) up -d
	$(TEST_COMPOSE) exec backend npx prisma migrate deploy
test-shell:
	$(TEST_COMPOSE) exec backend sh
test:
	$(TEST_COMPOSE) exec backend npm run test

test-down:
	$(TEST_COMPOSE) down