import pandas as pd

from collections import Counter

from app.services.prediction_service import predict_sentiment


# =====================================
# LOAD DATASET
# =====================================

df = pd.read_csv(
    "app/data/election_tweets.csv"
)


# =====================================
# CONVERT TIMESTAMP
# =====================================

df["timestamp"] = pd.to_datetime(
    df["timestamp"],
    errors="coerce"
)


# =====================================
# ANALYZE TREND
# =====================================

def analyze_trend(category, value):


    # ---------------------------------
    # DYNAMIC FILTERING
    # ---------------------------------

    if category not in df.columns:

        return {
            "error":
            "Invalid category"
        }


    filtered_df = df[

        df[category]

        .astype(str)

        .str.lower()

        ==

        value.lower()
    ]


    # ---------------------------------
    # EMPTY CHECK
    # ---------------------------------

    if filtered_df.empty:

        return {
            "error":
            "No data found"
        }


    # ---------------------------------
    # LIMIT DATA
    # ---------------------------------

    filtered_df = filtered_df.head(300)


    # ---------------------------------
    # GET TWEETS
    # ---------------------------------

    tweets = filtered_df[
        "tweet"
    ].tolist()


    # ---------------------------------
    # PREDICT SENTIMENTS
    # ---------------------------------

    sentiments = []


    for tweet in tweets:

        result = predict_sentiment(
            tweet
        )

        sentiments.append(
            result["sentiment"]
        )


    # ---------------------------------
    # SENTIMENT COUNTS
    # ---------------------------------

    positive = sentiments.count(
        "Positive"
    )

    negative = sentiments.count(
        "Negative"
    )

    neutral = sentiments.count(
        "Neutral"
    )


    # ---------------------------------
    # TOP TOPICS
    # ---------------------------------

    top_topics_raw = Counter(

        filtered_df["topic"]

    ).most_common(5)


    top_topics = [

        {
            "topic": topic,
            "count": count
        }

        for topic, count
        in top_topics_raw
    ]


    # ---------------------------------
    # TIMELINE DATA
    # ---------------------------------

    timeline_raw = (

        filtered_df

        .groupby(
            filtered_df["timestamp"].dt.date
        )

        .size()
    )


    timeline_data = [

        {

            "date": str(date),

            "count": int(count)
        }

        for date, count
        in timeline_raw.items()
    ]


    # ---------------------------------
    # RECENT TWEETS
    # ---------------------------------

    recent_tweets = (

        filtered_df

        .sort_values(
            by="timestamp",
            ascending=False
        )

        [["tweet", "timestamp"]]

        .head(10)

        .to_dict(orient="records")
    )


    # ---------------------------------
    # RETURN RESPONSE
    # ---------------------------------

    return {

        "total_tweets": len(tweets),

        "sentiment": {

            "positive": positive,

            "negative": negative,

            "neutral": neutral
        },

        "top_topics": top_topics,

        "timeline_data": timeline_data,

        "recent_tweets": recent_tweets
    }