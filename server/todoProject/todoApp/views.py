from django.shortcuts import render
from rest_framework.viewsets import ModelViewSet
from rest_framework.response import Response
from django.contrib.auth.models import User
from todoApp.serializers import UserSerializer
from todoApp.models import Todo
from todoApp.serializers import TodoSerializer
from rest_framework import authentication,permissions

# Create your views here.

class UserView(ModelViewSet):
    queryset=User.objects.all()
    serializer_class=UserSerializer

    def create(self,request,**kwargs):
        serializer=UserSerializer(data=request.data)
        if serializer.is_valid():
            User.objects.create_user(**serializer.validated_data)
            return Response(data=serializer.data)
        
class TodoView(ModelViewSet):
    serializer_class=TodoSerializer
    queryset=Todo.objects.all()
    # authentication_classes=[authentication.BasicAuthentication]
    authentication_classes=[authentication.TokenAuthentication]
    permission_classes=[permissions.IsAuthenticated]

    def create(self,request,*args,**kwargs):
        serializer=TodoSerializer(data=request.data)
        print(request.user)
        if serializer.is_valid():
            Todo.objects.create(**serializer.validated_data,user=request.user)
            return Response(data=serializer.data)
        
    def list(self,request,*args,**kwargs):
            todos=Todo.objects.filter(user=request.user)
            serializer=TodoSerializer(todos,many=True)
            return Response(data=serializer.data)
