from rest_framework import serializers
from .models import ListeningHistory


class ListeningHistorySerializer(serializers.ModelSerializer):
    song_title=serializers.CharField(source='song.title',read_only=True)
    
    song_artist = serializers.CharField(
        source='song.artist',
        read_only=True
    )

    class Meta:
        model = ListeningHistory

        fields = [
            'id',
            'song',
            'song_title',
            'song_artist',
            'played_at'
        ]

        read_only_fields = [
            'id',
            'played_at'
        ]