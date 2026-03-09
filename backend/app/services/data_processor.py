import logging
import threading
from pathlib import Path

import polars as pl

logger = logging.getLogger(__name__)

ARROW_PATH = Path(__file__).resolve().parent.parent.parent / "superstore.arrow"

_df: pl.DataFrame | None = None
_lock = threading.Lock()

VALID_REGIONS = {"West", "East", "Central", "South"}
REQUIRED_COLUMNS = {"Region", "Category", "Sales", "Profit"}


def _load() -> pl.DataFrame:
    global _df
    if _df is None:
        with _lock:
            if _df is None:  # double check after aquiring lock
                if not ARROW_PATH.exists():
                    raise FileNotFoundError(f"dataset not found: {ARROW_PATH}")
                _df = pl.read_ipc_stream(ARROW_PATH)
                missing = REQUIRED_COLUMNS - set(_df.columns)
                if missing:
                    raise ValueError(f"dataset missing columns: {missing}")
                logger.info("loaded %d rows from %s", len(_df), ARROW_PATH.name)
    return _df


def sales_by_region(region: str | None = None) -> list[dict]:
    df = _load()
    if region:
        df = df.filter(pl.col("Region") == region)
    return (
        df.group_by("Region")
        .agg(pl.col("Sales").sum().alias("total_sales"))
        .sort("total_sales", descending=True)
        .with_columns(pl.col("total_sales").round(2))
        .rename({"Region": "region"})
        .to_dicts()
    )


def profit_by_category(region: str | None = None) -> list[dict]:
    df = _load()
    if region:  # pre-filter before aggreagation
        df = df.filter(pl.col("Region") == region)
    return (
        df.group_by("Category")
        .agg(pl.col("Profit").sum().alias("total_profit"))
        .sort("total_profit", descending=True)
        .with_columns(pl.col("total_profit").round(2))
        .rename({"Category": "category"})
        .to_dicts()
    )
