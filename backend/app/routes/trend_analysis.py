from fastapi import APIRouter

from app.schemas.trend_schema import TrendRequest

from app.services.trend_service import analyze_trend


router = APIRouter(
    prefix="/api",
    tags=["Trend Analysis"]
)


@router.post("/trend-analysis")

def trend_analysis(
    request: TrendRequest
):

    return analyze_trend(

        request.category,

        request.value
    )