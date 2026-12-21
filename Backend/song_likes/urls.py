
from django.urls import path

from .views import (
    SongLikeListCreateView,
    SongLikeDetailView,
   
)

urlpatterns = [
    path('', SongLikeListCreateView.as_view(), name='song-list-create'),

    path('<int:pk>/', SongLikeDetailView.as_view(), name='song-detail'),
   
]
