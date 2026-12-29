from django.db import models

class students(models.Model):
    name=models.CharField(max_length=50)
    roll_no=models.CharField(max_length=30,unique=True)
    email=models.EmailField()
    year=models.IntegerField()
    department=models.CharField(max_length=40)
    marks=models.FloatField()
