from pydantic import BaseModel


class SalesByRegionItem(BaseModel):
    region: str
    total_sales: float


class ProfitByCategoryItem(BaseModel):
    category: str
    total_profit: float


class SalesByRegionResponse(BaseModel):
    data: list[SalesByRegionItem]
    count: int


class ProfitByCategoryResponse(BaseModel):
    data: list[ProfitByCategoryItem]
    count: int
