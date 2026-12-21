
from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import GeneratedMusic
from .serializers import (
    MusicGenerationSerializer,
    GeneratedMusicSerializer
)
from .services import generate_music


class MusicGenerationView(generics.GenericAPIView):

    serializer_class = MusicGenerationSerializer
    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        music = GeneratedMusic.objects.create(
            user=request.user,
            **serializer.validated_data,
            status="processing"
        )

        try:
            music = generate_music(music)

            return Response(
                {
                    "message": "Music generated successfully.",
                    "music": GeneratedMusicSerializer(music).data
                },
                status=status.HTTP_201_CREATED
            )

        except Exception as error:
            music.status = "failed"
            music.error_message = str(error)
            music.save(update_fields=[
                "status",
                "error_message",
                "updated_at"
            ])

            return Response(
                {
                    "message": "Music generation failed.",
                    "music": GeneratedMusicSerializer(music).data
                },
                status=status.HTTP_502_BAD_GATEWAY
            )


class GeneratedMusicHistoryView(generics.ListAPIView):

    serializer_class = GeneratedMusicSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return GeneratedMusic.objects.filter(
            user=self.request.user
        ).order_by("-created_at")


class GeneratedMusicDetailView(generics.RetrieveAPIView):

    serializer_class = GeneratedMusicSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return GeneratedMusic.objects.filter(
            user=self.request.user
        )
