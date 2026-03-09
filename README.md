# Superstore Sales Analytics Dashboard

Full-stack analytics application delivering visualised insights from a Superstore sales dataset in Apache Arrow format. The backend performs server-side aggregation using Polars and serves results via a FastAPI REST API. The frontend renders interactive charts using React, TypeScript, and Recharts.

## Prerequisites

- Python 3.11+
- Node.js 20.19+ (or 22.12+)
- The `superstore.arrow` dataset in the project root

## Setup

### 1. Prepare the dataset

Copy the Arrow file from the project root into the backend directory:

```bash
cp superstore.arrow backend/superstore.arrow
```

### 2. Start the backend

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

The API will be available at `http://localhost:8000`. Verify with:

```bash
curl http://localhost:8000/health
```

### 3. Start the frontend

In a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

The dashboard will be available at `http://localhost:5173`.

### 4. Run tests

```bash
cd backend
pytest tests/test_api.py -v
```
