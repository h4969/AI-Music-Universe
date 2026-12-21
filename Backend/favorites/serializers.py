from rest_framework import serializers
from .models import Favorite


class FavoriteSerializer(serializers.ModelSerializer):

    song_title = serializers.CharField(
        source='song.title',
        read_only=True
    )

    song_artist = serializers.CharField(
        source='song.artist',
        read_only=True
    )

    class Meta:
        model = Favorite

        fields = [
            'id',
            'song',
            'song_title',
            'song_artist',
            'created_at'
        ]
    read_only_fields = ['id', 'created_at']
    def validate_song(self, value):

        request = self.context.get('request')

        if Favorite.objects.filter(
            user=request.user,
            song=value
        ).exists():

            raise serializers.ValidationError(
                "You have already added this song to favorites."
            )

        return value
       