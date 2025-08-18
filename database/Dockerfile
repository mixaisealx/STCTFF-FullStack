FROM mariadb:11.6

COPY ./initdb.d /docker-entrypoint-initdb.d

RUN chmod -R 777 /docker-entrypoint-initdb.d/

EXPOSE 3306

CMD [ "docker-entrypoint.sh", "--default-authentication-plugin=mysql_native_password" ]
