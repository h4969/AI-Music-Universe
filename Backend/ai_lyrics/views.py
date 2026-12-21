from django.shortcuts import render

# Create your views here.

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework import generics
from .serializers import LyricsGenerationSerializer,LyricsImprovementSerializer,SongTitleGenerationSerializer,RhymeSuggestionSerializer,GenreMoodRecommendationSerializer,LyricsTranslationSerializer,LyricsSummarizationSerializer,LyricsEmotionAnalysisSerializer,LyricsLanguageDetectionSerializer,LyricsGrammarCheckSerializer,LyricsSerializer,LyricsCreativityEnhancementSerializer,RhymeSchemeAnalysisSerializer,LyricsThemeAnalysisSerializer
from .services import generate_song_lyrics,improve_song_lyrics,generate_song_titles,generate_rhyme_suggestions,recommend_genre_and_mood,translate_song_lyrics,summarize_song_lyrics,analyze_lyrics_emotion,detect_lyrics_language,check_lyrics_grammar,enhance_lyrics_creativity,analyze_rhyme_scheme,analyze_lyrics_theme

from .models import Lyrics
from difflib import SequenceMatcher
import re
from .serializers import LyricsSimilaritySerializer
from .services import calculate_lyrics_similarity

class LyricsGenerationView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = LyricsGenerationSerializer(
            data=request.data
        )

        if serializer.is_valid():

            try:
                lyrics = generate_song_lyrics(
                    topic=serializer.validated_data['topic'],
                    language=serializer.validated_data['language'],
                    genre=serializer.validated_data['genre'],
                    mood=serializer.validated_data['mood']
                )

                return Response(
                    {
                        "lyrics": lyrics
                    },
                    status=status.HTTP_200_OK
                )

            except Exception:
                return Response(
                    {
                        "detail": "Lyrics generation failed. Please try again later."
                    },
                    status=status.HTTP_503_SERVICE_UNAVAILABLE
                )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )
class LyricsImprovementView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = LyricsImprovementSerializer(
            data=request.data
        )

        if serializer.is_valid():

            try:
                improved_lyrics = improve_song_lyrics(
                    lyrics=serializer.validated_data['lyrics'],
                    improvement_type=serializer.validated_data['improvement_type']
                )

                return Response(
                    {
                        "improved_lyrics": improved_lyrics
                    },
                    status=status.HTTP_200_OK
                )

            except Exception:
                return Response(
                    {
                        "detail": "Lyrics improvement failed. Please try again later."
                    },
                    status=status.HTTP_503_SERVICE_UNAVAILABLE
                )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )
class SongTitleGenerationView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = SongTitleGenerationSerializer(
            data=request.data
        )

        if serializer.is_valid():

            try:
                titles = generate_song_titles(
                    lyrics=serializer.validated_data['lyrics']
                )

                return Response(
                    {
                        "suggested_titles": titles
                    },
                    status=status.HTTP_200_OK
                )

            except Exception:
                return Response(
                    {
                        "detail": "Song title generation failed. Please try again later."
                    },
                    status=status.HTTP_503_SERVICE_UNAVAILABLE
                )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )
        
class SongTitleGenerationView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = SongTitleGenerationSerializer(
            data=request.data
        )

        if serializer.is_valid():

            try:
                titles = generate_song_titles(
                    lyrics=serializer.validated_data['lyrics']
                )

                return Response(
                    {
                        "suggested_titles": titles
                    },
                    status=status.HTTP_200_OK
                )

            except Exception:
                return Response(
                    {
                        "detail": "Song title generation failed. Please try again later."
                    },
                    status=status.HTTP_503_SERVICE_UNAVAILABLE
                )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )
class RhymeSuggestionView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = RhymeSuggestionSerializer(
            data=request.data
        )

        if serializer.is_valid():

            try:
                suggestions = generate_rhyme_suggestions(
                    word=serializer.validated_data['word'],
                    language=serializer.validated_data['language']
                )

                return Response(
                    {
                        "rhyme_suggestions": suggestions
                    },
                    status=status.HTTP_200_OK
                )

            except Exception:
                return Response(
                    {
                        "detail": "Rhyme suggestions failed. Please try again later."
                    },
                    status=status.HTTP_503_SERVICE_UNAVAILABLE
                )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )
class GenreMoodRecommendationView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = GenreMoodRecommendationSerializer(
            data=request.data
        )

        if serializer.is_valid():

            try:
                recommendations = recommend_genre_and_mood(
                    lyrics=serializer.validated_data['lyrics']
                )

                return Response(
                    {
                        "recommendations": recommendations
                    },
                    status=status.HTTP_200_OK
                )

            except Exception:
                return Response(
                    {
                        "detail": "Genre and mood recommendation failed. Please try again later."
                    },
                    status=status.HTTP_503_SERVICE_UNAVAILABLE
                )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )
class LyricsTranslationView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = LyricsTranslationSerializer(
            data=request.data
        )

        if serializer.is_valid():

            try:
                translated_lyrics = translate_song_lyrics(
                    lyrics=serializer.validated_data['lyrics'],
                    target_language=serializer.validated_data['target_language']
                )

                return Response(
                    {
                        "translated_lyrics": translated_lyrics
                    },
                    status=status.HTTP_200_OK
                )

            except Exception:
                return Response(
                    {
                        "detail": "Lyrics translation failed. Please try again later."
                    },
                    status=status.HTTP_503_SERVICE_UNAVAILABLE
                )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )
        
class LyricsSummarizationView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = LyricsSummarizationSerializer(
            data=request.data
        )

        if serializer.is_valid():

            try:
                summary = summarize_song_lyrics(
                    lyrics=serializer.validated_data['lyrics']
                )

                return Response(
                    {
                        "summary": summary
                    },
                    status=status.HTTP_200_OK
                )

            except Exception:
                return Response(
                    {
                        "detail": "Lyrics summarization failed. Please try again later."
                    },
                    status=status.HTTP_503_SERVICE_UNAVAILABLE
                )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

class LyricsEmotionAnalysisView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = LyricsEmotionAnalysisSerializer(
            data=request.data
        )

        if serializer.is_valid():

            try:
                analysis = analyze_lyrics_emotion(
                    lyrics=serializer.validated_data['lyrics']
                )

                return Response(
                    {
                        "emotion_analysis": analysis
                    },
                    status=status.HTTP_200_OK
                )

            except Exception:
                return Response(
                    {
                        "detail": "Lyrics emotion analysis failed. Please try again later."
                    },
                    status=status.HTTP_503_SERVICE_UNAVAILABLE
                )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

class LyricsLanguageDetectionView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = LyricsLanguageDetectionSerializer(
            data=request.data
        )

        if serializer.is_valid():

            try:
                language = detect_lyrics_language(
                    lyrics=serializer.validated_data['lyrics']
                )

                return Response(
                    {
                        "detected_language": language
                    },
                    status=status.HTTP_200_OK
                )

            except Exception:
                return Response(
                    {
                        "detail": "Lyrics language detection failed. Please try again later."
                    },
                    status=status.HTTP_503_SERVICE_UNAVAILABLE
                )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

class LyricsGrammarCheckView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = LyricsGrammarCheckSerializer(
            data=request.data
        )

        if serializer.is_valid():

            try:
                result = check_lyrics_grammar(
                    lyrics=serializer.validated_data['lyrics']
                )

                return Response(
                    {
                        "grammar_check": result
                    },
                    status=status.HTTP_200_OK
                )

            except Exception:
                return Response(
                    {
                        "detail": "Lyrics grammar check failed. Please try again later."
                    },
                    status=status.HTTP_503_SERVICE_UNAVAILABLE
                )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )
class SavedLyricsListCreateView(generics.ListCreateAPIView):

    serializer_class = LyricsSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Lyrics.objects.filter(user=self.request.user).order_by('-created_at')

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class SavedLyricsDetailView(generics.RetrieveUpdateDestroyAPIView):

    serializer_class = LyricsSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Lyrics.objects.filter(user=self.request.user)
    
def calculate_lyrics_similarity(new_lyrics, saved_lyrics):

    def normalize(text):
        text = text.lower()
        text = re.sub(r'[^\w\s]', '', text)
        return ' '.join(text.split())

    new_text = normalize(new_lyrics)
    saved_text = normalize(saved_lyrics)

    similarity = SequenceMatcher(
        None,
        new_text,
        saved_text
    ).ratio()

    return round(similarity * 100, 2)

class LyricsSimilarityView(generics.GenericAPIView):

    serializer_class = LyricsSimilaritySerializer
    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        new_lyrics = serializer.validated_data['lyrics']

        saved_lyrics = Lyrics.objects.filter(
            user=request.user
        )

        results = []

        for saved in saved_lyrics:

            similarity = calculate_lyrics_similarity(
                new_lyrics,
                saved.lyrics
            )

            results.append({
                'saved_lyrics_id': saved.id,
                'title': saved.title,
                'similarity_percentage': similarity
            })

        results.sort(
            key=lambda item: item['similarity_percentage'],
            reverse=True
        )

        return Response({
            'results': results
        })
        
class LyricsCreativityEnhancementView(generics.GenericAPIView):

    serializer_class = LyricsCreativityEnhancementSerializer
    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        lyrics = serializer.validated_data['lyrics']

        enhanced_lyrics = enhance_lyrics_creativity(lyrics)

        return Response({
            'original_lyrics': lyrics,
            'enhanced_lyrics': enhanced_lyrics
        })
class RhymeSchemeAnalysisView(generics.GenericAPIView):

    serializer_class = RhymeSchemeAnalysisSerializer
    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        lyrics = serializer.validated_data['lyrics']

        analysis = analyze_rhyme_scheme(lyrics)

        return Response({
            'rhyme_scheme_analysis': analysis
        })

class LyricsThemeAnalysisView(generics.GenericAPIView):

    serializer_class = LyricsThemeAnalysisSerializer
    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        lyrics = serializer.validated_data['lyrics']

        analysis = analyze_lyrics_theme(lyrics)

        return Response({
            'theme_analysis': analysis
        }) 
    
class SongSavedLyricsView(generics.ListAPIView):

    serializer_class = LyricsSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        song_id = self.kwargs['song_id']

        return Lyrics.objects.filter(
            user=self.request.user,
            song_id=song_id
        ).order_by('-created_at')
