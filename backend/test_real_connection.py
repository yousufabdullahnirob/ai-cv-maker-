import http.client
import json

def test_connection():
    API_HOST = "local.pay.expensivepay.com"
    API_KEY = "gnXi7etgWNhFyFGZFrOMYyrmnF4A1eGU5SC2QRmUvILOlNc2Ef"
    
    print(f"Connecting to {API_HOST}...")
    try:
        conn = http.client.HTTPSConnection(API_HOST, timeout=5)
        payload = json.dumps({
            "transaction_id": "ABCDEFH" # Dummy ID
        })
        headers = {
            'API-KEY': API_KEY,
            'Content-Type': 'application/json'
        }
        
        conn.request("POST", "/api/payment/verify", payload, headers)
        res = conn.getresponse()
        data = res.read()
        print(f"Response Status: {res.status}")
        print(f"Response Body: {data.decode('utf-8')}")
    except Exception as e:
        print(f"Connection Failed: {e}")

if __name__ == "__main__":
    test_connection()
