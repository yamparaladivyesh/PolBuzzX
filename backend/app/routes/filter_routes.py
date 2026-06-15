from fastapi import APIRouter

import pandas as pd


router = APIRouter(
    prefix="/api",
    tags=["Filters"]
)


# ====================================
# LOAD DATASET
# ====================================

df = pd.read_csv(
    "app/data/election_tweets.csv"
)


# ====================================
# EXCLUDED COLUMNS
# ====================================

EXCLUDED_COLUMNS = [
    "tweet",
    "timestamp"
]


# ====================================
# GET FILTER CATEGORIES
# ====================================

@router.get("/filter-categories")

def get_filter_categories():

    columns = [

        col

        for col in df.columns

        if col not in EXCLUDED_COLUMNS
    ]

    columns.sort()

    return columns


# ====================================
# GET FILTER VALUES
# ====================================

@router.get("/filter-values/{category}")

def get_filter_values(category: str):

    if category not in df.columns:

        return {
            "error":
            "Invalid category"
        }


    values = (

        df[category]

        .dropna()

        .astype(str)

        .unique()

        .tolist()
    )


    values.sort()

    return values


# ====================================
# GET RELATED LEADERS
# ====================================

@router.get("/related-leaders/{leader}")

def get_related_leaders(
    leader: str
):

    filtered = df[

        df["leader"] == leader
    ]


    if filtered.empty:

        return {
            "error":
            "Leader not found"
        }


    state = filtered.iloc[0]["state"]


    related = (

        df[
            df["state"] == state
        ]["leader"]

        .dropna()

        .unique()

        .tolist()
    )


    related = [

        x for x in related

        if x != leader
    ]


    related.sort()

    return related