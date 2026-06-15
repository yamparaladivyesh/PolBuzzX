import os
import joblib

from app.utils.preprocess import preprocess_text


# =====================================
# BASE DIRECTORY
# =====================================

BASE_DIR = os.path.dirname(
    os.path.dirname(
        os.path.dirname(__file__)
    )
)


# =====================================
# MODEL PATHS
# =====================================

MODEL_PATH = os.path.join(
    BASE_DIR,
    "app",
    "model",
    "saved",
    "sentiment_model.pkl"
)

VECTORIZER_PATH = os.path.join(
    BASE_DIR,
    "app",
    "model",
    "saved",
    "vectorizer.pkl"
)


# =====================================
# LOAD MODEL ONLY ONCE
# =====================================

model = joblib.load(
    MODEL_PATH
)

vectorizer = joblib.load(
    VECTORIZER_PATH
)


# =====================================
# PREDICT SENTIMENT
# =====================================

def predict_sentiment(text):

    # ---------------------------------
    # PREPROCESS TEXT
    # ---------------------------------

    cleaned_text = preprocess_text(
        text
    )


    # ---------------------------------
    # VECTORIZE
    # ---------------------------------

    vectorized_text = vectorizer.transform(
        [cleaned_text]
    )


    # ---------------------------------
    # PREDICT
    # ---------------------------------

    prediction = model.predict(
        vectorized_text
    )[0]


    # ---------------------------------
    # CONFIDENCE
    # ---------------------------------

    confidence = max(

        model.predict_proba(
            vectorized_text
        )[0]

    ) * 100


    # ---------------------------------
    # RETURN RESPONSE
    # ---------------------------------

    return {

        "sentiment": prediction,

        "confidence": round(
            confidence,
            2
        )
    }