import pytest
from fastapi.testclient import TestClient
from main import app  # Assuming FastAPI is used

client = TestClient(app)

def test_get_data():
    response = client.get("/api/data")
    assert response.status_code == 200
    assert response.json() == {"message": "Success"}

def test_post_data():
    response = client.post("/api/data", json={"key": "value"})
    assert response.status_code == 201
    assert response.json() == {"message": "Data received"}