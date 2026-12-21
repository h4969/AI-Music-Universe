
from rest_framework import serializers
from .models import SongLike


class SongLikeSerializer(serializers.ModelSerializer):

    song_title = serializers.CharField(
        source='song.title',
        read_only=True
    )

    song_artist = serializers.CharField(
        source='song.artist',
        read_only=True
    )

    class Meta:
        model = SongLike

        fields = [
            'id',
            'song',
            'song_title',
            'song_artist',
            'created_at'
        ]

        read_only_fields = [
            'id',
            'created_at'
        ]
