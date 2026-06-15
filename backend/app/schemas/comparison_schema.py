from pydantic import BaseModel


class ComparisonRequest(BaseModel):

    candidate1: str
    candidate2: str