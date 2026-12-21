
from django.contrib import admin
from .models import ListeningHistory


@admin.register(ListeningHistory)
class ListeningHistoryAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "user",
        "song",
        "played_at",
    )

    search_fields = ("user__username", "song__title")
    ordering = ("-played_at",)
