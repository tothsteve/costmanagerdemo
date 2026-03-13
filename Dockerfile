# Stage 1: Build React frontend
FROM node:22-alpine AS frontend
WORKDIR /app/frontend
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci --legacy-peer-deps
COPY frontend/ ./
RUN npm run build

# Stage 2: Django backend with gunicorn
FROM python:3.14-slim
WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends libpq-dev && rm -rf /var/lib/apt/lists/*

COPY backend/requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

COPY backend/ ./

# Copy React build output into Django static directory
COPY --from=frontend /app/backend/static ./static

RUN python manage.py collectstatic --noinput

ENV PORT=8000
EXPOSE ${PORT}
CMD sh -c "python manage.py migrate --noinput && gunicorn costmanager.wsgi:application --bind 0.0.0.0:${PORT}"
