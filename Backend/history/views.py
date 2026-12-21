from django.shortcuts import render

# Create your views here.
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from .models import ListeningHistory
from .serializers import ListeningHistorySerializer
from songs.models import Song
from django.shortcuts import get_object_or_404

class ListeningHistoryListCreateView(generics.ListCreateAPIView):

    serializer_class = ListeningHistorySerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return ListeningHistory.objects.filter(
            user=self.request.user
        ).select_related('song').order_by('-played_at')

    def perform_create(self, serializer):

        song_id = self.request.data.get('song')

        song = get_object_or_404(
        Song,
        id=song_id
    )
        serializer.save(
            user=self.request.user,
            song=song
        )


class ListeningHistoryDetailView(generics.DestroyAPIView):

    serializer_class = ListeningHistorySerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return ListeningHistory.objects.filter(
            user=self.request.user
        )