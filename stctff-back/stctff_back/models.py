from django.db import models
from django.conf import settings
import hashlib

class Task(models.Model):
    task_text = models.JSONField()
    task_solution = models.TextField(blank=True)

    class Meta:
        db_table = "tasks"

class User(models.Model):
    username = models.CharField(max_length=64, unique=True)
    password_hash = models.CharField(max_length=32)
    registration_datetime = models.DateTimeField(auto_now_add=True)
    last_login_datetime = models.DateTimeField(null=True)
    expire_date = models.DateField()
    task = models.ForeignKey(Task, on_delete=models.RESTRICT)
    task_solving_attempts_count = models.IntegerField(default=0)
    task_solving_datetime = models.DateTimeField(null=True)

    class Meta:
        db_table = "users"

class AccessToken(models.Model):
    token = models.CharField(max_length=64, primary_key=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    valid_until = models.DateField()

    def generate(time: int):
        src = settings.SECRET_KEY+'.'+str(time)
        return hashlib.sha256(src.encode('ascii')).hexdigest()
    
    class Meta:
        db_table = "tokens"

class RemovedUser(models.Model):
    username = models.CharField(max_length=64)
    password_hash = models.CharField(max_length=32)
    registration_datetime = models.DateTimeField()
    last_login_datetime = models.DateTimeField(null=True)
    expire_date = models.DateField()
    removal_datetime = models.DateTimeField()
    task = models.ForeignKey(Task, on_delete=models.CASCADE)
    task_solving_attempts_count = models.IntegerField()
    task_solving_datetime = models.DateTimeField(null=True)
    
    class Meta:
        db_table = "users_removed"
