"""
preprocess.py

Reusable text preprocessing utilities for PolBuzzX.
This module is used during model training and backend prediction.

Purpose:
Clean political tweet text before feeding into ML models.
"""

import re
import nltk

from nltk.corpus import stopwords

# Download stopwords

nltk.download("stopwords")

# Load stopwords

STOP_WORDS = set(stopwords.words("english"))

def clean_text(text):
    """
    Clean tweet text by:
    - Removing URLs
    - Removing mentions
    - Removing hashtags symbol
    - Removing punctuation
    - Removing numbers
    - Lowercasing
    - Removing stopwords
    """

    # Convert to string
    text = str(text)

    # Remove URLs
    text = re.sub(r"http\S+", "", text)

    # Remove mentions
    text = re.sub(r"@\w+", "", text)

    # Remove hashtag symbol
    text = re.sub(r"#", "", text)

    # Remove special characters and numbers
    text = re.sub(r"[^a-zA-Z\s]", "", text)

    # Convert to lowercase
    text = text.lower()

    # Tokenization
    words = text.split()

    # Remove stopwords
    words = [word for word in words if word not in STOP_WORDS]

    # Join words back
    cleaned_text = " ".join(words)

    return cleaned_text
