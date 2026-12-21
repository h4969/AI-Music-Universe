from django.db import models

# Create your models here.

from django.contrib.auth import get_user_model

User = get_user_model()


class GeneratedMusic(models.Model):

    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('processing', 'Processing'),
        ('completed', 'Completed'),
        ('failed', 'Failed'),
    ]

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='generated_music'
    )

    lyrics = models.TextField()

    language = models.CharField(max_length=50)
    genre = models.CharField(max_length=100)
    mood = models.CharField(max_length=100)

    vocal_style = models.CharField(max_length=50)
    tempo = models.CharField(max_length=50)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='pending'
    )

    audio_file = models.FileField(
        upload_to='generated_music/',
        blank=True,
        null=True
    )

    error_message = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user} - {self.genre} - {self.status}"