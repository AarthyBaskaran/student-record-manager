#from django.shortcuts import response
from .models import students
from django.views.generic import CreateView,TemplateView,ListView,UpdateView,DeleteView
from django.urls import reverse_lazy
from rest_framework import viewsets
from .serializers import StudentSerializer

class register(CreateView):
    model=students
    fields='__all__'
    template_name='std_register.html'
    success_url= reverse_lazy('success')

class Success_page(TemplateView):
    template_name='success.html'

class Stu_list(ListView):
    model=students
    template_name='stu_list.html'
    context_object_name='students'

class Stu_update(UpdateView):
    model=students
    fields='__all__'
    template_name='stu_update.html'
    context_object_name='student'
    pk_url_kwarg = 'id'
    success_url=reverse_lazy('view')

class Stu_delete(DeleteView):
    model=students
    template_name='stu_delete.html'
    context_object_name='student'
    pk_url_kwarg = 'id'
    success_url=reverse_lazy('view')

class StudentViewSet(viewsets.ModelViewSet):
    queryset = students.objects.all()
    serializer_class = StudentSerializer








