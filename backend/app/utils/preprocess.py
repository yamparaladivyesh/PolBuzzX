import re
import nltk

from nltk.corpus import stopwords


# =====================================
# DOWNLOAD ONLY IF NOT AVAILABLE
# =====================================

try:

    nltk.data.find(
        "corpora/stopwords"
    )

except LookupError:

    nltk.download(
        "stopwords"
    )


# =====================================
# STOPWORDS
# =====================================

stop_words = set(
    stopwords.words("english")
)


# =====================================
# PREPROCESS FUNCTION
# =====================================

def preprocess_text(text):

    # ---------------------------------
    # LOWERCASE
    # ---------------------------------

    text = text.lower()


    # ---------------------------------
    # REMOVE URLS
    # ---------------------------------

    text = re.sub(
        r"http\S+",
        "",
        text
    )


    # ---------------------------------
    # REMOVE SPECIAL CHARACTERS
    # ---------------------------------

    text = re.sub(
        r"[^a-zA-Z\s]",
        "",
        text
    )


    # ---------------------------------
    # TOKENIZE
    # ---------------------------------

    words = text.split()


    # ---------------------------------
    # REMOVE STOPWORDS
    # ---------------------------------

    words = [

        word

        for word in words

        if word not in stop_words
    ]


    # ---------------------------------
    # JOIN WORDS
    # ---------------------------------

    return " ".join(words)