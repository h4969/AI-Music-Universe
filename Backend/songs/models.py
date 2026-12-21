from django.db import models

# Create your models here.

from django.contrib.auth.models import User


class Song(models.Model):

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='songs'
    )

    title = models.CharField(max_length=200)

    artist = models.CharField(max_length=150)

    genre = models.CharField(max_length=100)

    language = models.CharField(max_length=50)

    description = models.TextField(blank=True)

    audio_file = models.FileField(
        upload_to='songs/',
        blank=True,
        null=True
    )

    created_at = models.DateTimeField(auto_now_add=True)

    likes_count = models.PositiveIntegerField(default=0)

    play_count = models.PositiveIntegerField(default=0)

    def __str__(self):
        return self.title



