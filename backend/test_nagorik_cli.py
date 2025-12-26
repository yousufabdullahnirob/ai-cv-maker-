
import requests
import json
import random

def test_nagorik():
    checkout_url = "https://secure-pay.nagorikpay.com/api/payment/create"
    api_key = "0nJVsi1dyy6CoUKLCZPDzpJHzQO2P4K3lZ0HCQpWXrCXP8UlIO"
    
    import time
    transaction_id = f"TEST{int(time.time())}"
    
    payload = {
        "success_url": "http://localhost:5173/payment/success", 
        "cancel_url": "http://localhost:5173/checkout?status=cancelled",
        "webhook_url": "https://example.com/webhook",
        "metadata": {
            "phone": "None",
            "transaction_id": transaction_id,
            "plan": "pro"
        },
        "amount": 500 # Changed to 500
    }
    
    headers = {
        "Content-Type": "application/json",
        "API-KEY": api_key
    }
    
    print(f"Sending request to {checkout_url}")
    try:
        response = requests.post(checkout_url, json=payload, headers=headers)
        print(f"Status: {response.status_code}")
        print("Body:")
        try:
            print(json.dumps(response.json(), indent=2))
        except:
            print(response.text)
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_nagorik()
