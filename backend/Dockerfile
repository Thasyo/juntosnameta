FROM node:20-slim

WORKDIR /app

RUN apt-get update && apt-get install -y \
  openssl \
  bash \
  chromium \
  fonts-liberation \
  libnss3 \
  libatk-bridge2.0-0 \
  libxss1 \
  libasound2 \
  libgbm1 \
  && rm -rf /var/lib/apt/lists/*

COPY wait-for-it.sh .
RUN chmod +x wait-for-it.sh

COPY package*.json ./
RUN npm install --legacy-peer-deps

COPY . .

RUN npx prisma generate
RUN npm run build

COPY src/package/assets ./dist/package/assets

EXPOSE 3000

CMD ["sh", "-c", "./wait-for-it.sh db:3306 --timeout=30 --strict -- npx prisma migrate deploy && node dist/main.js"]