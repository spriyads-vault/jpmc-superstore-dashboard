from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health():
    resp = client.get("/health")
    assert resp.status_code == 200
    assert resp.json() == {"status": "ok"}


def test_sales_by_region_returns_all_four():
    resp = client.get("/api/sales-by-region")
    assert resp.status_code == 200
    body = resp.json()
    assert body["count"] == 4
    regions = {item["region"] for item in body["data"]}
    assert regions == {"West", "East", "Central", "South"}


def test_sales_sorted_descending():
    resp = client.get("/api/sales-by-region")
    values = [item["total_sales"] for item in resp.json()["data"]]
    assert values == sorted(values, reverse=True)


def test_profit_by_category_returns_all_three():
    resp = client.get("/api/profit-by-category")
    assert resp.status_code == 200
    body = resp.json()
    assert body["count"] == 3
    categories = {item["category"] for item in body["data"]}
    assert categories == {"Furniture", "Office Supplies", "Technology"}


def test_profit_sorted_descending():
    resp = client.get("/api/profit-by-category")
    values = [item["total_profit"] for item in resp.json()["data"]]
    assert values == sorted(values, reverse=True)


def test_profit_values_are_valid_floats():
    resp = client.get("/api/profit-by-category")
    for item in resp.json()["data"]:
        assert isinstance(item["total_profit"], float)
        assert isinstance(item["category"], str)


def test_sales_filtered_by_west():
    resp = client.get("/api/sales-by-region", params={"region": "West"})
    assert resp.status_code == 200
    body = resp.json()
    assert body["count"] == 1
    assert body["data"][0]["region"] == "West"
    assert body["data"][0]["total_sales"] > 0


def test_profit_filtered_by_region():
    resp = client.get("/api/profit-by-category", params={"region": "East"})
    assert resp.status_code == 200
    body = resp.json()
    assert body["count"] == 3


def test_invalid_region_returns_400():
    resp = client.get("/api/sales-by-region", params={"region": "Mars"})
    assert resp.status_code == 400


def test_empty_region_returns_400():
    resp = client.get("/api/sales-by-region", params={"region": ""})
    assert resp.status_code == 400
