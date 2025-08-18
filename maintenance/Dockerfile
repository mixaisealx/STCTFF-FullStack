FROM python:3.13.1-alpine3.21

ENV PYTHONDONTWRITEBYTECODE 1

RUN pip install --no-cache-dir pymysql==1.1.1 cryptography==44.0.0

COPY ./service.py ./

ENTRYPOINT [ "python", "./service.py" ]