#!/bin/sh

python manage.py migrate --noinput

python manage.py loaddata db_dump.json

gunicorn stctff.wsgi:application --bind 0.0.0.0:8000