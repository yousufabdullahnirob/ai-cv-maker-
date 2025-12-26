import requests
import time

BASE_URL = "http://localhost:8000/api"

def debug_checkout_crash():
    # 1. Login
    username = "01700000999"
    password = "password123"
    print(f"Logging in as {username}...")
    try:
        resp = requests.post(f"{BASE_URL}/login/", json={
            "username": username,
            "password": password
        })
        if resp.status_code != 200:
            print(f"Login failed: {resp.status_code}")
            return

        token = resp.json()['token']
        print("Logged in.")

        # 2. Call Checkout API
        print("Calling Checkout API...")
        
        try:
            resp = requests.post(
                f"{BASE_URL}/payment/nagorik/checkout/",
                headers={"Authorization": f"Token {token}"},
                json={"plan": "pro", "amount": 500},
                timeout=20
            )
            print(f"Checkout API Status: {resp.status_code}")
            print(f"Response: {resp.text}")
        except Exception as e:
            print(f"Request failed (Server might be down?): {e}")

    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    debug_checkout_crash()
