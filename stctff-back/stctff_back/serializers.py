from rest_framework import serializers
from .models import User, AccessToken, RemovedUser

import re

username_checker = re.compile(r"^[0-9a-zA-Z#$%&'()*+\-./\\:<=>\[\]^_{|}~]{4,64}$")
password_checker = re.compile(r"^[0-9a-zA-Z+/=]{16,32}$")

class UserRegistrationSerializer(serializers.ModelSerializer):
    def validate(self, data):
        if not username_checker.match(data['username']):
            raise serializers.ValidationError("'username' must not contain unallowed characters")
        
        if not password_checker.match(data['password_hash']):
            raise serializers.ValidationError("'password_hash' must contain 32 allowed characters")

        return data

    class Meta:
        model = User
        fields = ["username", "password_hash", "expire_date", "task"]

class UserRemovalSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        exclude = ["id"]

class RemovedUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = RemovedUser
        exclude = ["id"]

class TokenSerializer(serializers.ModelSerializer):
    class Meta:
        model = AccessToken
        fields = ["token", "user", "valid_until"]