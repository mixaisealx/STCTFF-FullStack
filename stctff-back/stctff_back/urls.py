from django.urls import path
from .views import api_doRegister, api_doLogin, api_doLogout, api_doRemove, api_doProlongate, api_getTask, api_submitSolution

urlpatterns = [
    path('register/', api_doRegister.as_view()),
    path('login/', api_doLogin.as_view()),
    path('logout/', api_doLogout.as_view()),
    path('remove/', api_doRemove.as_view()),
    path('prolongate/', api_doProlongate.as_view()),
    path('task/', api_getTask.as_view()),
    path('submit/', api_submitSolution.as_view()),
]