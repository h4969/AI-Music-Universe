
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import ValidationError
from django.db.models import F
from django.shortcuts import get_object_or_404
from django.db import transaction
from .models import SongLike
from .serializers import SongLikeSerializer
from songs.models import Song


class SongLikeListCreateView(generics.ListCreateAPIView):

    serializer_class = SongLikeSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return SongLike.objects.filter(
            user=self.request.user
        ).select_related('song')

    @transaction.atomic
    def perform_create(self, serializer):

        song_id = self.request.data.get('song')

        song = get_object_or_404(
            Song,
            id=song_id
        )

        if SongLike.objects.filter(
            user=self.request.user,
            song=song
        ).exists():

            raise ValidationError(
                {"detail": "You have already liked this song."}
            )

        serializer.save(
            user=self.request.user,
            song=song
        )

        Song.objects.filter(id=song.id).update(
            likes_count=F('likes_count') + 1
        )


class SongLikeDetailView(generics.DestroyAPIView):

    serializer_class = SongLikeSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return SongLike.objects.filter(
            user=self.request.user
        )

    @transaction.atomic
    def perform_destroy(self, instance):

        song_id = instance.song_id

        instance.delete()

        Song.objects.filter(id=song_id).update(
            likes_count=F('likes_count') - 1
        )
