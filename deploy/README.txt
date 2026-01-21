========================================
  ИНСТРУКЦИЯ ПО УСТАНОВКЕ КАЛЬКУЛЯТОРА
  на Beget VPS (Ubuntu/Debian)
========================================

БЫСТРЫЙ СТАРТ:
--------------

1. Загрузите весь проект на сервер (через SFTP или Git)

2. Перейдите в папку проекта:
   cd /путь/к/проекту

3. Запустите установку системных пакетов (от root):
   bash deploy/setup.sh

4. База данных PostgreSQL:

   ВАРИАНТ А - Если нужно создать новую базу:
   sudo -u postgres psql -c "CREATE USER calcuser WITH PASSWORD 'ваш_пароль';"
   sudo -u postgres psql -c "CREATE DATABASE calculator OWNER calcuser;"

   ВАРИАНТ Б - Если база уже есть:
   Пропустите этот шаг и сразу укажите данные вашей базы в .env

5. Настройте переменные окружения:
   cp deploy/.env.example .env
   nano .env
   (укажите ваш пароль от БД)

6. Запустите деплой:
   bash deploy/deploy.sh

7. (Опционально) Настройте домен:
   - Отредактируйте deploy/nginx.conf (укажите ваш домен)
   - cp deploy/nginx.conf /etc/nginx/sites-available/calculator
   - ln -s /etc/nginx/sites-available/calculator /etc/nginx/sites-enabled/
   - nginx -t && systemctl restart nginx


ПОЛЕЗНЫЕ КОМАНДЫ:
-----------------

Посмотреть статус приложения:
   pm2 status

Посмотреть логи:
   pm2 logs calculator

Перезапустить приложение:
   pm2 restart calculator

Остановить приложение:
   pm2 stop calculator


ТРЕБОВАНИЯ:
-----------
- Ubuntu 20.04+ или Debian 10+
- Минимум 512 MB RAM
- Root доступ к серверу
