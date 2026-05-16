from django.contrib.auth.models import AbstractUser
from django.db import models
import datetime

class User(AbstractUser):
    pass

class Habit(models.Model):
    HABIT_TYPES = [
        ('boolean', 'Yes/No'),      
        ('numeric', 'Numeric'),    
        ('duration', 'Duration'),  
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="habits")
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True, null=True)
    habit_type = models.CharField(max_length=10, choices=HABIT_TYPES)
    target = models.FloatField(help_text="Goal per day (e.g., 1 for boolean, 3000 for ml, 60 for minutes)")
    unit = models.CharField(max_length=20, blank=True, null=True, help_text="e.g., ml, minutes, pages")
    created_at = models.DateField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} ({self.user.username})"

    def get_current_streak(self):
        
        logs = self.logs.filter(value__gte=self.target).order_by('-date')
        if not logs.exists():
            return 0
            
        today = datetime.date.today()
        yesterday = today - datetime.timedelta(days=1)
        
        latest_date = logs.first().date
        if latest_date != today and latest_date != yesterday:
            return 0
            
        streak = 0
        current_date = latest_date
        
        for log in logs:
            if log.date == current_date:
                streak += 1
                current_date -= datetime.timedelta(days=1)
            elif log.date < current_date:
                break 
        return streak

class DailyLog(models.Model):
    habit = models.ForeignKey(Habit, on_delete=models.CASCADE, related_name="logs")
    date = models.DateField()
    value = models.FloatField(help_text="The progress made today")

    class Meta:
        
        unique_together = ['habit', 'date']
        ordering = ['-date']

    def __str__(self):
        return f"{self.habit.name} - {self.date}: {self.value}"