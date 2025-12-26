import os
import django
import sys

# Add the project directory to sys.path
# We are in backend/create_debug_user.py
current_dir = os.path.dirname(os.path.abspath(__file__))
sys.path.append(current_dir)

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "cv_backend.settings")
django.setup()

from django.contrib.auth import get_user_model
User = get_user_model()

username = "debug_user_999"
password = "password123"
phone = "01700000999"

if User.objects.filter(username=username).exists():
    print(f"User {username} already exists. Resetting password and updating phone.")
    user = User.objects.get(username=username)
    user.set_password(password)
    user.phone = phone
    user.save()
else:
    print(f"Creating user {username}...")
    user = User.objects.create_user(username=username, password=password, email="debug999@example.com", phone=phone)
    print("User created.")
