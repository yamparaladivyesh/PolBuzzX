from fastapi import APIRouter

from app.schemas.request_schema import TweetRequest

from app.services.prediction_service import predict_sentiment


router = APIRouter(
    prefix="/api",
    tags=["Tweet Analysis"]
)


@router.post("/analyze")

def analyze(request: TweetRequest):

    return predict_sentiment(
        request.tweet
    )