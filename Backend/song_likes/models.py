
from django.db import models
from django.contrib.auth.models import User
from songs.models import Song


class SongLike(models.Model):

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='song_likes'
    )

    song = models.ForeignKey(
        Song,
        on_delete=models.CASCADE,
        related_name='likes'
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['user', 'song'],
                name='unique_user_song_like'
            )
        ]

    def __str__(self):
        return f"{self.user.username} likes {self.song.title}"
