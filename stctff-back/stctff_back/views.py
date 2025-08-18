from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from datetime import datetime,timedelta
import hashlib
import base64
from .utils import SeededPseudoRandomGen

from .models import Task, User, AccessToken

from .serializers import UserRegistrationSerializer, UserRemovalSerializer, RemovedUserSerializer, TokenSerializer


class api_doRegister(APIView):
    def get(self, request):
        return Response("GET is not supported in that API call.", status=status.HTTP_405_METHOD_NOT_ALLOWED)

    def post(self, request):
        tasks_count = Task.objects.count()

        task_offset = SeededPseudoRandomGen(request.data.get('username'), 0, tasks_count)
        task = Task.objects.all()[task_offset:task_offset+1]
        tomorrow = (datetime.today() + timedelta(days=1)).date()
        password_hash = base64.b64encode(hashlib.sha1(request.data.get('password_hash').encode('utf-8')).digest()).decode()
        record = {
            'username': request.data.get('username'), 
            'password_hash': password_hash, 
            'expire_date': tomorrow,
            'task': task
        }
        serializer = UserRegistrationSerializer(data=record)
        if serializer.is_valid():
            serializer.save()
            return Response({ 'status':'success' }, status=status.HTTP_201_CREATED)
        return Response({ 'status':'fail' }, status=status.HTTP_200_OK)


class api_doLogin(APIView):
    def get(self, request):
        return Response("GET is not supported in that API call.", status=status.HTTP_405_METHOD_NOT_ALLOWED)

    def post(self, request):
        password_hsh = base64.b64encode(hashlib.sha1(request.data.get('password_hash').encode('utf-8')).digest()).decode()
        user = User.objects.filter(username=request.data.get('username'), password_hash=password_hsh).first()
        if user:
            user.last_login_datetime = datetime.now()
            user.save(update_fields=['last_login_datetime'])

            token = AccessToken.generate(datetime.now().timestamp()).lower()
            valid_until = (datetime.today() + timedelta(days=3)).date()
            
            record = {
                'token': token, 
                'user': user.id, 
                'valid_until': valid_until,
            }
            serializer = TokenSerializer(data=record)
            if serializer.is_valid():
                serializer.save()
                expires_in = (user.expire_date - user.last_login_datetime.date()).days
                return Response({ 'status':'success', 'expires': expires_in, 'token':token }, status=status.HTTP_200_OK)
            
        return Response({ 'status':'fail' }, status=status.HTTP_200_OK)

class api_doLogout(APIView):
    def get(self, request):
        tokenct = request.headers['Authorization'].split(' ')
        if len(tokenct) == 2 and tokenct[0].lower() == 'bearer':
            AccessToken.objects.filter(token=tokenct[1].lower()).delete()
            return Response(status=status.HTTP_200_OK)
        return Response(status=status.HTTP_400_BAD_REQUEST)

    def post(self, request):
        return Response("POST is not supported in that API call.", status=status.HTTP_405_METHOD_NOT_ALLOWED)
    
class api_doRemove(APIView):
    def get(self, request):
        tokenct = request.headers['Authorization'].split(' ')
        if len(tokenct) == 2 and tokenct[0].lower() == 'bearer':
            token = AccessToken.objects.filter(token=tokenct[1].lower()).first()
            if token:
                usser = UserRemovalSerializer(token.user).data
                usser['removal_datetime'] = datetime.now()
                serializer = RemovedUserSerializer(data=usser)
                serializer.is_valid() # Not necessary (data is valid), but required by rest-framework to be done before saving
                serializer.save()

                token.user.delete()
                return Response({ 'status':'success' }, status=status.HTTP_200_OK)
            return Response({ 'status':'fail' }, status=status.HTTP_200_OK)
        return Response(status=status.HTTP_400_BAD_REQUEST)

    def post(self, request):
        return Response("POST is not supported in that API call.", status=status.HTTP_405_METHOD_NOT_ALLOWED)
    
class api_doProlongate(APIView):
    def get(self, request):
        tokenct = request.headers['Authorization'].split(' ')
        if len(tokenct) == 2 and tokenct[0].lower() == 'bearer':
            token = AccessToken.objects.filter(token=tokenct[1].lower()).first()
            if token:
                if (token.user.expire_date - datetime.today().date()).days < 30:
                    token.user.expire_date = (datetime.today() + timedelta(days=30)).date()
                    token.user.save(update_fields=['expire_date'])
                    return Response({ 'status':'success' }, status=status.HTTP_200_OK)
            return Response({ 'status':'fail' }, status=status.HTTP_200_OK)
        return Response(status=status.HTTP_400_BAD_REQUEST)

    def post(self, request):
        return Response("POST is not supported in that API call.", status=status.HTTP_405_METHOD_NOT_ALLOWED)
    
class api_getTask(APIView):
    def get(self, request):
        tokenct = request.headers['Authorization'].split(' ')
        if len(tokenct) == 2 and tokenct[0].lower() == 'bearer':
            token = AccessToken.objects.filter(token=tokenct[1].lower()).first()
            if token:
                solution = None
                if token.user.task_solving_datetime != None:
                    solution = token.user.task.task_solution
                return Response({ 'status':'success', 'task': token.user.task.task_text['content'], 'solution': solution }, status=status.HTTP_200_OK)
            return Response({ 'status':'fail' }, status=status.HTTP_200_OK)
        return Response(status=status.HTTP_400_BAD_REQUEST)

    def post(self, request):
        return Response("POST is not supported in that API call.", status=status.HTTP_405_METHOD_NOT_ALLOWED)
    
class api_submitSolution(APIView):
    def get(self, request):
        return Response("GET is not supported in that API call.", status=status.HTTP_405_METHOD_NOT_ALLOWED)

    def post(self, request):
        tokenct = request.headers['Authorization'].split(' ')
        if len(tokenct) == 2 and tokenct[0].lower() == 'bearer':
            token = AccessToken.objects.filter(token=tokenct[1].lower()).first()
            if token and token.user.task_solving_datetime == None:
                solution = request.data.get('solution')
                token.user.task_solving_attempts_count += 1
                solved = False
                if solution == token.user.task.task_solution:
                    solved = True
                    token.user.task_solving_datetime = datetime.now()
                    token.user.save(update_fields=['task_solving_datetime', 'task_solving_attempts_count'])
                else:
                    token.user.save(update_fields=['task_solving_attempts_count'])
                return Response({ 'status':'success', 'solved':solved }, status=status.HTTP_200_OK)
            return Response({ 'status':'fail' }, status=status.HTTP_200_OK)
        return Response(status=status.HTTP_400_BAD_REQUEST)
        