import requests
import json

def test():
    url = "https://secure-pay.nagorikpay.com/api/payment/create"

    payload = json.dumps({
      "success_url": "https://example.com/success",
      "cancel_url": "https://example.com/cancel",
      "webhook_url": "https://example.com/webhook",
      "metadata": {
        "phone": "01612345678"
      },
      "amount": 10
    })
    headers = {
      'API-KEY': 'gnXi7etgWNhFyFGZFrOMYyrmnF4A1eGU5SC2QRmUvILOlNc2Ef',
      'Content-Type': 'application/json'
    }

    print(f"Sending request to {url}")
    try:
        response = requests.request("POST", url, headers=headers, data=payload)
        print(f"Status: {response.status_code}")
        print(f"Response: {response.text}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test()
