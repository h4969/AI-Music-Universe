from django.db import models

# Create your models here.
from django.contrib.auth.models import User
from songs.models import Song


class Favorite(models.Model):

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='favorites'
    )

    song = models.ForeignKey(
        Song,
        on_delete=models.CASCADE,
        related_name='favorited_by'
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['user', 'song'],
                name='unique_user_favorite_song'
            )
        ]

    def __str__(self):
        return f"{self.user.username} - {self.song.title}"