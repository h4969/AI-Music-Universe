from django.db import models
from django.contrib.auth.models import User
from songs.models import Song



class ListeningHistory(models.Model):

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='listening_history'
    )

    song = models.ForeignKey(
        Song,
        on_delete=models.CASCADE,
        related_name='listening_history'
    )

    played_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.song.title}"