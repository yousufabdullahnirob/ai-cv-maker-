import requests
import sys
import random

BASE_URL = "http://localhost:8001/api"

def debug_checkout():
    # 1. Register fresh user with unique email
    suffix = random.randint(10000, 99999)
    username = f"pay_user_{suffix}"
    email = f"pay_user_{suffix}@example.com"
    password = "password123"
    print(f"Registering {username} with {email}...")
    
    resp = requests.post(f"{BASE_URL}/register/", json={
        "username": username,
        "email": email,
        "password": password
    })
    
    if resp.status_code != 200:
        print("Register failed:", resp.text)
        return

    token = resp.json()['token']
    print("Logged in. Token obtained.")

    # 2. Call Checkout
    print("Calling Checkout API...")
    checkout_resp = requests.post(
        f"{BASE_URL}/payment/rupantor/checkout/", 
        headers={"Authorization": f"Token {token}"},
        json={"plan": "pro"}
    )
    
    print(f"Checkout Status: {checkout_resp.status_code}")
    print("Checkout Response:", checkout_resp.text)

if __name__ == "__main__":
    debug_checkout()
