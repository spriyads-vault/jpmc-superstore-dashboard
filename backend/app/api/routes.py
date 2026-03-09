import logging

from fastapi import APIRouter, HTTPException, Query

from app.schemas.models import (
    ProfitByCategoryItem,
    ProfitByCategoryResponse,
    SalesByRegionItem,
    SalesByRegionResponse,
)
from app.services.data_processor import VALID_REGIONS, profit_by_category, sales_by_region

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api")


def _validate_region(region: str | None) -> str | None:
    if region is not None and region not in VALID_REGIONS:
        raise HTTPException(status_code=400, detail=f"invalid region: {region}")
    return region


@router.get("/sales-by-region", response_model=SalesByRegionResponse)
def get_sales_by_region(region: str | None = Query(default=None)):
    region = _validate_region(region)
    try:
        data = sales_by_region(region=region)
    except Exception as exc:
        logger.exception("failed to aggregate sales")
        raise HTTPException(status_code=500, detail="data processing error") from exc
    items = [SalesByRegionItem(**row) for row in data]
    return SalesByRegionResponse(data=items, count=len(items))


@router.get("/profit-by-category", response_model=ProfitByCategoryResponse)
def get_profit_by_category(region: str | None = Query(default=None)):
    region = _validate_region(region)
    try:
        data = profit_by_category(region=region)
    except Exception as exc:
        logger.exception("failed to aggregate profit")
        raise HTTPException(status_code=500, detail="data processing error") from exc
    items = [ProfitByCategoryItem(**row) for row in data]
    return ProfitByCategoryResponse(data=items, count=len(items))
