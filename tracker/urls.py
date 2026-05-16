from django.urls import path
from . import views

urlpatterns = [
    path("", views.index, name="index"),
    path("api/register", views.register_view, name="register_api"),
    path("api/login", views.login_view, name="login_api"),
    path("api/logout", views.logout_view, name="logout_api"),
    path("api/habits", views.habits_api, name="habits_api"),
    path("api/habits/<int:habit_id>/delete", views.habit_delete_api, name="habit_delete_api"), # مسار الحذف
    path("api/habits/<int:habit_id>/log", views.log_progress_api, name="log_progress_api"),
    
]