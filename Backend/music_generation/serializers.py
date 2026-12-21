from rest_framework import serializers


class MusicGenerationSerializer(serializers.Serializer):

    lyrics = serializers.CharField(
        max_length=10000,
        trim_whitespace=True
    )

    language = serializers.ChoiceField(
        choices=[
            'English',
            'Telugu',
            'Hindi',
            'Tamil',
            'Kannada',
            'Malayalam',
            'Bengali',
            'Marathi',
            'Gujarati',
            'Punjabi',
            'Urdu'
        ]
    )

    genre = serializers.CharField(max_length=100)

    mood = serializers.CharField(max_length=100)

    vocal_style = serializers.ChoiceField(
        choices=[
            'Female',
            'Male',
            'Duet',
            'Instrumental'
        ],
        default='Female'
    )

    tempo = serializers.ChoiceField(
        choices=[
            'Slow',
            'Medium',
            'Fast'
        ],
        default='Medium'
    )
    
from .models import GeneratedMusic


class GeneratedMusicSerializer(serializers.ModelSerializer):

    class Meta:
        model = GeneratedMusic
        fields = [
            'id',
            'lyrics',
            'language',
            'genre',
            'mood',
            'vocal_style',
            'tempo',
            'status',
            'audio_file',
            'error_message',
            'created_at',
            'updated_at'
        ]

        read_only_fields = [
            'id',
            'status',
            'audio_file',
            'error_message',
            'created_at',
            'updated_at'
        ]