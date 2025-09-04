from django.urls import path
from.views import ProductsViewList, CategoryViewList, SearchProduct, ProductsDetail
from.import views
urlpatterns = [
    path('category/', CategoryViewList.as_view() ),
    path('products/', ProductsViewList.as_view() ),
     path('product_detail/<int:pk>/', ProductsDetail.as_view() ),
    path('product_search/<str:search>/',SearchProduct.as_view() )
]
