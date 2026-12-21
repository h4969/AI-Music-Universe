
# AI Music Universe

**A full-stack music library, player and AI creation studio: upload and stream songs, write lyrics with Google Gemini, and turn them into audio with ACE-Step.**

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Django](https://img.shields.io/badge/Django-REST_Framework-092E20?logo=django&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?logo=mysql&logoColor=white)
![Gemini](https://img.shields.io/badge/Google_Gemini-Lyrics_AI-4285F4?logo=googlegemini&logoColor=white)
![ACE-Step](https://img.shields.io/badge/ACE--Step-Music_Generation-7B2FF7)
![Axios](https://img.shields.io/badge/Axios-HTTP_Client-5A29E4?logo=axios&logoColor=white)

---

## Table of Contents

1. [Overview](#overview)
2. [Project Highlights](#project-highlights)
3. [Key Features](#key-features)
4. [Technology Stack](#technology-stack)
5. [Architecture Overview](#architecture-overview)
6. [Application Workflow](#application-workflow)
7. [Project Structure](#project-structure)
8. [Screenshots](#screenshots)
9. [Installation and Setup](#installation-and-setup)
10. [Environment Variables](#environment-variables)
11. [API Overview](#api-overview)
12. [Database and Data Management](#database-and-data-management)
13. [Security Considerations](#security-considerations)
14. [Testing and Verification](#testing-and-verification)
15. [Known Limitations](#known-limitations)
16. [Future Enhancements](#future-enhancements)
17. [Technical Highlights and Learning Outcomes](#technical-highlights-and-learning-outcomes)
18. [Developer](#developer)
19. [License](#license)

---

## Overview

AI Music Universe combines a conventional music-library application with two generative AI workflows in a single React + Django project.

**What it does**

- Users register, log in, upload their own songs (MP3, WAV or OGG) and browse songs shared by other users on the platform.
- A persistent bottom audio player with a playback queue lets users listen while navigating between pages.
- Users organize music with favorites, playlists and an automatically recorded listening history.
- The **AI Lyrics Studio** generates original lyrics from a topic, language, genre and mood using Google Gemini, and saves them to a personal lyrics collection.
- **Generate Music** sends saved lyrics plus style choices to an ACE-Step generation service and stores the returned MP3.

**Problem addressed:** creating a song normally involves separate tools for writing lyrics, producing audio and managing a library. This project brings those steps into one authenticated application.

---

## Project Highlights

| Area | What was built |
|---|---|
| Full-stack integration | React single-page app talking to a Django REST Framework API over token-authenticated JSON and multipart requests |
| Backend design | Eight Django apps (`users`, `songs`, `playlists`, `favorites`, `history`, `song_likes`, `ai_lyrics`, `music_generation`), each with its own models, serializers, views and URLs |
| Generative AI (text) | Google Gemini integration through the `google-genai` SDK, wrapped in a service layer with validated inputs and graceful 503 handling |
| Generative AI (audio) | Backend client for an external ACE-Step service: submit job, poll status, download MP3, validate content type, persist to media storage, record job status |
| Audio playback | A shared player built on the HTML5 `<audio>` element, driven by a React context that manages the queue, next/previous and play tracking |
| Data integrity | Per-user querysets, unique constraints for favorites and likes, atomic transactions for play counts and like counters |
| Upload validation | Server-side checks on audio extension and a 10 MB size limit |

---

## Key Features

### Authentication and accounts
- Registration with username, email and password (minimum 8 characters, duplicate emails rejected).
- Token login and logout; logout deletes the server-side token.
- Frontend `AuthContext` restores the session on page load, and a `ProtectedRoute` wrapper redirects unauthenticated visitors to `/login`.
- Backend endpoints for profile retrieval, profile update and password change.

### Music library
- Upload songs with title, artist, genre, language, description and an audio file.
- Server-side search (title or artist) and genre/language filters on a user's own library, with pagination (10 per page, up to 50 via `page_size`).
- Delete uploaded songs. Library queries are scoped to the signed-in user.

### Explore and discovery
- **Explore** lists songs from all users with the same search, genre and language filters.
- **Home** shows popular songs, ordered by like count.
- **Recommended** suggests songs from genres the user has liked, excluding songs they already liked or uploaded.
- Backend also provides a most-played listing.

### Music player
- Persistent player with play/pause, next/previous (wrapping around the queue), a seek bar, elapsed/total time and a volume control.
- `PlayerContext` holds the current song, queue, index and playing state so any page can start playback.
- Each play calls `POST /api/songs/<id>/play/`, which increments the play count and writes a history entry inside one atomic transaction.
- Song cards show a placeholder cover image (the data model has no cover-artwork field).

### Favorites, playlists and history
- Add and remove favorites (one favorite per user and song, enforced by a database constraint) from Home and Explore, with a dedicated Favorites page.
- Create, rename and delete playlists; add and remove songs; duplicate songs in a playlist are rejected.
- Recently Played page lists the user's listening history, newest first, and supports deleting individual entries.

### AI Lyrics Studio (Google Gemini)
- Generate original lyrics from a topic, with a choice of 11 languages (English, Telugu, Hindi, Tamil, Kannada, Malayalam, Bengali, Marathi, Gujarati, Punjabi, Urdu), genre and mood.
- Save lyrics with a title, optionally linking them to an existing song.
- **My Saved Lyrics** page: view, edit and delete saved lyrics, or send them to music generation.
- **Song Details** page shows lyrics saved against that song.
- The backend exposes additional Gemini-powered endpoints (improvement, translation, title suggestions, rhyme suggestions, genre/mood recommendation, summary, emotion analysis, language detection, grammar check, creativity enhancement, rhyme-scheme and theme analysis). See [Known Limitations](#known-limitations) for which of these the current UI uses.
- A text-similarity check against a user's saved lyrics runs locally with Python's `difflib`, without calling Gemini.

### AI Music Generation (ACE-Step)
- Start from saved lyrics and choose language, genre, mood, vocal style (Female, Male, Duet, Instrumental) and tempo (Slow, Medium, Fast).
- The backend records each request in a `GeneratedMusic` table with a status (`pending`, `processing`, `completed`, `failed`), stores the resulting MP3 under `media/generated_music/`, and keeps an error message when generation fails.
- The finished track plays in an audio control on the Generate Music page.

### Settings and interface
- Responsive CSS with media queries, sidebar navigation, top navbar and a shared layout.
- Settings page with preference toggles saved in the browser's `localStorage`.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, JavaScript (ES modules), Vite, React Router 7, Axios, Lucide React, HTML5 and CSS3, HTML5 `<audio>` for playback |
| Backend | Python, Django, Django REST Framework, `django-cors-headers`, `python-decouple`, `python-dotenv`, `requests` |
| Authentication | DRF Token Authentication (`rest_framework.authtoken`) |
| Database | MySQL (via `mysqlclient`) |
| AI services | Google Gemini via the `google-genai` SDK; ACE-Step via an external HTTP generation service |
| Tooling | Git, GitHub, VS Code, npm, Python virtual environments, ESLint |

> `tone` (Tone.js) is listed in `package.json`, but no source file currently imports it. Playback uses the browser's native audio element.

---

## Architecture Overview

```mermaid
flowchart TD
    User([User]) --> UI["React Frontend - Vite SPA"]
    UI --> CTX["Pages, Components and Contexts<br/>AuthContext / PlayerContext"]
    CTX --> SVC["Axios API Services<br/>api.js / songServices.js"]
    SVC -->|"JSON and multipart over HTTP<br/>Authorization: Token"| DRF["Django REST Framework"]

    subgraph Backend["Django Project - config"]
        DRF --> APPS["Django Apps and Business Logic<br/>users, songs, playlists, favorites,<br/>history, song_likes, ai_lyrics, music_generation"]
    end

    APPS --> DB[("MySQL Database")]
    APPS --> MEDIA[("Local media folder<br/>songs and generated_music")]
    APPS -->|"google-genai SDK"| GEMINI["Gemini API<br/>lyrics features"]
    APPS -->|"HTTP, Bearer key<br/>submit, poll, download"| ACE["ACE-Step generation service"]
```

**Design notes**

- The frontend and backend are separate projects (`Web Frontend/` and `Backend/`) that communicate only through the REST API.
- Each Django app owns one domain; `ai_lyrics/services.py` and `music_generation/services.py` isolate the external AI calls from the views.
- Uploaded and generated audio is stored on the local filesystem under `Backend/media/` and served by Django when `DEBUG` is on.
- There are no WebSockets, background workers or cloud infrastructure in the current implementation.

---

## Application Workflow

**Listening**

1. The user logs in and the token is stored in the browser.
2. A page (Home, Explore, Library, and so on) fetches songs through `songServices.js`.
3. Clicking play calls `playSong(song, list)` in `PlayerContext`, which sets the queue.
4. The player loads the song's `audio_file` URL and the frontend posts to `/api/songs/<id>/play/`.
5. The backend increments `play_count` and writes a `ListeningHistory` row, which appears in Recently Played.

**Lyrics to music**

```mermaid
sequenceDiagram
    actor U as User
    participant FE as React App
    participant API as Django API
    participant G as Gemini
    participant A as ACE-Step service

    U->>FE: Topic, language, genre, mood
    FE->>API: POST /api/lyrics/generate/
    API->>G: Prompt via google-genai
    G-->>API: Lyrics text
    API-->>FE: lyrics
    U->>FE: Save lyrics
    FE->>API: POST /api/lyrics/saved/
    U->>FE: Open Generate Music, pick style options
    FE->>API: POST /api/music-generation/generate/
    API->>A: POST /generate/ (lyrics and style)
    A-->>API: job_id
    loop every 10 s, up to 30 min
        API->>A: GET /status/job_id/
    end
    API->>A: GET /download/job_id/
    A-->>API: MP3 audio
    API-->>FE: GeneratedMusic record with audio_file URL
    FE-->>U: Audio player on the page
```

---

## Project Structure

```text
AI-Music-Universe/
├── Backend/
│   ├── manage.py
│   ├── config/              # Django settings, root URLs, WSGI/ASGI
│   ├── users/               # Register, login, logout, profile, change password
│   ├── songs/               # Song model, upload/list/detail, public lists, play count,
│   │                        #   statistics, recommendations, pagination
│   ├── playlists/           # Playlist CRUD, add/remove song
│   ├── favorites/           # Favorite songs
│   ├── history/             # Listening history
│   ├── song_likes/          # Likes and like counters
│   ├── ai_lyrics/           # Gemini service layer, lyrics endpoints, saved lyrics
│   ├── music_generation/    # ACE-Step client, GeneratedMusic model and endpoints
│   └── media/               # songs/ and generated_music/ (uploaded and generated audio)
├── Web Frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── eslint.config.js
│   ├── public/
│   └── src/
│       ├── main.jsx         # Wraps App in AuthProvider and PlayerProvider
│       ├── App.jsx          # Routes, public and protected
│       ├── components/      # AudioPlayer, MusicCard, Navbar, Sidebar, ProtectedRoute
│       ├── context/         # AuthContext, PlayerContext
│       ├── layouts/         # Mainlayout.jsx (sidebar + navbar + player shell)
│       ├── pages/           # Home, Explore, Recommended, Library, Favorites, Playlists,
│       │                    #   RecentlyPlayed, SongDetails, AILyricsStudio, MySavedLyrics,
│       │                    #   GenerateMusic, Profile, Settings, Login, Register
│       └── services/        # api.js (Axios instance), songServices.js (API functions)
└── .gitignore
```

---

## Screenshots

Screenshots have not been added yet. After adding images to a `screenshots/` folder, replace the "Pending" entries below with image links, for example `![Home](screenshots/home.png)`.

| Screen | Status |
|---|---|
| Home dashboard | Pending |
| Explore page | Pending |
| Music library and upload form | Pending |
| Music player | Pending |
| Playlist management | Pending |
| AI Lyrics Studio | Pending |
| Generate Music | Pending |
| Profile page | Pending |

---

## Installation and Setup

### Prerequisites

- Python 3.10 or newer
- Node.js and npm
- MySQL Server
- Git
- A Google Gemini API key (for lyrics features)
- Access to a running ACE-Step generation service (for music generation)

On Linux, building `mysqlclient` also needs the MySQL client headers (for example `libmysqlclient-dev` and `pkg-config` on Debian/Ubuntu).

### 1. Clone the repository

```bash
git clone https://github.com/h4969/AI-Music-Universe.git
cd AI-Music-Universe
```

### 2. Backend setup

```bash
cd Backend

# Create and activate a virtual environment
python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # macOS / Linux

# Install dependencies (the repository does not include a requirements.txt)
pip install django djangorestframework django-cors-headers mysqlclient python-decouple python-dotenv google-genai requests
```

**Create the MySQL database.** `config/settings.py` expects a database named `ai_music_universe` on `localhost:3306`, with the user and password configured in its `DATABASES` block (the committed defaults are placeholders for local development). Update the `USER` and `PASSWORD` values there to match your own MySQL account.

```sql
CREATE DATABASE ai_music_universe CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

**Create `Backend/.env`** with the variables in [Environment Variables](#environment-variables), then:

```bash
python manage.py migrate
python manage.py createsuperuser     # optional, for /admin/
python manage.py runserver
```

The API is served at `http://127.0.0.1:8000/api/`.

### 3. Frontend setup

In a second terminal:

```bash
cd "Web Frontend"
npm install
npm run dev
```

Open **http://localhost:5173**. Use `localhost` rather than `127.0.0.1`, because the backend's CORS allow-list contains `http://localhost:5173`.

The API base URL is set in `Web Frontend/src/services/api.js` (`http://127.0.0.1:8000/api/`). Change it there if your backend runs elsewhere. `GenerateMusic.jsx` also builds media URLs against `http://127.0.0.1:8000`.

Other frontend scripts: `npm run build`, `npm run preview`, `npm run lint`.

> **Troubleshooting (case-sensitive file systems):** `App.jsx` imports `./layouts/MainLayout`, while the file is named `Mainlayout.jsx`. This resolves on Windows but fails on Linux and macOS. If Vite reports it cannot resolve that import, rename the file (`git mv "src/layouts/Mainlayout.jsx" "src/layouts/MainLayout.jsx"`).

### 4. AI integration setup

**Google Gemini (lyrics)**
1. Create an API key in Google AI Studio.
2. Set `GEMINI_API_KEY` and `GEMINI_MODEL` in `Backend/.env`. The model name is read from the environment and has no built-in default.

**ACE-Step (music generation)**
1. `music_generation/services.py` is written for an external ACE-Step HTTP service that exposes `POST /generate/`, `GET /status/<job_id>/` and `GET /download/<job_id>/` and accepts a Bearer key. The code comments describe an ACE-Step API hosted on Kaggle and reached through a bridge.
2. Set `ACESTEP_API_URL` (base URL of that service) and `ACESTEP_API_KEY` in `Backend/.env`.
3. The ACE-Step service itself is not part of this repository.

---

## Environment Variables

Create `Backend/.env`. Never commit this file; `.gitignore` already excludes `.env` files.

```env
# Google Gemini (lyrics features)
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=your_gemini_model_name_here

# ACE-Step generation service (music generation)
ACESTEP_API_URL=https://your-acestep-service.example.com
ACESTEP_API_KEY=your_acestep_api_key_here
```

| Variable | Required | Used for |
|---|---|---|
| `ACESTEP_API_URL` | Required to start the server | Base URL of the ACE-Step service. `settings.py` reads it without a default, so Django will not start if it is missing; use a placeholder value if you are not testing music generation. |
| `ACESTEP_API_KEY` | Required to start the server | Bearer key sent to the ACE-Step service. Same behavior as above. |
| `GEMINI_API_KEY` | Required for lyrics generation | Authenticates calls to Gemini. If missing, lyrics endpoints return a 503 error. |
| `GEMINI_MODEL` | Required for lyrics generation | Gemini model identifier used by every lyrics call. |

The frontend does not use environment variables; its API URL is defined in `src/services/api.js`. There is no `.env.example` file in the repository.

---

## API Overview

All endpoints are under `/api/`. Except for register and login, every endpoint requires the header `Authorization: Token <token>`.

### Authentication and users: `/api/users/`

| Method | Path | Purpose |
|---|---|---|
| POST | `register/` | Create an account |
| POST | `login/` | Obtain an auth token |
| POST | `logout/` | Invalidate the current token |
| GET | `profile/` | Current user's id, username and email |
| PUT, PATCH | `profile/update/` | Update username and email |
| POST | `change-password/` | Change password (verifies the old one) |

### Songs and library: `/api/songs/`

| Method | Path | Purpose |
|---|---|---|
| GET, POST | `` | List the user's songs (`search`, `genre`, `language`, `page`, `page_size`) or upload a song |
| GET, PUT, PATCH, DELETE | `<id>/` | Manage one of the user's own songs |
| POST | `<id>/play/` | Increment play count and record history |
| GET | `<id>/statistics/` | Likes and play count for the user's own song |
| GET | `public/` | Songs from all users, with the same filters |
| GET | `public/<id>/` | Details of any song |
| GET | `popular/` | Ordered by likes |
| GET | `most-played/` | Ordered by play count |
| GET | `recommended/` | Based on genres of songs the user liked |

### Playlists: `/api/playlists/`

| Method | Path | Purpose |
|---|---|---|
| GET, POST | `` | List or create playlists |
| GET, PUT, PATCH, DELETE | `<id>/` | Manage a playlist |
| POST | `<playlist_id>/add-song/` | Add a song (`song_id` in the body) |
| DELETE | `<playlist_id>/remove-song/<song_id>/` | Remove a song |

### Favorites and likes

| Method | Path | Purpose |
|---|---|---|
| GET, POST | `/api/favorites/` | List or add favorites |
| DELETE | `/api/favorites/<id>/` | Remove a favorite |
| GET, POST | `/api/likes/` | List or add likes (updates the song's `likes_count`) |
| DELETE | `/api/likes/<id>/` | Remove a like |

### Listening history: `/api/history/`

| Method | Path | Purpose |
|---|---|---|
| GET, POST | `` | List history (newest first) or add an entry |
| DELETE | `<id>/` | Delete an entry |

### AI lyrics: `/api/lyrics/`

| Method | Path | Purpose |
|---|---|---|
| POST | `generate/` | Generate lyrics (Gemini) |
| POST | `improve/` | Improve lyrics: grammar, rhyming, emotion, flow or creativity (Gemini) |
| POST | `suggest-titles/` | Suggest song titles (Gemini) |
| POST | `suggest-rhymes/` | Rhyming words for a word and language (Gemini) |
| POST | `recommend-genre-mood/` | Suggest genres and moods (Gemini) |
| POST | `translate/` | Translate lyrics (Gemini) |
| POST | `summarize/` | Summarize meaning (Gemini) |
| POST | `analyze-emotion/` | Emotion analysis (Gemini) |
| POST | `detect-language/` | Language detection (Gemini) |
| POST | `check-grammar/` | Grammar and spelling check (Gemini) |
| POST | `enhance-creativity/` | More expressive rewrite (Gemini) |
| POST | `analyze-rhyme-scheme/` | Rhyme-scheme analysis (Gemini) |
| POST | `analyze-theme/` | Theme analysis (Gemini) |
| POST | `check-similarity/` | Similarity against saved lyrics (local, no AI call) |
| GET, POST | `saved/` | List or save lyrics |
| GET, PUT, PATCH, DELETE | `saved/<id>/` | Manage saved lyrics |
| GET | `song/<song_id>/saved/` | Saved lyrics linked to a song |

### AI music generation: `/api/music-generation/`

| Method | Path | Purpose |
|---|---|---|
| POST | `generate/` | Create a generation request and wait for the ACE-Step result |
| GET | `history/` | The user's generated tracks |
| GET | `<id>/` | One generated track |

Django's admin site is available at `/admin/`.

---

## Database and Data Management

MySQL is the configured database. Models:

| Model | Key fields and relationships |
|---|---|
| `User` (Django built-in) | Authentication, plus a DRF `Token` per user |
| `Song` | `user` (owner), `title`, `artist`, `genre`, `language`, `description`, `audio_file`, `likes_count`, `play_count`, `created_at` |
| `Playlist` | `user`, `name`, `description`, many-to-many `songs`, timestamps |
| `Favorite` | `user`, `song`, unique per (user, song) |
| `SongLike` | `user`, `song`, unique per (user, song) |
| `ListeningHistory` | `user`, `song`, `played_at` |
| `Lyrics` | `user`, optional `song`, `title`, `lyrics`, `language`, timestamps |
| `GeneratedMusic` | `user`, `lyrics`, `language`, `genre`, `mood`, `vocal_style`, `tempo`, `status`, `audio_file`, `error_message`, timestamps |

Data-management details:

- Querysets for a user's own songs, playlists, favorites, history, saved lyrics and generated music are filtered by `request.user`.
- Like and play counters are updated with `F()` expressions inside transactions to avoid lost updates.
- Uploaded audio is stored under `media/songs/`; generated audio under `media/generated_music/`.
- Foreign keys use `CASCADE` deletion, so removing a user or song removes dependent rows.

---

## Security Considerations

**Implemented**

- Token authentication with `IsAuthenticated` on all endpoints except registration and login.
- Ownership checks through filtered querysets, so users cannot modify other users' songs, playlists, favorites, history, lyrics or generated music.
- Input validation using DRF serializers: required fields, maximum lengths, `ChoiceField` whitelists for languages, vocal styles, tempo and lyric-improvement types, and audio type and size checks on upload.
- AI keys (Gemini and ACE-Step) are read from environment variables, not from source.
- CORS restricted to `http://localhost:5173`.
- Gemini and ACE-Step failures are caught and returned as controlled error responses (503 for lyrics, 502 for music generation).

**Development-only settings to change before any deployment**

- `settings.py` contains a development `SECRET_KEY` and local MySQL credentials. Move both to environment variables.
- `DEBUG = True` and `ALLOWED_HOSTS = []`.
- The auth token is stored in browser `localStorage`.
- No rate limiting is configured on the AI endpoints.
- Media files are served by Django's development static handler.

---

## Testing and Verification

There are currently no automated tests. Each Django app contains the default `tests.py` stub, and the frontend has no test runner configured.

Available checks:

```bash
# Backend
cd Backend
python manage.py check
python manage.py makemigrations --check --dry-run

# Frontend
cd "Web Frontend"
npm run lint
npm run build
```

The application has been exercised manually through the browser UI and the API. Automated tests are listed under future work.

---

## Known Limitations

- **Likes have no UI.** The likes API, the like counters, Popular and Recommended all work, but the frontend does not yet offer a "like" button, so Recommended stays empty until likes are created through the API.
- **Lyrics UI covers a subset of the lyrics API.** The interface uses generation, saving, editing, deleting and sending lyrics to music generation. Improvement, translation and the other analysis endpoints are implemented in the backend but not yet surfaced in the UI.
- **Music generation is synchronous.** The request stays open while the backend polls the ACE-Step service (every 10 seconds, up to 30 minutes). A production design would move this to a background job queue.
- **Generated tracks are not added to the song library automatically.** They are stored in `GeneratedMusic` and played from the Generate Music page. A history endpoint exists, but there is no history page yet.
- **Profile and Settings pages store data in the browser only** (`localStorage`); they are not synced to the backend. Account details and password change are available through the API.
- **Song cover images** use a placeholder; the `Song` model has no cover field.
- **Songs are visible to all signed-in users** through Explore, regardless of who uploaded them.

---

## Future Enhancements

These are planned ideas, not completed features.

- Like button in the UI and richer personalized recommendations.
- Expose the remaining AI lyrics tools (improve, translate, title and rhyme suggestions) in the Lyrics Studio.
- Background task queue and progress indicator for music generation, plus a generated-music history page and one-click "add to library".
- Cover-art upload and display.
- Persistent queue management (reorder, add to queue) and shuffle/repeat modes.
- Listening analytics (top artists and genres over time).
- Automated tests (Django `APITestCase`, React Testing Library) and a CI workflow.
- Environment-based settings, a `requirements.txt`, and a documented deployment path.
- Pagination and query optimization for larger libraries.

---

## Technical Highlights and Learning Outcomes

| Concept | Where it appears in this project |
|---|---|
| Full-stack development | React SPA consuming a Django REST API end to end |
| React architecture | Route-level pages, reusable components, context providers for auth and playback, protected routes |
| REST API design | Resource-based endpoints, DRF generic views, serializers, pagination, query-parameter filtering |
| Relational data modeling | Foreign keys, many-to-many playlists, unique constraints, cascade rules, migrations per app |
| Authentication and authorization | Token auth, request interceptor that attaches the token, per-user data scoping |
| Audio playback | Shared `<audio>` element with queue management, seek, volume and play tracking |
| File upload and media handling | Multipart upload, type and size validation, `FileField` storage, downloaded AI audio saved through `ContentFile` |
| AI API integration | Prompted Gemini calls via a service layer with environment-based credentials |
| External service orchestration | Submit, poll and download workflow against ACE-Step with timeouts, status mapping and error capture |
| Error handling and validation | Serializer validation, controlled 4xx/5xx responses, user-facing error messages in the UI |
| Data consistency | Atomic transactions and `F()` expressions for counters |

---

## Developer

**GitHub:** [@h4969](https://github.com/h4969)

Add your name, LinkedIn and email here before sharing the repository with recruiters.

---

## License

No license file is currently included in this repository. Add one (for example, MIT) to state how others may use the code.
**A full-stack music library, player and AI creation studio: upload and stream songs, write lyrics with Google Gemini, and turn them into audio with ACE-Step.**

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Django](https://img.shields.io/badge/Django-REST_Framework-092E20?logo=django&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?logo=mysql&logoColor=white)
![Gemini](https://img.shields.io/badge/Google_Gemini-Lyrics_AI-4285F4?logo=googlegemini&logoColor=white)
![ACE-Step](https://img.shields.io/badge/ACE--Step-Music_Generation-7B2FF7)
![Axios](https://img.shields.io/badge/Axios-HTTP_Client-5A29E4?logo=axios&logoColor=white)

---

## Table of Contents

1. [Overview](#overview)
2. [Project Highlights](#project-highlights)
3. [Key Features](#key-features)
4. [Technology Stack](#technology-stack)
5. [Architecture Overview](#architecture-overview)
6. [Application Workflow](#application-workflow)
7. [Project Structure](#project-structure)
8. [Screenshots](#screenshots)
9. [Installation and Setup](#installation-and-setup)
10. [Environment Variables](#environment-variables)
11. [API Overview](#api-overview)
12. [Database and Data Management](#database-and-data-management)
13. [Security Considerations](#security-considerations)
14. [Testing and Verification](#testing-and-verification)
15. [Known Limitations](#known-limitations)
16. [Future Enhancements](#future-enhancements)
17. [Technical Highlights and Learning Outcomes](#technical-highlights-and-learning-outcomes)
18. [Developer](#developer)
19. [License](#license)

---

## Overview

AI Music Universe combines a conventional music-library application with two generative AI workflows in a single React + Django project.

**What it does**

- Users register, log in, upload their own songs (MP3, WAV or OGG) and browse songs shared by other users on the platform.
- A persistent bottom audio player with a playback queue lets users listen while navigating between pages.
- Users organize music with favorites, playlists and an automatically recorded listening history.
- The **AI Lyrics Studio** generates original lyrics from a topic, language, genre and mood using Google Gemini, and saves them to a personal lyrics collection.
- **Generate Music** sends saved lyrics plus style choices to an ACE-Step generation service and stores the returned MP3.

**Problem addressed:** creating a song normally involves separate tools for writing lyrics, producing audio and managing a library. This project brings those steps into one authenticated application.

---

## Project Highlights

| Area | What was built |
|---|---|
| Full-stack integration | React single-page app talking to a Django REST Framework API over token-authenticated JSON and multipart requests |
| Backend design | Eight Django apps (`users`, `songs`, `playlists`, `favorites`, `history`, `song_likes`, `ai_lyrics`, `music_generation`), each with its own models, serializers, views and URLs |
| Generative AI (text) | Google Gemini integration through the `google-genai` SDK, wrapped in a service layer with validated inputs and graceful 503 handling |
| Generative AI (audio) | Backend client for an external ACE-Step service: submit job, poll status, download MP3, validate content type, persist to media storage, record job status |
| Audio playback | A shared player built on the HTML5 `<audio>` element, driven by a React context that manages the queue, next/previous and play tracking |
| Data integrity | Per-user querysets, unique constraints for favorites and likes, atomic transactions for play counts and like counters |
| Upload validation | Server-side checks on audio extension and a 10 MB size limit |

---

## Key Features

### Authentication and accounts
- Registration with username, email and password (minimum 8 characters, duplicate emails rejected).
- Token login and logout; logout deletes the server-side token.
- Frontend `AuthContext` restores the session on page load, and a `ProtectedRoute` wrapper redirects unauthenticated visitors to `/login`.
- Backend endpoints for profile retrieval, profile update and password change.

### Music library
- Upload songs with title, artist, genre, language, description and an audio file.
- Server-side search (title or artist) and genre/language filters on a user's own library, with pagination (10 per page, up to 50 via `page_size`).
- Delete uploaded songs. Library queries are scoped to the signed-in user.

### Explore and discovery
- **Explore** lists songs from all users with the same search, genre and language filters.
- **Home** shows popular songs, ordered by like count.
- **Recommended** suggests songs from genres the user has liked, excluding songs they already liked or uploaded.
- Backend also provides a most-played listing.

### Music player
- Persistent player with play/pause, next/previous (wrapping around the queue), a seek bar, elapsed/total time and a volume control.
- `PlayerContext` holds the current song, queue, index and playing state so any page can start playback.
- Each play calls `POST /api/songs/<id>/play/`, which increments the play count and writes a history entry inside one atomic transaction.
- Song cards show a placeholder cover image (the data model has no cover-artwork field).

### Favorites, playlists and history
- Add and remove favorites (one favorite per user and song, enforced by a database constraint) from Home and Explore, with a dedicated Favorites page.
- Create, rename and delete playlists; add and remove songs; duplicate songs in a playlist are rejected.
- Recently Played page lists the user's listening history, newest first, and supports deleting individual entries.

### AI Lyrics Studio (Google Gemini)
- Generate original lyrics from a topic, with a choice of 11 languages (English, Telugu, Hindi, Tamil, Kannada, Malayalam, Bengali, Marathi, Gujarati, Punjabi, Urdu), genre and mood.
- Save lyrics with a title, optionally linking them to an existing song.
- **My Saved Lyrics** page: view, edit and delete saved lyrics, or send them to music generation.
- **Song Details** page shows lyrics saved against that song.
- The backend exposes additional Gemini-powered endpoints (improvement, translation, title suggestions, rhyme suggestions, genre/mood recommendation, summary, emotion analysis, language detection, grammar check, creativity enhancement, rhyme-scheme and theme analysis). See [Known Limitations](#known-limitations) for which of these the current UI uses.
- A text-similarity check against a user's saved lyrics runs locally with Python's `difflib`, without calling Gemini.

### AI Music Generation (ACE-Step)
- Start from saved lyrics and choose language, genre, mood, vocal style (Female, Male, Duet, Instrumental) and tempo (Slow, Medium, Fast).
- The backend records each request in a `GeneratedMusic` table with a status (`pending`, `processing`, `completed`, `failed`), stores the resulting MP3 under `media/generated_music/`, and keeps an error message when generation fails.
- The finished track plays in an audio control on the Generate Music page.

### Settings and interface
- Responsive CSS with media queries, sidebar navigation, top navbar and a shared layout.
- Settings page with preference toggles saved in the browser's `localStorage`.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, JavaScript (ES modules), Vite, React Router 7, Axios, Lucide React, HTML5 and CSS3, HTML5 `<audio>` for playback |
| Backend | Python, Django, Django REST Framework, `django-cors-headers`, `python-decouple`, `python-dotenv`, `requests` |
| Authentication | DRF Token Authentication (`rest_framework.authtoken`) |
| Database | MySQL (via `mysqlclient`) |
| AI services | Google Gemini via the `google-genai` SDK; ACE-Step via an external HTTP generation service |
| Tooling | Git, GitHub, VS Code, npm, Python virtual environments, ESLint |

> `tone` (Tone.js) is listed in `package.json`, but no source file currently imports it. Playback uses the browser's native audio element.

---

## Architecture Overview

```mermaid
flowchart TD
    User([User]) --> UI["React Frontend - Vite SPA"]
    UI --> CTX["Pages, Components and Contexts<br/>AuthContext / PlayerContext"]
    CTX --> SVC["Axios API Services<br/>api.js / songServices.js"]
    SVC -->|"JSON and multipart over HTTP<br/>Authorization: Token"| DRF["Django REST Framework"]

    subgraph Backend["Django Project - config"]
        DRF --> APPS["Django Apps and Business Logic<br/>users, songs, playlists, favorites,<br/>history, song_likes, ai_lyrics, music_generation"]
    end

    APPS --> DB[("MySQL Database")]
    APPS --> MEDIA[("Local media folder<br/>songs and generated_music")]
    APPS -->|"google-genai SDK"| GEMINI["Gemini API<br/>lyrics features"]
    APPS -->|"HTTP, Bearer key<br/>submit, poll, download"| ACE["ACE-Step generation service"]
```

**Design notes**

- The frontend and backend are separate projects (`Web Frontend/` and `Backend/`) that communicate only through the REST API.
- Each Django app owns one domain; `ai_lyrics/services.py` and `music_generation/services.py` isolate the external AI calls from the views.
- Uploaded and generated audio is stored on the local filesystem under `Backend/media/` and served by Django when `DEBUG` is on.
- There are no WebSockets, background workers or cloud infrastructure in the current implementation.

---

## Application Workflow

**Listening**

1. The user logs in and the token is stored in the browser.
2. A page (Home, Explore, Library, and so on) fetches songs through `songServices.js`.
3. Clicking play calls `playSong(song, list)` in `PlayerContext`, which sets the queue.
4. The player loads the song's `audio_file` URL and the frontend posts to `/api/songs/<id>/play/`.
5. The backend increments `play_count` and writes a `ListeningHistory` row, which appears in Recently Played.

**Lyrics to music**

```mermaid
sequenceDiagram
    actor U as User
    participant FE as React App
    participant API as Django API
    participant G as Gemini
    participant A as ACE-Step service

    U->>FE: Topic, language, genre, mood
    FE->>API: POST /api/lyrics/generate/
    API->>G: Prompt via google-genai
    G-->>API: Lyrics text
    API-->>FE: lyrics
    U->>FE: Save lyrics
    FE->>API: POST /api/lyrics/saved/
    U->>FE: Open Generate Music, pick style options
    FE->>API: POST /api/music-generation/generate/
    API->>A: POST /generate/ (lyrics and style)
    A-->>API: job_id
    loop every 10 s, up to 30 min
        API->>A: GET /status/job_id/
    end
    API->>A: GET /download/job_id/
    A-->>API: MP3 audio
    API-->>FE: GeneratedMusic record with audio_file URL
    FE-->>U: Audio player on the page
```

---

## Project Structure

```text
AI-Music-Universe/
├── Backend/
│   ├── manage.py
│   ├── config/              # Django settings, root URLs, WSGI/ASGI
│   ├── users/               # Register, login, logout, profile, change password
│   ├── songs/               # Song model, upload/list/detail, public lists, play count,
│   │                        #   statistics, recommendations, pagination
│   ├── playlists/           # Playlist CRUD, add/remove song
│   ├── favorites/           # Favorite songs
│   ├── history/             # Listening history
│   ├── song_likes/          # Likes and like counters
│   ├── ai_lyrics/           # Gemini service layer, lyrics endpoints, saved lyrics
│   ├── music_generation/    # ACE-Step client, GeneratedMusic model and endpoints
│   └── media/               # songs/ and generated_music/ (uploaded and generated audio)
├── Web Frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── eslint.config.js
│   ├── public/
│   └── src/
│       ├── main.jsx         # Wraps App in AuthProvider and PlayerProvider
│       ├── App.jsx          # Routes, public and protected
│       ├── components/      # AudioPlayer, MusicCard, Navbar, Sidebar, ProtectedRoute
│       ├── context/         # AuthContext, PlayerContext
│       ├── layouts/         # Mainlayout.jsx (sidebar + navbar + player shell)
│       ├── pages/           # Home, Explore, Recommended, Library, Favorites, Playlists,
│       │                    #   RecentlyPlayed, SongDetails, AILyricsStudio, MySavedLyrics,
│       │                    #   GenerateMusic, Profile, Settings, Login, Register
│       └── services/        # api.js (Axios instance), songServices.js (API functions)
└── .gitignore
```

---

## Screenshots

Screenshots have not been added yet. After adding images to a `screenshots/` folder, replace the "Pending" entries below with image links, for example `![Home](screenshots/home.png)`.

| Screen | Status |
|---|---|
| Home dashboard | Pending |
| Explore page | Pending |
| Music library and upload form | Pending |
| Music player | Pending |
| Playlist management | Pending |
| AI Lyrics Studio | Pending |
| Generate Music | Pending |
| Profile page | Pending |

---

## Installation and Setup

### Prerequisites

- Python 3.10 or newer
- Node.js and npm
- MySQL Server
- Git
- A Google Gemini API key (for lyrics features)
- Access to a running ACE-Step generation service (for music generation)

On Linux, building `mysqlclient` also needs the MySQL client headers (for example `libmysqlclient-dev` and `pkg-config` on Debian/Ubuntu).

### 1. Clone the repository

```bash
git clone https://github.com/h4969/AI-Music-Universe.git
cd AI-Music-Universe
```

### 2. Backend setup

```bash
cd Backend

# Create and activate a virtual environment
python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # macOS / Linux

# Install dependencies (the repository does not include a requirements.txt)
pip install django djangorestframework django-cors-headers mysqlclient python-decouple python-dotenv google-genai requests
```

**Create the MySQL database.** `config/settings.py` expects a database named `ai_music_universe` on `localhost:3306`, with the user and password configured in its `DATABASES` block (the committed defaults are placeholders for local development). Update the `USER` and `PASSWORD` values there to match your own MySQL account.

```sql
CREATE DATABASE ai_music_universe CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

**Create `Backend/.env`** with the variables in [Environment Variables](#environment-variables), then:

```bash
python manage.py migrate
python manage.py createsuperuser     # optional, for /admin/
python manage.py runserver
```

The API is served at `http://127.0.0.1:8000/api/`.

### 3. Frontend setup

In a second terminal:

```bash
cd "Web Frontend"
npm install
npm run dev
```

Open **http://localhost:5173**. Use `localhost` rather than `127.0.0.1`, because the backend's CORS allow-list contains `http://localhost:5173`.

The API base URL is set in `Web Frontend/src/services/api.js` (`http://127.0.0.1:8000/api/`). Change it there if your backend runs elsewhere. `GenerateMusic.jsx` also builds media URLs against `http://127.0.0.1:8000`.

Other frontend scripts: `npm run build`, `npm run preview`, `npm run lint`.

> **Troubleshooting (case-sensitive file systems):** `App.jsx` imports `./layouts/MainLayout`, while the file is named `Mainlayout.jsx`. This resolves on Windows but fails on Linux and macOS. If Vite reports it cannot resolve that import, rename the file (`git mv "src/layouts/Mainlayout.jsx" "src/layouts/MainLayout.jsx"`).

### 4. AI integration setup

**Google Gemini (lyrics)**
1. Create an API key in Google AI Studio.
2. Set `GEMINI_API_KEY` and `GEMINI_MODEL` in `Backend/.env`. The model name is read from the environment and has no built-in default.

**ACE-Step (music generation)**
1. `music_generation/services.py` is written for an external ACE-Step HTTP service that exposes `POST /generate/`, `GET /status/<job_id>/` and `GET /download/<job_id>/` and accepts a Bearer key. The code comments describe an ACE-Step API hosted on Kaggle and reached through a bridge.
2. Set `ACESTEP_API_URL` (base URL of that service) and `ACESTEP_API_KEY` in `Backend/.env`.
3. The ACE-Step service itself is not part of this repository.

---

## Environment Variables

Create `Backend/.env`. Never commit this file; `.gitignore` already excludes `.env` files.

```env
# Google Gemini (lyrics features)
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=your_gemini_model_name_here

# ACE-Step generation service (music generation)
ACESTEP_API_URL=https://your-acestep-service.example.com
ACESTEP_API_KEY=your_acestep_api_key_here
```

| Variable | Required | Used for |
|---|---|---|
| `ACESTEP_API_URL` | Required to start the server | Base URL of the ACE-Step service. `settings.py` reads it without a default, so Django will not start if it is missing; use a placeholder value if you are not testing music generation. |
| `ACESTEP_API_KEY` | Required to start the server | Bearer key sent to the ACE-Step service. Same behavior as above. |
| `GEMINI_API_KEY` | Required for lyrics generation | Authenticates calls to Gemini. If missing, lyrics endpoints return a 503 error. |
| `GEMINI_MODEL` | Required for lyrics generation | Gemini model identifier used by every lyrics call. |

The frontend does not use environment variables; its API URL is defined in `src/services/api.js`. There is no `.env.example` file in the repository.

---

## API Overview

All endpoints are under `/api/`. Except for register and login, every endpoint requires the header `Authorization: Token <token>`.

### Authentication and users: `/api/users/`

| Method | Path | Purpose |
|---|---|---|
| POST | `register/` | Create an account |
| POST | `login/` | Obtain an auth token |
| POST | `logout/` | Invalidate the current token |
| GET | `profile/` | Current user's id, username and email |
| PUT, PATCH | `profile/update/` | Update username and email |
| POST | `change-password/` | Change password (verifies the old one) |

### Songs and library: `/api/songs/`

| Method | Path | Purpose |
|---|---|---|
| GET, POST | `` | List the user's songs (`search`, `genre`, `language`, `page`, `page_size`) or upload a song |
| GET, PUT, PATCH, DELETE | `<id>/` | Manage one of the user's own songs |
| POST | `<id>/play/` | Increment play count and record history |
| GET | `<id>/statistics/` | Likes and play count for the user's own song |
| GET | `public/` | Songs from all users, with the same filters |
| GET | `public/<id>/` | Details of any song |
| GET | `popular/` | Ordered by likes |
| GET | `most-played/` | Ordered by play count |
| GET | `recommended/` | Based on genres of songs the user liked |

### Playlists: `/api/playlists/`

| Method | Path | Purpose |
|---|---|---|
| GET, POST | `` | List or create playlists |
| GET, PUT, PATCH, DELETE | `<id>/` | Manage a playlist |
| POST | `<playlist_id>/add-song/` | Add a song (`song_id` in the body) |
| DELETE | `<playlist_id>/remove-song/<song_id>/` | Remove a song |

### Favorites and likes

| Method | Path | Purpose |
|---|---|---|
| GET, POST | `/api/favorites/` | List or add favorites |
| DELETE | `/api/favorites/<id>/` | Remove a favorite |
| GET, POST | `/api/likes/` | List or add likes (updates the song's `likes_count`) |
| DELETE | `/api/likes/<id>/` | Remove a like |

### Listening history: `/api/history/`

| Method | Path | Purpose |
|---|---|---|
| GET, POST | `` | List history (newest first) or add an entry |
| DELETE | `<id>/` | Delete an entry |

### AI lyrics: `/api/lyrics/`

| Method | Path | Purpose |
|---|---|---|
| POST | `generate/` | Generate lyrics (Gemini) |
| POST | `improve/` | Improve lyrics: grammar, rhyming, emotion, flow or creativity (Gemini) |
| POST | `suggest-titles/` | Suggest song titles (Gemini) |
| POST | `suggest-rhymes/` | Rhyming words for a word and language (Gemini) |
| POST | `recommend-genre-mood/` | Suggest genres and moods (Gemini) |
| POST | `translate/` | Translate lyrics (Gemini) |
| POST | `summarize/` | Summarize meaning (Gemini) |
| POST | `analyze-emotion/` | Emotion analysis (Gemini) |
| POST | `detect-language/` | Language detection (Gemini) |
| POST | `check-grammar/` | Grammar and spelling check (Gemini) |
| POST | `enhance-creativity/` | More expressive rewrite (Gemini) |
| POST | `analyze-rhyme-scheme/` | Rhyme-scheme analysis (Gemini) |
| POST | `analyze-theme/` | Theme analysis (Gemini) |
| POST | `check-similarity/` | Similarity against saved lyrics (local, no AI call) |
| GET, POST | `saved/` | List or save lyrics |
| GET, PUT, PATCH, DELETE | `saved/<id>/` | Manage saved lyrics |
| GET | `song/<song_id>/saved/` | Saved lyrics linked to a song |

### AI music generation: `/api/music-generation/`

| Method | Path | Purpose |
|---|---|---|
| POST | `generate/` | Create a generation request and wait for the ACE-Step result |
| GET | `history/` | The user's generated tracks |
| GET | `<id>/` | One generated track |

Django's admin site is available at `/admin/`.

---

## Database and Data Management

MySQL is the configured database. Models:

| Model | Key fields and relationships |
|---|---|
| `User` (Django built-in) | Authentication, plus a DRF `Token` per user |
| `Song` | `user` (owner), `title`, `artist`, `genre`, `language`, `description`, `audio_file`, `likes_count`, `play_count`, `created_at` |
| `Playlist` | `user`, `name`, `description`, many-to-many `songs`, timestamps |
| `Favorite` | `user`, `song`, unique per (user, song) |
| `SongLike` | `user`, `song`, unique per (user, song) |
| `ListeningHistory` | `user`, `song`, `played_at` |
| `Lyrics` | `user`, optional `song`, `title`, `lyrics`, `language`, timestamps |
| `GeneratedMusic` | `user`, `lyrics`, `language`, `genre`, `mood`, `vocal_style`, `tempo`, `status`, `audio_file`, `error_message`, timestamps |

Data-management details:

- Querysets for a user's own songs, playlists, favorites, history, saved lyrics and generated music are filtered by `request.user`.
- Like and play counters are updated with `F()` expressions inside transactions to avoid lost updates.
- Uploaded audio is stored under `media/songs/`; generated audio under `media/generated_music/`.
- Foreign keys use `CASCADE` deletion, so removing a user or song removes dependent rows.

---

## Security Considerations

**Implemented**

- Token authentication with `IsAuthenticated` on all endpoints except registration and login.
- Ownership checks through filtered querysets, so users cannot modify other users' songs, playlists, favorites, history, lyrics or generated music.
- Input validation using DRF serializers: required fields, maximum lengths, `ChoiceField` whitelists for languages, vocal styles, tempo and lyric-improvement types, and audio type and size checks on upload.
- AI keys (Gemini and ACE-Step) are read from environment variables, not from source.
- CORS restricted to `http://localhost:5173`.
- Gemini and ACE-Step failures are caught and returned as controlled error responses (503 for lyrics, 502 for music generation).

**Development-only settings to change before any deployment**

- `settings.py` contains a development `SECRET_KEY` and local MySQL credentials. Move both to environment variables.
- `DEBUG = True` and `ALLOWED_HOSTS = []`.
- The auth token is stored in browser `localStorage`.
- No rate limiting is configured on the AI endpoints.
- Media files are served by Django's development static handler.

---

## Testing and Verification

There are currently no automated tests. Each Django app contains the default `tests.py` stub, and the frontend has no test runner configured.

Available checks:

```bash
# Backend
cd Backend
python manage.py check
python manage.py makemigrations --check --dry-run

# Frontend
cd "Web Frontend"
npm run lint
npm run build
```

The application has been exercised manually through the browser UI and the API. Automated tests are listed under future work.

---

## Known Limitations

- **Likes have no UI.** The likes API, the like counters, Popular and Recommended all work, but the frontend does not yet offer a "like" button, so Recommended stays empty until likes are created through the API.
- **Lyrics UI covers a subset of the lyrics API.** The interface uses generation, saving, editing, deleting and sending lyrics to music generation. Improvement, translation and the other analysis endpoints are implemented in the backend but not yet surfaced in the UI.
- **Music generation is synchronous.** The request stays open while the backend polls the ACE-Step service (every 10 seconds, up to 30 minutes). A production design would move this to a background job queue.
- **Generated tracks are not added to the song library automatically.** They are stored in `GeneratedMusic` and played from the Generate Music page. A history endpoint exists, but there is no history page yet.
- **Profile and Settings pages store data in the browser only** (`localStorage`); they are not synced to the backend. Account details and password change are available through the API.
- **Song cover images** use a placeholder; the `Song` model has no cover field.
- **Songs are visible to all signed-in users** through Explore, regardless of who uploaded them.

---

## Future Enhancements

These are planned ideas, not completed features.

- Like button in the UI and richer personalized recommendations.
- Expose the remaining AI lyrics tools (improve, translate, title and rhyme suggestions) in the Lyrics Studio.
- Background task queue and progress indicator for music generation, plus a generated-music history page and one-click "add to library".
- Cover-art upload and display.
- Persistent queue management (reorder, add to queue) and shuffle/repeat modes.
- Listening analytics (top artists and genres over time).
- Automated tests (Django `APITestCase`, React Testing Library) and a CI workflow.
- Environment-based settings, a `requirements.txt`, and a documented deployment path.
- Pagination and query optimization for larger libraries.

---

## Technical Highlights and Learning Outcomes

| Concept | Where it appears in this project |
|---|---|
| Full-stack development | React SPA consuming a Django REST API end to end |
| React architecture | Route-level pages, reusable components, context providers for auth and playback, protected routes |
| REST API design | Resource-based endpoints, DRF generic views, serializers, pagination, query-parameter filtering |
| Relational data modeling | Foreign keys, many-to-many playlists, unique constraints, cascade rules, migrations per app |
| Authentication and authorization | Token auth, request interceptor that attaches the token, per-user data scoping |
| Audio playback | Shared `<audio>` element with queue management, seek, volume and play tracking |
| File upload and media handling | Multipart upload, type and size validation, `FileField` storage, downloaded AI audio saved through `ContentFile` |
| AI API integration | Prompted Gemini calls via a service layer with environment-based credentials |
| External service orchestration | Submit, poll and download workflow against ACE-Step with timeouts, status mapping and error capture |
| Error handling and validation | Serializer validation, controlled 4xx/5xx responses, user-facing error messages in the UI |
| Data consistency | Atomic transactions and `F()` expressions for counters |

---

## Developer

**GitHub:** [@h4969](https://github.com/h4969)

Add your name, LinkedIn and email here before sharing the repository with recruiters.

