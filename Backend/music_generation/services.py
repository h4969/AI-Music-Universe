
import time
import requests

from django.conf import settings
from django.core.files.base import ContentFile


def generate_music(music):
    """
    Generate music using ACE-Step API hosted on Kaggle.

    Flow:
    1. Send music generation request.
    2. Receive a job ID.
    3. Poll the bridge until generation completes.
    4. Download the generated MP3.
    5. Save the MP3 to Django media storage.
    6. Update the GeneratedMusic database record.
    """

    # ACE-Step configuration
    base_url = settings.ACESTEP_API_URL.rstrip("/")
    api_key = settings.ACESTEP_API_KEY

    if not base_url or not api_key:
        raise ValueError(
            "ACE-Step API configuration is missing. "
            "Check ACESTEP_API_URL and ACESTEP_API_KEY in your .env file."
        )

    headers = {
        "Authorization": f"Bearer {api_key}"
    }

    # Music generation details
    payload = {
        "lyrics": music.lyrics,
        "language": music.language,
        "genre": music.genre,
        "mood": music.mood,
        "vocal_style": music.vocal_style,
        "tempo": music.tempo,
    }

    # Step 1: Submit music generation request
    try:
        response = requests.post(
            f"{base_url}/generate/",
            json=payload,
            headers=headers,
            timeout=60,
        )
        response.raise_for_status()

    except requests.RequestException as error:
        raise RuntimeError(
            f"Could not connect to ACE-Step generation service: {error}"
        ) from error

    response_data = response.json()
    job_id = response_data.get("job_id")

    if not job_id:
        raise RuntimeError(
            "ACE-Step did not return a valid job ID."
        )

    # Step 2: Poll generation status
    deadline = time.time() + 1800

    while time.time() < deadline:

        try:
            status_response = requests.get(
                f"{base_url}/status/{job_id}/",
                headers=headers,
                timeout=60,
            )
            status_response.raise_for_status()

        except requests.RequestException as error:
            raise RuntimeError(
                f"Could not check ACE-Step generation status: {error}"
            ) from error

        job_status = status_response.json()
        current_status = job_status.get("status")

        if current_status == "completed":
            break

        if current_status == "failed":
            error_message = job_status.get(
                "error",
                "Music generation failed."
            )
            raise RuntimeError(error_message)

        if current_status not in ("pending", "processing"):
            raise RuntimeError(
                f"Unexpected ACE-Step job status: {current_status}"
            )

        time.sleep(10)

    else:
        raise TimeoutError(
            "Music generation exceeded the 30-minute time limit."
        )

    # Step 3: Download generated MP3
    try:
        download_response = requests.get(
            f"{base_url}/download/{job_id}/",
            headers=headers,
            timeout=180,
        )
        download_response.raise_for_status()

    except requests.RequestException as error:
        raise RuntimeError(
            f"Could not download generated music: {error}"
        ) from error

    content_type = download_response.headers.get(
        "Content-Type", ""
    )

    if "audio/mpeg" not in content_type:
        raise ValueError(
            f"Expected MP3 audio, received: {content_type}"
        )

    if not download_response.content:
        raise ValueError(
            "ACE-Step returned an empty audio file."
        )

    # Step 4: Save MP3 in Django media storage
    music.audio_file.save(
        f"generated_{job_id}.mp3",
        ContentFile(download_response.content),
        save=False,
    )

    # Step 5: Update database
    music.status = "completed"
    music.error_message = ""

    music.save()

    return music
