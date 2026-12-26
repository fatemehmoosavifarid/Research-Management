from django.urls import path
from . import views

urlpatterns = [
    path("list/", views.list_users, name="list_users"),
    path("<int:user_id>/toggle/", views.toggle_user, name="toggle_user"),
]