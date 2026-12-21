
from rest_framework import serializers
from .models import Song


class SongSerializer(serializers.ModelSerializer):
    def validate_audio_file(self, value):

        if value is None:
            return value

        allowed_extensions = ['.mp3', '.wav', '.ogg']
        extension = value.name.lower().rsplit('.', 1)[-1]

        if f'.{extension}' not in allowed_extensions:
            raise serializers.ValidationError(
                "Only MP3, WAV and OGG audio files are allowed."
            )

        max_size = 10 * 1024 * 1024

        if value.size > max_size:
            raise serializers.ValidationError(
                "Audio file size must not exceed 10 MB."
            )

        return value
    def validate_title(self, value):

        if not value.strip():
            raise serializers.ValidationError(
                "Song title cannot be empty."
            )

        return value 
    def validate_artist(self, value):

        if not value.strip():
            raise serializers.ValidationError(
                "Artist name cannot be empty."
            )

        return value
    class Meta:
        model = Song

        fields = [
            'id',
            'title',
            'artist',
            'genre',
            'language',
            'description',
            'audio_file',
            'likes_count',
            'play_count',
            'created_at'
        ]

        read_only_fields = [
            'id',
            'likes_count',
            'play_count',
            'created_at'
        ]
