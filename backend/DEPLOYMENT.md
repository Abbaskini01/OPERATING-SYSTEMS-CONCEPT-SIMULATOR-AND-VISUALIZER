# Backend Configuration

## Render Deployment
- Root Directory: `backend`
- Build Command: `pip install -r requirements.txt`
- Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`

## Vercel Deployment
Vercel does not support Python directly. Use Render, Railway, or similar platforms.

## Local Development
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

## Environment Variables
- `ALLOWED_ORIGINS` - Comma-separated list of allowed CORS origins (optional)
  Example: `https://yourdomain.com,https://app.yourdomain.com`

## API Endpoints
- GET `/` - Welcome message
- GET `/health` - Health check
- GET `/docs` - Swagger UI documentation
- GET `/openapi.json` - OpenAPI schema

### CPU Scheduling
- POST `/cpu/solve` - Run CPU scheduling algorithm

### Process Synchronization
- POST `/sync/producer-consumer` - Producer-Consumer problem
- POST `/sync/readers-writers` - Readers-Writers problem
- POST `/sync/dining-philosophers` - Dining Philosophers problem

### Deadlock Handling
- POST `/deadlock/banker` - Banker's algorithm
- POST `/deadlock/detection` - Deadlock detection
- POST `/deadlock/rag` - Resource Allocation Graph analysis

### Memory Management
- POST `/memory/page-replacement/run` - Run page replacement algorithm
- POST `/memory/page-replacement/compare` - Compare multiple algorithms

### Disk Scheduling
- POST `/disk/schedule/run` - Run disk scheduling algorithm
- POST `/disk/schedule/compare` - Compare multiple algorithms

### File System Allocation
- POST `/filesystem/allocate/run` - Run file allocation algorithm
