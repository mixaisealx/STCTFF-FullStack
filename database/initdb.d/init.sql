CREATE DATABASE IF NOT EXISTS django_db;
CREATE USER 'django' IDENTIFIED BY 'my_django_password';
GRANT ALL ON django_db.* TO 'django';

CREATE USER 'dj_maintain' IDENTIFIED BY 'dj_maintain_password';
GRANT ALL ON django_db.* TO 'dj_maintain';

FLUSH PRIVILEGES;
