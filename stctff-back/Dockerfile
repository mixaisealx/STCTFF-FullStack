FROM python:3.13.1-slim

# .pyc запрет на их создание 
ENV PYTHONDONTWRITEBYTECODE 1

# выводить сообщения с логами и ошибками без буферизации
ENV PYTHONUNBUFFERED 1

RUN apt update && apt upgrade -y && \ 
    apt install -y pkg-config python3-dev default-libmysqlclient-dev build-essential && \ 
    apt clean

COPY requirements.txt ./

RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir -r requirements.txt 

COPY . ./

RUN chmod +x ./entrypoint.sh

EXPOSE 8000

ENTRYPOINT [ "sh", "./entrypoint.sh" ]