from django.urls import path
from .views import*



urlpatterns = [
    path('register',register.as_view(),name='register'),
    path('success',Success_page.as_view(),name='success'),
    path('view',Stu_list.as_view(),name='view'),
    path('update/<int:id>',Stu_update.as_view(),name='update'),
    path('delete/<int:id>',Stu_delete.as_view(),name='delete'),
]
