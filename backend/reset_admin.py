import os
import django
import sys

# Setup Django environment
current_dir = os.path.dirname(os.path.abspath(__file__))
sys.path.append(current_dir)
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "cv_backend.settings")
django.setup()

from django.contrib.auth import get_user_model
User = get_user_model()

username = "django"
password = "django"
email = "admin@django.local"

try:
    if User.objects.filter(username=username).exists():
        print(f"User '{username}' already exists. Updating credentials...")
        user = User.objects.get(username=username)
        user.set_password(password)
        user.is_staff = True
        user.is_superuser = True
        user.is_active = True
        # Ensure email/phone if required by your model logic, though basic update is fine
        if not user.email:
            user.email = email
        user.save()
        print(f"Successfully updated user '{username}' to be a superuser with password '{password}'.")
    else:
        print(f"Creating new superuser '{username}'...")
        User.objects.create_superuser(username=username, email=email, password=password)
        print(f"Successfully created superuser '{username}' with password '{password}'.")

except Exception as e:
    print(f"Error: {e}")
