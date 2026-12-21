from django.urls import path
from .views import SongListCreateView,SongDetailView,SongPlayCountView,SongStatisticsView,PublicSongListView,PopularSongListView,MostPlayedSongListView,PublicSongDetailView,RecommendedSongListView

urlpatterns = [
    path('', SongListCreateView.as_view(), name='song-list-create'),
    path('<int:pk>/', SongDetailView.as_view(), name='song-detail'),
    path('<int:pk>/play/', SongPlayCountView.as_view(), name='song-play-count'),
    path(
    '<int:pk>/statistics/',
    SongStatisticsView.as_view(),
    name='song-statistics'),
    path(
    'public/',
    PublicSongListView.as_view(),
    name='public-song-list'),
    path(
    'popular/',
    PopularSongListView.as_view(),
    name='popular-songs'
),
    path(
    'most-played/',
    MostPlayedSongListView.as_view(),
    name='most-played-songs'
),
    path(
    'public/<int:pk>/',
    PublicSongDetailView.as_view(),
    name='public-song-detail'
),
 path(
    'recommended/',
    RecommendedSongListView.as_view(),
    name='recommended-songs'
    ),
]

