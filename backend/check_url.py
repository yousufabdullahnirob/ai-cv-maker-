
import requests

def check_url():
    url = "https://secure-pay.nagorikpay.com/api/execute/48e9b2e14f53dcc5253ba71bd038c537"
    print(f"Checking {url}")
    try:
        response = requests.get(url)
        print(f"Status: {response.status_code}")
        print("Body snippet:")
        print(response.text[:200])
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    check_url()
