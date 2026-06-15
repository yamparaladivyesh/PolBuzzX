from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.analyze import router as analyze_router
from app.routes.filter_routes import router as filter_router
from app.routes.trend_analysis import router as trend_router
from app.routes.candidate_comparison import router as comparison_router
from app.routes.report_routes import router as report_router


# =====================================
# FASTAPI APP
# =====================================

app = FastAPI(
    title="PolBuzzX API",
    version="1.0.0"
)


# =====================================
# ENABLE CORS
# =====================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =====================================
# REGISTER ROUTES
# =====================================

app.include_router(analyze_router)

app.include_router(filter_router)

app.include_router(trend_router)

app.include_router(comparison_router)

app.include_router(report_router)


# =====================================
# HOME ROUTE
# =====================================

@app.get("/")
def home():

    return {
        "message": "PolBuzzX Backend Running Successfully"
    }