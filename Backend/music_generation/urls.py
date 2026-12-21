from django.urls import path
from .views import MusicGenerationView,GeneratedMusicHistoryView,GeneratedMusicDetailView

urlpatterns = [
    path('generate/', MusicGenerationView.as_view(), name='generate-music'),
    path('history/', GeneratedMusicHistoryView.as_view(), name='music-history'),
    path('<int:pk>/', GeneratedMusicDetailView.as_view(), name='music-detail'),
]