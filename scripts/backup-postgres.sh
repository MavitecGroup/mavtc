#!/usr/bin/env bash
# ==============================================================================
# MAVTC - Backup Automático do PostgreSQL (pg_dump + gzip + retenção)
# Uso em cron (ex: todos os dias às 03:00):
#   0 3 * * * /home/vinicius/Workspace/mavtc/scripts/backup-postgres.sh >> /var/log/mavtc-backup.log 2>&1
# ==============================================================================
set -euo pipefail

CONTAINER_NAME="${MAVTC_PG_CONTAINER:-mavtc-postgres}"
PG_USER="${MAVTC_PG_USER:-mavtc}"
PG_DB="${MAVTC_PG_DB:-mavtc_db}"
BACKUP_DIR="${MAVTC_BACKUP_DIR:-$HOME/backups/mavtc}"
RETENTION_DAYS="${MAVTC_BACKUP_RETENTION_DAYS:-14}"

mkdir -p "$BACKUP_DIR"
chmod 700 "$BACKUP_DIR"

TIMESTAMP="$(date '+%Y%m%d-%H%M%S')"
OUT_FILE="${BACKUP_DIR}/mavtc-${TIMESTAMP}.sql.gz"

echo "[$(date '+%Y-%m-%d %H:%M:%S')] Iniciando backup do banco ${PG_DB} (${CONTAINER_NAME})..."
docker exec "$CONTAINER_NAME" pg_dump -U "$PG_USER" -d "$PG_DB" --no-owner --no-acl | gzip -9 > "$OUT_FILE"
chmod 600 "$OUT_FILE"

SIZE="$(du -h "$OUT_FILE" | cut -f1)"
echo "[$(date '+%Y-%m-%d %H:%M:%S')] Backup concluído: ${OUT_FILE} (${SIZE})"

# Remove backups mais antigos que RETENTION_DAYS
find "$BACKUP_DIR" -name 'mavtc-*.sql.gz' -type f -mtime +"$RETENTION_DAYS" -delete
echo "[$(date '+%Y-%m-%d %H:%M:%S')] Retenção aplicada (${RETENTION_DAYS} dias)."
