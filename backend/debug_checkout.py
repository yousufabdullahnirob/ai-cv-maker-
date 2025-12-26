import requests
import sys

BASE_URL = "http://localhost:8000/api"

def debug_checkout():
    # 1. Login
    import random
    suffix = random.randint(1000, 9999)
    username = f"debug_user_{suffix}"
    email = f"debug_{suffix}@example.com"
    phone = f"01700{suffix}"
    password = "password123"
    print(f"Logging in as {username}...")
    try:
        resp = requests.post(f"{BASE_URL}/login/", json={
            "username": username,
            "password": password
        })
        if resp.status_code != 200:
            print("Login failed, trying to register...")
            resp = requests.post(f"{BASE_URL}/register/", json={
                "username": username,
                "email": email,
                "phone": phone,
                "password": password
            })
        
        if resp.status_code != 200:
            print("Login/Register failed:", resp.text)
            return

        token = resp.json()['token']
        print("Logged in. Token obtained.")

        # 2. Call Checkout
        print("Calling Checkout API...")
        checkout_resp = requests.post(
            f"{BASE_URL}/payment/nagorik/checkout/", 
            headers={"Authorization": f"Token {token}"},
            json={"plan": "pro"}
        )
        
        print(f"Checkout Status: {checkout_resp.status_code}")
        print("Checkout Response:", checkout_resp.text)

    except Exception as e:
        print(f"Exception: {e}")

if __name__ == "__main__":
    debug_checkout()
