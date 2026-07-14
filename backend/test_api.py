import requests

BASE_URL = "http://localhost:8000"

def test_health():
    response = requests.get(f"{BASE_URL}/api/health")
    print(f"Health: {response.json()}")

def test_root():
    response = requests.get(f"{BASE_URL}/")
    print(f"Root: {response.json()}")

def test_plans():
    response = requests.get(f"{BASE_URL}/api/partner/plans")
    print(f"Plans: {response.json()}")

if __name__ == "__main__":
    test_health()
    test_root()
    test_plans()