from django.db import models

# Create your models here.
from django.contrib.auth.models import User
from songs.models import Song


class Playlist(models.Model):

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='playlists'
    )

    name = models.CharField(max_length=150)

    description = models.TextField(blank=True)

    songs = models.ManyToManyField(
        Song,
        blank=True,
        related_name='playlists'
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name