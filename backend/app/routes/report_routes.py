from fastapi import APIRouter
from fastapi.responses import FileResponse

from app.schemas.trend_schema import TrendRequest
from app.schemas.comparison_schema import ComparisonRequest

from app.services.report_service import (
    generate_trend_report,
    generate_comparison_report
)


router = APIRouter(
    prefix="/api",
    tags=["Reports"]
)


# =====================================
# TREND REPORT
# =====================================

@router.post("/download-trend-report")
def download_trend_report(request: TrendRequest):

    file_path = generate_trend_report(
        request.type,
        request.value
    )

    return FileResponse(
        path=file_path,
        filename="trend_report.pdf",
        media_type="application/pdf"
    )


# =====================================
# COMPARISON REPORT
# =====================================

@router.post("/download-comparison-report")
def download_comparison_report(
    request: ComparisonRequest
):

    file_path = generate_comparison_report(
        request.candidate1,
        request.candidate2
    )

    return FileResponse(
        path=file_path,
        filename="comparison_report.pdf",
        media_type="application/pdf"
    )