#!/bin/bash

echo "=== Установка калькулятора на Beget VPS ==="

# Обновление системы
apt-get update && apt-get upgrade -y

# Установка Node.js 20
echo "Установка Node.js..."
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt-get install -y nodejs

# Установка PostgreSQL
echo "Установка PostgreSQL..."
apt-get install -y postgresql postgresql-contrib

# Установка Nginx
echo "Установка Nginx..."
apt-get install -y nginx

# Установка PM2
echo "Установка PM2..."
npm install -g pm2

echo ""
echo "=== Базовые пакеты установлены ==="
echo ""
echo "Теперь выполните следующие шаги:"
echo ""
echo "1. Создайте базу данных (замените YOUR_PASSWORD на свой пароль):"
echo "   sudo -u postgres psql -c \"CREATE USER calcuser WITH PASSWORD 'YOUR_PASSWORD';\""
echo "   sudo -u postgres psql -c \"CREATE DATABASE calculator OWNER calcuser;\""
echo ""
echo "2. Скопируйте .env.example в .env и укажите пароль:"
echo "   cp .env.example .env"
echo "   nano .env"
echo ""
echo "3. Запустите скрипт deploy.sh для установки приложения"
