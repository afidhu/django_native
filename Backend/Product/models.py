from django.db import models

# Create your models here.

class Category(models.Model):
    catg_name=models.CharField(max_length=20, null=False, blank=False)
    created = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.catg_name
    
class Products(models.Model):
    product_name=models.CharField(max_length=20, null=False, blank=False)
    category =models.ForeignKey(Category, on_delete=models.SET_NULL, null=True)
    price =models.IntegerField()
    image =models.ImageField(upload_to='image/')
    addedDate=models.DateField(auto_now_add=True)
    
    def __str__(self):
        return self.product_name
    
    