
import os
from google import genai
from difflib import SequenceMatcher
import re

def generate_song_lyrics(topic, language, genre, mood):

    api_key = os.getenv("GEMINI_API_KEY")
    model = os.getenv("GEMINI_MODEL")

    if not api_key:
        raise ValueError("Gemini API key is missing.")

    if not model:
        raise ValueError("Gemini model is missing.")

    client = genai.Client(api_key=api_key)

    prompt = f"""
    Write original song lyrics using these details:

    Topic: {topic}
    Language: {language}
    Genre: {genre}
    Mood: {mood}

    Requirements:
    - Create original lyrics.
    - Include a suitable title.
    - Organize lyrics into verses and chorus.
    - Match the requested language and mood.
    - Do not copy existing copyrighted song lyrics.
    - Return only the title and lyrics.
    """

    response = client.models.generate_content(
        model=model,
        contents=prompt
    )

    if not response.text:
        raise ValueError("The AI did not return any lyrics.")

    return response.text

def improve_song_lyrics(lyrics, improvement_type):

    api_key = os.getenv("GEMINI_API_KEY")
    model = os.getenv("GEMINI_MODEL")

    if not api_key:
        raise ValueError("Gemini API key is missing.")

    if not model:
        raise ValueError("Gemini model is missing.")

    client = genai.Client(api_key=api_key)

    prompt = f"""
    Improve the following original song lyrics.

    Improvement requested: {improvement_type}

    Original lyrics:
    {lyrics}

    Requirements:
    - Preserve the original meaning.
    - Improve the requested aspect.
    - Maintain the original language.
    - Keep the lyrics creative and natural.
    - Do not copy existing copyrighted song lyrics.
    - Return only the improved lyrics.
    """

    response = client.models.generate_content(
        model=model,
        contents=prompt
    )

    if not response.text:
        raise ValueError("The AI did not return improved lyrics.")

    return response.text


def generate_song_titles(lyrics):

    api_key = os.getenv("GEMINI_API_KEY")
    model = os.getenv("GEMINI_MODEL")

    if not api_key:
        raise ValueError("Gemini API key is missing.")

    if not model:
        raise ValueError("Gemini model is missing.")

    client = genai.Client(api_key=api_key)

    prompt = f"""
    Suggest 5 creative and meaningful song titles
    based on the following original lyrics.

    Lyrics:
    {lyrics}

    Requirements:
    - Understand the meaning and emotion of the lyrics.
    - Suggest unique and memorable titles.
    - Match the language of the lyrics.
    - Avoid copying existing copyrighted song titles.
    - Return only a numbered list of 5 titles.
    """

    response = client.models.generate_content(
        model=model,
        contents=prompt
    )

    if not response.text:
        raise ValueError("The AI did not return song titles.")

    return response.text

def generate_rhyme_suggestions(word, language):

    api_key = os.getenv("GEMINI_API_KEY")
    model = os.getenv("GEMINI_MODEL")

    if not api_key:
        raise ValueError("Gemini API key is missing.")

    if not model:
        raise ValueError("Gemini model is missing.")

    client = genai.Client(api_key=api_key)

    prompt = f"""
    Suggest 10 useful rhyming words or short phrases
    for the given word.

    Word: {word}
    Language: {language}

    Requirements:
    - Match the requested language.
    - Include natural-sounding rhymes.
    - Prefer words useful in song lyrics.
    - Return only a numbered list.
    """

    response = client.models.generate_content(
        model=model,
        contents=prompt
    )

    if not response.text:
        raise ValueError("The AI did not return rhyme suggestions.")

    return response.text

def recommend_genre_and_mood(lyrics):

    api_key = os.getenv("GEMINI_API_KEY")
    model = os.getenv("GEMINI_MODEL")

    if not api_key:
        raise ValueError("Gemini API key is missing.")

    if not model:
        raise ValueError("Gemini model is missing.")

    client = genai.Client(api_key=api_key)

    prompt = f"""
    Analyze the following original song lyrics.

    Lyrics:
    {lyrics}

    Recommend suitable music genres and moods.

    Requirements:
    - Suggest 3 suitable music genres.
    - Suggest 3 suitable moods.
    - Explain briefly why they match the lyrics.
    - Consider the emotions and meaning of the lyrics.
    - Return the result in a clear format.
    """

    response = client.models.generate_content(
        model=model,
        contents=prompt
    )

    if not response.text:
        raise ValueError("The AI did not return recommendations.")

    return response.text

def translate_song_lyrics(lyrics, target_language):

    api_key = os.getenv("GEMINI_API_KEY")
    model = os.getenv("GEMINI_MODEL")

    if not api_key:
        raise ValueError("Gemini API key is missing.")

    if not model:
        raise ValueError("Gemini model is missing.")

    client = genai.Client(api_key=api_key)

    prompt = f"""
    Translate the following song lyrics into {target_language}.

    Original lyrics:
    {lyrics}

    Requirements:
    - Preserve the original meaning and emotions.
    - Maintain verses and chorus structure.
    - Use natural and expressive language.
    - Make the translated lyrics suitable for singing.
    - Do not add unrelated content.
    - Do not copy existing copyrighted song lyrics.
    - Return only the translated lyrics.
    """

    response = client.models.generate_content(
        model=model,
        contents=prompt
    )

    if not response.text:
        raise ValueError("The AI did not return translated lyrics.")

    return response.text
def summarize_song_lyrics(lyrics):

    api_key = os.getenv("GEMINI_API_KEY")
    model = os.getenv("GEMINI_MODEL")

    if not api_key:
        raise ValueError("Gemini API key is missing.")

    if not model:
        raise ValueError("Gemini model is missing.")

    client = genai.Client(api_key=api_key)

    prompt = f"""
    Analyze and summarize the following song lyrics.

    Lyrics:
    {lyrics}

    Requirements:
    - Explain the main meaning of the song.
    - Identify the emotions and feelings.
    - Explain the story or message behind the lyrics.
    - Use simple and clear language.
    - Keep the summary concise.
    - Do not reproduce the lyrics.
    - Return only the summary.
    """

    response = client.models.generate_content(
        model=model,
        contents=prompt
    )

    if not response.text:
        raise ValueError("The AI did not return a summary.")

    return response.text

def analyze_lyrics_emotion(lyrics):

    api_key = os.getenv("GEMINI_API_KEY")
    model = os.getenv("GEMINI_MODEL")

    if not api_key:
        raise ValueError("Gemini API key is missing.")

    if not model:
        raise ValueError("Gemini model is missing.")

    client = genai.Client(api_key=api_key)

    prompt = f"""
    Analyze the emotions expressed in these song lyrics:

    Lyrics:
    {lyrics}

    Identify:
    1. The main emotion.
    2. Other emotions present.
    3. A short explanation of why these emotions are expressed.

    Possible emotions include happiness, sadness, love, romance,
    anger, hope, nostalgia, loneliness, and excitement.

    Return a clear and simple analysis.
    Do not rewrite the lyrics.
    """

    response = client.models.generate_content(
        model=model,
        contents=prompt
    )

    if not response.text:
        raise ValueError("The AI did not return an emotion analysis.")

    return response.text

def detect_lyrics_language(lyrics):

    api_key = os.getenv("GEMINI_API_KEY")
    model = os.getenv("GEMINI_MODEL")

    if not api_key:
        raise ValueError("Gemini API key is missing.")

    if not model:
        raise ValueError("Gemini model is missing.")

    client = genai.Client(api_key=api_key)

    prompt = f"""
    Identify the language used in these song lyrics.

    Lyrics:
    {lyrics}

    Return:
    1. Detected language name.
    2. Language code (if known).
    3. Confidence level (High, Medium, or Low).

    If multiple languages are present, identify them all.
    Do not translate or rewrite the lyrics.
    """

    response = client.models.generate_content(
        model=model,
        contents=prompt
    )

    if not response.text:
        raise ValueError("The AI did not detect the lyrics language.")

    return response.text

def check_lyrics_grammar(lyrics):

    api_key = os.getenv("GEMINI_API_KEY")
    model = os.getenv("GEMINI_MODEL")

    if not api_key:
        raise ValueError("Gemini API key is missing.")

    if not model:
        raise ValueError("Gemini model is missing.")

    client = genai.Client(api_key=api_key)

    prompt = f"""
    Check the following song lyrics for grammar and spelling errors.

    Lyrics:
    {lyrics}

    Perform these tasks:
    1. Identify grammar mistakes.
    2. Identify spelling mistakes.
    3. Provide the complete corrected lyrics.
    4. Explain the important corrections.

    Important:
    - Preserve the original meaning and emotions.
    - Preserve the song structure and line breaks.
    - Do not unnecessarily change correct sentences.
    - If there are no mistakes, clearly mention that.

    Return the results in clear sections:
    Grammar Mistakes:
    Spelling Mistakes:
    Corrected Lyrics:
    Explanation:
    """

    response = client.models.generate_content(
        model=model,
        contents=prompt
    )

    if not response.text:
        raise ValueError("The AI did not return grammar corrections.")

    return response.text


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

def enhance_lyrics_creativity(lyrics):

    api_key = os.getenv("GEMINI_API_KEY")
    model = os.getenv("GEMINI_MODEL")

    client = genai.Client(api_key=api_key)

    prompt = f"""
    Improve the creativity of the following song lyrics.

    Requirements:
    - Make the lyrics more poetic and expressive.
    - Improve emotional depth.
    - Use creative vocabulary.
    - Preserve the original meaning.
    - Maintain the original language.
    - Return only the enhanced lyrics.

    Original Lyrics:
    {lyrics}
    """

    response = client.models.generate_content(
        model=model,
        contents=prompt
    )

    if not response.text:
        raise Exception("Lyrics enhancement failed")

    return response.text

def analyze_rhyme_scheme(lyrics):

    api_key = os.getenv("GEMINI_API_KEY")
    model = os.getenv("GEMINI_MODEL")

    client = genai.Client(api_key=api_key)

    prompt = f"""
    Analyze the rhyme scheme of these song lyrics.

    Requirements:
    - Identify the rhyme scheme (AABB, ABAB, ABCB, etc.).
    - Identify the ending words of each line.
    - Group rhyming lines.
    - Highlight lines that do not rhyme.
    - Suggest improvements for better rhyming.

    Lyrics:
    {lyrics}

    Return the analysis in a clear, structured format.
    """

    response = client.models.generate_content(
        model=model,
        contents=prompt
    )

    if not response.text:
        raise Exception("Rhyme scheme analysis failed")

    return response.text

def analyze_lyrics_theme(lyrics):

    api_key = os.getenv("GEMINI_API_KEY")
    model = os.getenv("GEMINI_MODEL")

    client = genai.Client(api_key=api_key)

    prompt = f"""
    Analyze the themes of the following song lyrics.

    Requirements:
    - Identify the main theme.
    - Identify secondary themes.
    - Explain the story behind the lyrics.
    - Highlight important messages and ideas.
    - Suggest related themes for creative development.
    - Preserve the original meaning.

    Lyrics:
    {lyrics}

    Return the analysis in a clear, structured format.
    """

    response = client.models.generate_content(
        model=model,
        contents=prompt
    )

    if not response.text:
        raise Exception("Lyrics theme analysis failed")

    return response.text