from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.db import IntegrityError
from django.http import JsonResponse
from django.shortcuts import render
import json
import datetime
from .models import User, Habit, DailyLog

def index(request):
    return render(request, "tracker/index.html", {
        "is_authenticated": request.user.is_authenticated
    })

def register_view(request):
    if request.method == "POST":
        data = json.loads(request.body)
        username = data.get("username")
        email = data.get("email")
        password = data.get("password")
        if not username or not password:
            return JsonResponse({"error": "Missing credentials"}, status=400)
        try:
            user = User.objects.create_user(username=username, email=email, password=password)
            login(request, user)
            return JsonResponse({"message": "User registered successfully"}, status=201)
        except IntegrityError:
            return JsonResponse({"error": "Username already exists"}, status=400)
    return JsonResponse({"error": "Method not allowed"}, status=405)

def login_view(request):
    if request.method == "POST":
        data = json.loads(request.body)
        user = authenticate(request, username=data.get("username"), password=data.get("password"))
        if user is not None:
            login(request, user)
            return JsonResponse({"message": "Logged in successfully"})
        return JsonResponse({"error": "Invalid credentials"}, status=400)
    return JsonResponse({"error": "Method not allowed"}, status=405)

def logout_view(request):
    logout(request)
    return JsonResponse({"message": "Logged out successfully"})

@login_required
def habits_api(request):
    today = datetime.date.today()
    
    if request.method == "GET":
        habits = Habit.objects.filter(user=request.user)
        habits_list = []
        for h in habits:
            today_log = h.logs.filter(date=today).first()
            today_value = today_log.value if today_log else 0.0
            
            habits_list.append({
                "id": h.id,
                "name": h.name,
                "description": h.description,
                "habit_type": h.habit_type,
                "target": h.target,
                "unit": h.unit,
                "streak": h.get_current_streak(),
                "today_value": today_value  
            })
        return JsonResponse(habits_list, safe=False)

    elif request.method == "POST":
        data = json.loads(request.body)
        name = data.get("name")
        habit_type = data.get("habit_type")
        target = data.get("target")
        unit = data.get("unit", "")
        description = data.get("description", "")

        if not name or not habit_type or not target:
            return JsonResponse({"error": "Missing required fields"}, status=400)

        habit = Habit.objects.create(
            user=request.user, name=name, habit_type=habit_type,
            target=float(target), unit=unit, description=description
        )
        return JsonResponse({"message": "Habit created successfully", "id": habit.id}, status=201)
        
    return JsonResponse({"error": "Method not allowed"}, status=405)

@login_required
def habit_delete_api(request, habit_id):
    if request.method == "DELETE":
        try:
            habit = Habit.objects.get(id=habit_id, user=request.user)
            habit.delete()
            return JsonResponse({"message": "Habit deleted successfully"})
        except Habit.DoesNotExist:
            return JsonResponse({"error": "Habit not found"}, status=404)
    return JsonResponse({"error": "Method not allowed"}, status=405)

@login_required
def log_progress_api(request, habit_id):
    if request.method == "POST":
        try:
            habit = Habit.objects.get(id=habit_id, user=request.user)
            today = datetime.date.today()
            log, created = DailyLog.objects.get_or_create(habit=habit, date=today, defaults={'value': 0})
            
            if habit.habit_type == 'boolean':
                log.value = habit.target
            else:
                data = json.loads(request.body) if request.body else {}
                increment = float(data.get("value", 1))
                log.value += increment
                
            log.save()
            return JsonResponse({"message": "Progress logged!", "today_value": log.value})
        except Habit.DoesNotExist:
            return JsonResponse({"error": "Habit not found"}, status=404)
    return JsonResponse({"error": "Method not allowed"}, status=405)