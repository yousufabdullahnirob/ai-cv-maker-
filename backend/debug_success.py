import requests

BASE_URL = "http://localhost:8000/api"

def debug_success():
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
            print(resp.text)
            return

        data = resp.json()
        if 'token' not in data:
             print(f"No token in response: {data}")
             return
        token = data['token']
        print("Logged in.")

        # 2. Call Success API
        print("Calling Success API...")
        # We use a randomized mock ID to see if it logs
        resp = requests.post(
            f"{BASE_URL}/payment/nagorik/success/",
            headers={"Authorization": f"Token {token}"},
            json={"trxID": "MOCK_TEST_DEBUG_123", "plan": "pro"}
        )
        print(f"Success API Status: {resp.status_code}")
        print(f"Response: {resp.text}")

    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    debug_success()
