from django.shortcuts import render

# Create your views here.
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated

from .models import Playlist
from .serializers import PlaylistSerializer
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404
from songs.models import Song

class PlaylistListCreateView(generics.ListCreateAPIView):

    serializer_class = PlaylistSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Playlist.objects.filter(
            user=self.request.user
        ).prefetch_related('songs')

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
        
class PlaylistDetailView(generics.RetrieveUpdateDestroyAPIView):

    serializer_class = PlaylistSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Playlist.objects.filter(
            user=self.request.user
        ).prefetch_related('songs')
        
        
class PlaylistAddSongView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request, playlist_id):

        playlist = get_object_or_404(
            Playlist,
            id=playlist_id,
            user=request.user
        )

        song_id = request.data.get('song_id')

        song = get_object_or_404(
            Song,
            id=song_id
        )

        if playlist.songs.filter(id=song.id).exists():
            return Response(
                {"message": "Song already exists in this playlist"},
                status=status.HTTP_400_BAD_REQUEST
            )

        playlist.songs.add(song)

        return Response(
            {"message": "Song added to playlist successfully"},
            status=status.HTTP_200_OK
        )


class PlaylistRemoveSongView(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request, playlist_id, song_id):

        playlist = get_object_or_404(
            Playlist,
            id=playlist_id,
            user=request.user
        )

        song = get_object_or_404(
            Song,
            id=song_id,
            user=request.user
        )

        if not playlist.songs.filter(id=song.id).exists():
            return Response(
                {"message": "Song is not in this playlist"},
                status=status.HTTP_404_NOT_FOUND
            )

        playlist.songs.remove(song)

        return Response(
            {"message": "Song removed from playlist successfully"},
            status=status.HTTP_200_OK
        )