#!/bin/bash

echo "=== Деплой калькулятора ==="

# Проверка .env файла
if [ ! -f ".env" ]; then
    echo "Ошибка: Создайте файл .env из .env.example и укажите данные БД"
    exit 1
fi

# Загрузка переменных окружения
export $(cat .env | xargs)

# Установка зависимостей
echo "Установка зависимостей..."
npm install

# Сборка фронтенда
echo "Сборка приложения..."
npm run build

# Применение схемы БД
echo "Создание таблиц в БД..."
npm run db:push

# Остановка старого процесса (если есть)
pm2 delete calculator 2>/dev/null

# Запуск приложения
echo "Запуск приложения..."
pm2 start npm --name "calculator" -- start

# Автозапуск при перезагрузке
pm2 startup
pm2 save

echo ""
echo "=== Готово! ==="
echo "Приложение запущено на порту 5000"
echo ""
echo "Для настройки домена скопируйте nginx.conf:"
echo "  cp deploy/nginx.conf /etc/nginx/sites-available/calculator"
echo "  ln -s /etc/nginx/sites-available/calculator /etc/nginx/sites-enabled/"
echo "  nginx -t && systemctl restart nginx"
