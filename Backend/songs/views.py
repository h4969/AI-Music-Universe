from django.shortcuts import render

# Create your views here.
from django.db import transaction
from django.db.models import F, Q

from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from history.models import ListeningHistory
from song_likes.models import SongLike

from .models import Song
from .serializers import SongSerializer
from .pagination import SongPagination

class SongListCreateView(generics.ListCreateAPIView):

    serializer_class = SongSerializer

    permission_classes = [IsAuthenticated]
    pagination_class = SongPagination
    def get_queryset(self):

        queryset = Song.objects.filter(
            user=self.request.user
        )

        search = self.request.query_params.get('search')

        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) |
                Q(artist__icontains=search)
            )
        genre = self.request.query_params.get('genre')

        if genre:
            queryset = queryset.filter(
                genre__iexact=genre
            )
        language = self.request.query_params.get('language')

        if language:
            queryset = queryset.filter(
                language__iexact=language
            )
        
        return queryset

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
class SongDetailView(generics.RetrieveUpdateDestroyAPIView):

    serializer_class = SongSerializer

    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Song.objects.filter(user=self.request.user)


class SongPlayCountView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request, pk):

        song = Song.objects.filter(id=pk).first()

        if not song:
            return Response(
                {"detail": "Song not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        with transaction.atomic():

            Song.objects.filter(id=pk).update(
                play_count=F('play_count') + 1
            )

            ListeningHistory.objects.create(
                user=request.user,
                song=song
            )

            song.refresh_from_db()

        return Response({
            "message": "Song play count and listening history updated.",
            "song_id": song.id,
            "song_title": song.title,
            "play_count": song.play_count
        }, status=status.HTTP_200_OK)

class SongStatisticsView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):

        song = Song.objects.filter(
            id=pk,
            user=request.user
        ).first()

        if not song:
            return Response(
                {"detail": "Song not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        return Response({
            "song_id": song.id,
            "song_title": song.title,
            "artist": song.artist,
            "likes_count": song.likes_count,
            "play_count": song.play_count
        }, status=status.HTTP_200_OK)
        
class PublicSongListView(generics.ListAPIView):

    serializer_class = SongSerializer
    permission_classes = [IsAuthenticated]
    pagination_class = SongPagination
    def get_queryset(self):

        queryset = Song.objects.all()

        search = self.request.query_params.get('search')

        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) |
                Q(artist__icontains=search)
            )

        genre = self.request.query_params.get('genre')

        if genre:
            queryset = queryset.filter(
                genre__iexact=genre
            )

        language = self.request.query_params.get('language')

        if language:
            queryset = queryset.filter(
                language__iexact=language
            )

        return queryset
    


class PopularSongListView(generics.ListAPIView):

    serializer_class = SongSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        return Song.objects.all().order_by(
            '-likes_count',
            '-created_at'
        )


class MostPlayedSongListView(generics.ListAPIView):

    serializer_class = SongSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        return Song.objects.all().order_by(
            '-play_count',
            '-created_at'
        )

        
class PublicSongDetailView(generics.RetrieveAPIView):

    serializer_class = SongSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Song.objects.all()
    
class RecommendedSongListView(generics.ListAPIView):

    serializer_class = SongSerializer
    permission_classes = [IsAuthenticated]
    pagination_class = SongPagination
    def get_queryset(self):

        user = self.request.user

        # Get genres from songs liked by this user
        liked_genres = SongLike.objects.filter(
            user=user
        ).values_list(
            'song__genre',
            flat=True
        ).distinct()

        # Get IDs of songs already liked by this user
        liked_song_ids = SongLike.objects.filter(
            user=user
        ).values_list(
            'song_id',
            flat=True
        )

        # Recommend songs from liked genres
        queryset = Song.objects.filter(
            genre__in=liked_genres
        ).exclude(
            id__in=liked_song_ids
        ).exclude(
            user=user
        ).order_by('-likes_count', '-created_at')

        return queryset