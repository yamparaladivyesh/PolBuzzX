from fastapi import APIRouter

from app.schemas.comparison_schema import ComparisonRequest

from app.services.comparison_service import (
    compare_candidates,
    get_all_leaders,
    get_same_state_leaders
)


router = APIRouter(
    prefix="/api",
    tags=["Candidate Comparison"]
)


# =====================================
# GET ALL LEADERS
# =====================================

@router.get("/leaders")

def leaders():

    return get_all_leaders()


# =====================================
# GET SAME STATE LEADERS
# =====================================

@router.get("/related-leaders/{leader_name}")

def related_leaders(leader_name: str):

    return get_same_state_leaders(
        leader_name
    )


# =====================================
# CANDIDATE COMPARISON
# =====================================

@router.post("/candidate-comparison")

def candidate_comparison(
    request: ComparisonRequest
):

    return compare_candidates(
        request.candidate1,
        request.candidate2
    )