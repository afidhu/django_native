from django.shortcuts import render
from rest_framework import generics, response
from.models import Products,Category
from rest_framework.views import APIView
from django.http import JsonResponse
from.serializer import ProductSerializer, CategorySerializer, ProductSearchSerializer, ProductSDetailSerializer
# Create your views here.

class CategoryViewList(generics.ListCreateAPIView):
    queryset =Category.objects.all().order_by('-created')
    serializer_class =CategorySerializer

class ProductsViewList(generics.ListCreateAPIView):
    queryset =Products.objects.all().order_by('-addedDate')
    serializer_class =ProductSerializer
    
    

class ProductsDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset =Products.objects.all()
    serializer_class =ProductSDetailSerializer    


class SearchProduct(APIView):
    def get(self, *args,**kwargs):
        query=self.kwargs['search']
        getpro =Products.objects.filter(product_name__icontains=query)
        serialized_products=ProductSearchSerializer(getpro,many=True)
        return JsonResponse({'products': serialized_products.data})
    
    
