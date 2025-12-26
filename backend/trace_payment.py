import requests
import sys
import random

BASE_URL = "http://localhost:8001/api"

def trace_payment():
    try:
        # 1. Register
        suffix = random.randint(100000, 999999)
        username = f"trace_user_{suffix}"
        email = f"trace_user_{suffix}@example.com"
        password = "password123"
        
        with open("trace_result.txt", "w") as f:
            f.write(f"Registering...\n")
        
        resp = requests.post(f"{BASE_URL}/register/", json={
            "username": username,
            "email": email,
            "password": password
        })
        
        if resp.status_code != 200:
             with open("trace_result.txt", "a") as f:
                 f.write(f"Register Failed: {resp.text}\n")
             return

        token = resp.json()['token']

        # 2. Call Checkout
        checkout_resp = requests.post(
            f"{BASE_URL}/payment/rupantor/checkout/", 
            headers={"Authorization": f"Token {token}"},
            json={"plan": "pro"}
        )
        data = checkout_resp.json()
        payment_url = data.get('url')
        
        with open("trace_result.txt", "a") as f:
            f.write(f"Payment URL: {payment_url}\n")
        
        if not payment_url:
            return

        # 3. Trace
        with open("trace_result.txt", "a") as f:
            f.write("Tracing URL...\n")
            
        r = requests.get(payment_url, allow_redirects=True)
        
        with open("trace_result.txt", "a") as f:
             f.write("Trace History:\n")
             for hist in r.history:
                 f.write(f"{hist.status_code} -> {hist.url}\n")
             f.write(f"Final: {r.status_code} -> {r.url}\n")

    except Exception as e:
        with open("trace_result.txt", "a") as f:
            f.write(f"Exception: {e}\n")

if __name__ == "__main__":
    trace_payment()
