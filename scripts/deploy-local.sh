#!/usr/bin/env bash
# ==============================================================================
# MAVTC - Script de Rebuild e Deploy Contínuo Local
# ==============================================================================
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
LOCK_FILE="/tmp/mavtc-deploy.lock"
COMPOSE_FILE="${REPO_ROOT}/docker-compose.yml"
APP_HEALTH_URL="http://127.0.0.1:3001/"
API_HEALTH_URL="http://127.0.0.1:3001/api/health"

CYAN='\033[0;36m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

log_info()  { echo -e "${CYAN}[$(date '+%Y-%m-%d %H:%M:%S')] ℹ️  $*${NC}"; }
log_ok()    { echo -e "${GREEN}[$(date '+%Y-%m-%d %H:%M:%S')] ✅ $*${NC}"; }
log_warn()  { echo -e "${YELLOW}[$(date '+%Y-%m-%d %H:%M:%S')] ⚠️  $*${NC}"; }
log_error() { echo -e "${RED}[$(date '+%Y-%m-%d %H:%M:%S')] ❌ $*${NC}" >&2; }

exec 200>"$LOCK_FILE"
if ! flock -n 200; then
  log_warn "Outro deploy já está em andamento. Aguardando liberação do lock..."
  flock 200
fi

log_info "Iniciando rebuild e deploy do MAVTC em produção local..."
cd "$REPO_ROOT"

if [ -f "/home/vinicius/.config/mavtc/production.env" ]; then
  log_info "Carregando segredos de /home/vinicius/.config/mavtc/production.env"
  cp /home/vinicius/.config/mavtc/production.env "${REPO_ROOT}/.env"
elif [ -f "/home/vinicius/Workspace/mavtc/.env" ] && [ "${REPO_ROOT}" != "/home/vinicius/Workspace/mavtc" ]; then
  log_info "Carregando segredos de /home/vinicius/Workspace/mavtc/.env"
  cp /home/vinicius/Workspace/mavtc/.env "${REPO_ROOT}/.env"
elif [ -f "${REPO_ROOT}/.env" ]; then
  log_info "Utilizando ${REPO_ROOT}/.env existente"
else
  log_warn "Nenhum .env encontrado; usando variáveis padrão do docker-compose.yml"
fi

log_info "Reconstruindo imagens e atualizando contêineres postgres, api e app..."
docker compose -f "$COMPOSE_FILE" up -d --build

log_info "Aguardando estabilização dos serviços e verificando healthcheck..."
MAX_TRIES=25
SUCCESS=0

for i in $(seq 1 $MAX_TRIES); do
  APP_STATUS=$(curl -sf -o /dev/null -w "%{http_code}" "$APP_HEALTH_URL" 2>/dev/null || echo "000")
  API_STATUS=$(curl -sf -o /dev/null -w "%{http_code}" "$API_HEALTH_URL" 2>/dev/null || echo "000")

  if [ "$APP_STATUS" = "200" ] && [ "$API_STATUS" = "200" ]; then
    log_ok "MAVTC operacional! (App HTTP 200, API Health HTTP 200) na tentativa $i."
    SUCCESS=1
    break
  fi

  log_warn "Tentativa $i/${MAX_TRIES}: App HTTP ${APP_STATUS}, API HTTP ${API_STATUS}. Aguardando 2s..."
  sleep 2
done

if [ "$SUCCESS" -ne 1 ]; then
  log_error "Healthcheck pós-deploy falhou!"
  docker compose -f "$COMPOSE_FILE" ps
  docker logs --tail 40 mavtc-api || true
  docker logs --tail 40 mavtc-app || true
  exit 1
fi

log_info "Limpando imagens Docker órfãs..."
docker image prune -f > /dev/null 2>&1 || true
log_ok "Deploy concluído com sucesso!"
