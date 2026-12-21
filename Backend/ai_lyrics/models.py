
from django.db import models
from django.contrib.auth.models import User


class Lyrics(models.Model):

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='saved_lyrics'
    )

    song = models.ForeignKey(
        'songs.Song',
        on_delete=models.CASCADE,
        related_name='saved_lyrics',
        null=True,
        blank=True
    )

    title = models.CharField(max_length=200)

    lyrics = models.TextField()

    language = models.CharField(
        max_length=50,
        blank=True,
        null=True
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title
