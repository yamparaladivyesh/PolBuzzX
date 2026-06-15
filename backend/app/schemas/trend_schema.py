from pydantic import BaseModel


class TrendRequest(BaseModel):

    category: str

    value: str