#!/bin/bash
# Setup inicial para VPS Ubuntu 22.04 (Hostinger KVM2 recomendado)
# Execute como root: bash setup-vps.sh SEU_DOMINIO
# Exemplo: bash setup-vps.sh juntosnameta.com.br

set -e

DOMAIN=${1:?"Uso: bash setup-vps.sh SEU_DOMINIO"}

echo "==> [1/6] Atualizando sistema..."
apt-get update && apt-get upgrade -y

echo "==> [2/6] Instalando Docker..."
apt-get install -y ca-certificates curl gnupg
install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /etc/apt/keyrings/docker.gpg
chmod a+r /etc/apt/keyrings/docker.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] \
  https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" \
  > /etc/apt/sources.list.d/docker.list
apt-get update
apt-get install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin

echo "==> [3/6] Instalando Nginx..."
apt-get install -y nginx

echo "==> [4/6] Instalando Certbot (Let's Encrypt)..."
snap install --classic certbot
ln -sf /snap/bin/certbot /usr/bin/certbot

echo "==> [5/6] Configurando firewall (UFW)..."
ufw allow 22
ufw allow 80
ufw allow 443
ufw --force enable

echo "==> [6/6] Configurando Nginx para $DOMAIN..."
# Copia o template e substitui o domínio
cp /root/juntosnameta/deploy/nginx.conf /etc/nginx/sites-available/juntosnameta
sed -i "s/YOUR_DOMAIN/$DOMAIN/g" /etc/nginx/sites-available/juntosnameta
ln -sf /etc/nginx/sites-available/juntosnameta /etc/nginx/sites-enabled/juntosnameta
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl reload nginx

echo ""
echo "✔ Setup base concluído."
echo ""
echo "Próximos passos manuais:"
echo "  1. Certifique-se que o DNS do domínio $DOMAIN aponta para o IP deste VPS."
echo "  2. Execute: certbot --nginx -d $DOMAIN -d www.$DOMAIN"
echo "  3. Crie os arquivos de ambiente:"
echo "     - /root/juntosnameta/backend/.env   (variáveis do backend)"
echo "     - /root/juntosnameta/.env           (DB_NAME, DB_USER, DB_PASSWORD)"
echo "  4. Execute: cd /root/juntosnameta && docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d --build"
echo ""
echo "  Variáveis obrigatórias no backend/.env para produção:"
echo "    DATABASE_URL=mysql://DB_USER:DB_PASSWORD@db:3306/DB_NAME"
echo "    JWT_SECRET=<string longa e aleatória>"
echo "    JWT_EXPIRATION=24h"
echo "    STRIPE_SECRET_KEY=sk_live_..."
echo "    STRIPE_WEBHOOK_SECRET=whsec_..."
echo "    MAIL_HOST=smtp.gmail.com"
echo "    MAIL_PORT=465"
echo "    MAIL_USER=<email>"
echo "    MAIL_PASS=<app password>"
echo "    PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium"
echo "    ALLOWED_ORIGINS=https://$DOMAIN"
echo "    APP_URL=https://$DOMAIN"
