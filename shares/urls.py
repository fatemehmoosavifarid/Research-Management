from django.urls import path
from . import views

urlpatterns = [
    path("create/", views.create_share, name="create_share"),
    path("list/", views.list_shares, name="list_shares"),
]