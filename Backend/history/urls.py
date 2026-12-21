from django.urls import path

from .views import (
    ListeningHistoryListCreateView,
    ListeningHistoryDetailView
)


urlpatterns = [

    path('',ListeningHistoryListCreateView.as_view(),name='listening-history'),

    path(
        '<int:pk>/',
        ListeningHistoryDetailView.as_view(),
        name='listening-history-detail'
    ),

]