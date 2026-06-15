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
# GET ALL LEADERS
# =====================================

def get_all_leaders():

    leaders = (

        df["leader"]

        .dropna()

        .unique()

        .tolist()
    )

    leaders.sort()

    return leaders


# =====================================
# GET SAME STATE LEADERS
# =====================================

def get_same_state_leaders(
    leader_name
):

    selected_df = df[

        df["leader"] == leader_name
    ]


    if selected_df.empty:

        return []


    state = selected_df.iloc[0]["state"]


    related_leaders = (

        df[
            df["state"] == state
        ]["leader"]

        .dropna()

        .unique()

        .tolist()
    )


    # REMOVE SELECTED LEADER

    related_leaders = [

        leader

        for leader in related_leaders

        if leader != leader_name
    ]


    related_leaders.sort()

    return related_leaders


# =====================================
# ANALYZE SINGLE CANDIDATE
# =====================================

def analyze_candidate(candidate):

    filtered_df = df[

        df["leader"] == candidate
    ]


    # ---------------------------------
    # EMPTY CHECK
    # ---------------------------------

    if filtered_df.empty:

        return {

            "error":
            "Candidate not found"
        }


    filtered_df = filtered_df.head(300)


    tweets = filtered_df[
        "tweet"
    ].tolist()


    sentiments = []


    for tweet in tweets:

        result = predict_sentiment(
            tweet
        )

        sentiments.append(
            result["sentiment"]
        )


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

    timeline_data = (

        filtered_df["timestamp"]

        .value_counts()

        .head(10)

        .to_dict()
    )


    # ---------------------------------
    # RETURN
    # ---------------------------------

    return {

        "candidate": candidate,

        "total_tweets": len(tweets),

        "sentiment": {

            "positive": positive,

            "negative": negative,

            "neutral": neutral
        },

        "top_topics": top_topics,

        "timeline_data": timeline_data,

        "recent_tweets": tweets[:5]
    }


# =====================================
# COMPARE CANDIDATES
# =====================================

def compare_candidates(
    candidate1,
    candidate2
):

    data1 = analyze_candidate(
        candidate1
    )

    data2 = analyze_candidate(
        candidate2
    )


    return {

        "candidate1": data1,

        "candidate2": data2
    }