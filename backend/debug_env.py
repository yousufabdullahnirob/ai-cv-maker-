import os
from dotenv import load_dotenv

load_dotenv()

print(f"RUPANTOR_CHECKOUT_URL: {os.environ.get('RUPANTOR_CHECKOUT_URL')}")
print(f"RUPANTOR_VERIFY_URL: {os.environ.get('RUPANTOR_VERIFY_URL')}")
