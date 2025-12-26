import requests
import time

BASE_URL = "http://localhost:8000/api"

def debug_verify_crash():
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

        # 2. Call Verify API with non-mock ID
        print("Calling Success API with REAL ID (should hit Nagorik servers)...")
        trx_id = f"TEST_REAL_{int(time.time())}"
        
        try:
            resp = requests.post(
                f"{BASE_URL}/payment/nagorik/success/",
                headers={"Authorization": f"Token {token}"},
                json={"trxID": trx_id, "plan": "pro"},
                timeout=15 # Client side timeout
            )
            print(f"Success API Status: {resp.status_code}")
            print(f"Response: {resp.text}")
        except Exception as e:
            print(f"Request failed (Server might be down?): {e}")

    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    debug_verify_crash()
