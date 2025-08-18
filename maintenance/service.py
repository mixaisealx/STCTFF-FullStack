#!/usr/bin/python

import os
import sys
import pymysql
import time


def main():
    db_name = os.getenv('DB_NAME')
    db_user = os.getenv('DB_USER')
    db_password = os.getenv('DB_PASSWORD')
    db_host = os.getenv('DB_HOST')

    while True:
        try:
            connection = pymysql.connect(
                host=db_host,
                port=3306,
                user=db_user,
                password=db_password,
                database=db_name,
                cursorclass=pymysql.cursors.DictCursor
            )

            rem_users = rem_tokens = 0

            with connection.cursor() as cursor:
                cursor.execute("DELETE FROM `users` WHERE expire_date < NOW()")
                rem_users = cursor.rowcount

                cursor.execute("DELETE FROM `tokens` WHERE valid_until < NOW()")
                rem_tokens = cursor.rowcount

            connection.commit()
            connection.close()

            print(f"Cleanup performed: removed {rem_users} users, {rem_tokens} tokens.", file=sys.stderr)

        except pymysql.MySQLError as e:
            print(f"MySQL error: {e}", file=sys.stderr)

        except Exception as e:
            print(f"Unexpected error: {e}", file=sys.stderr)

        # Sleep for 5 hours (24 and 5 a coprime so delete time will slide)
        time.sleep(18000)


if __name__ == '__main__':
    main()
