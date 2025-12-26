import requests
import sys
import random

BASE_URL = "http://localhost:8001/api"

def debug_checkout():
    try:
        # 1. Register fresh user with unique email
        suffix = random.randint(100000, 999999)
        username = f"pay_user_{suffix}"
        email = f"pay_user_{suffix}@example.com"
        password = "password123"
        
        with open("checkout_result.txt", "w") as f:
            f.write(f"Registering {username}...\n")
        
        resp = requests.post(f"{BASE_URL}/register/", json={
            "username": username,
            "email": email,
            "password": password
        })
        
        if resp.status_code != 200:
            with open("checkout_result.txt", "a") as f:
                f.write(f"Register failed: {resp.text}\n")
            return

        token = resp.json()['token']

        # 2. Call Checkout
        checkout_resp = requests.post(
            f"{BASE_URL}/payment/rupantor/checkout/", 
            headers={"Authorization": f"Token {token}"},
            json={"plan": "pro"}
        )
        
        with open("checkout_result.txt", "a") as f:
            f.write(f"Checkout Status: {checkout_resp.status_code}\n")
            f.write(f"Checkout Response: {checkout_resp.text}\n")

    except Exception as e:
        with open("checkout_result.txt", "a") as f:
            f.write(f"Exception: {e}\n")

if __name__ == "__main__":
    debug_checkout()
