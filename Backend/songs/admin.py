
from django.contrib import admin
from .models import Song


@admin.register(Song)
class SongAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "title",
        "artist",
        "genre",
        "play_count",
        "likes_count",
        "created_at",
    )
    search_fields = ("title", "artist")
    list_filter = ("genre", "language")
    ordering = ("-created_at",)
