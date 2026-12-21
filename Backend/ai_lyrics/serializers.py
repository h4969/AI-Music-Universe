
from rest_framework import serializers
from .models import Lyrics


class LyricsGenerationSerializer(serializers.Serializer):
    topic = serializers.CharField(max_length=200)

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
            'Urdu',
        ]
    )

    genre = serializers.CharField(max_length=100)
    mood = serializers.CharField(max_length=100)


class LyricsImprovementSerializer(serializers.Serializer):
    lyrics = serializers.CharField(max_length=5000)

    improvement_type = serializers.ChoiceField(
        choices=[
            'Grammar Correction',
            'Better Rhyming',
            'More Emotional',
            'Better Flow',
            'Creative Improvement',
        ]
    )


class SongTitleGenerationSerializer(serializers.Serializer):
    lyrics = serializers.CharField(max_length=5000)


class RhymeSuggestionSerializer(serializers.Serializer):
    word = serializers.CharField(max_length=100)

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
            'Urdu',
        ]
    )


class GenreMoodRecommendationSerializer(serializers.Serializer):
    lyrics = serializers.CharField(max_length=5000)


class LyricsTranslationSerializer(serializers.Serializer):
    lyrics = serializers.CharField(max_length=5000)

    target_language = serializers.ChoiceField(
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
            'Urdu',
        ]
    )


class LyricsSummarizationSerializer(serializers.Serializer):
    lyrics = serializers.CharField(max_length=5000)


class LyricsEmotionAnalysisSerializer(serializers.Serializer):
    lyrics = serializers.CharField(max_length=5000)


class LyricsLanguageDetectionSerializer(serializers.Serializer):
    lyrics = serializers.CharField(max_length=5000)


class LyricsGrammarCheckSerializer(serializers.Serializer):
    lyrics = serializers.CharField(max_length=5000)


class LyricsSerializer(serializers.ModelSerializer):
    class Meta:
        model = Lyrics
        fields = [
            'id',
            'song',
            'title',
            'lyrics',
            'language',
            'created_at',
            'updated_at'
        ]
        read_only_fields = [
            'id',
            'created_at',
            'updated_at'
        ]


class LyricsSimilaritySerializer(serializers.Serializer):
    lyrics = serializers.CharField()


class LyricsCreativityEnhancementSerializer(serializers.Serializer):
    lyrics = serializers.CharField(max_length=5000)


class RhymeSchemeAnalysisSerializer(serializers.Serializer):
    lyrics = serializers.CharField(max_length=5000)


class LyricsThemeAnalysisSerializer(serializers.Serializer):
    lyrics = serializers.CharField(max_length=5000)
