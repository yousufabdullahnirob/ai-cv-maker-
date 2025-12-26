import os
import django
from django.urls import get_resolver

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "cv_backend.settings")
django.setup()

def list_urls(lis, acc=None):
    if acc is None:
        acc = []
    if not lis:
        return
    l = lis[0]
    if hasattr(l, 'url_patterns'):
        list_urls(l.url_patterns, acc + [str(l.pattern)])
    elif hasattr(l, 'pattern'):
        print(''.join(acc) + str(l.pattern))
    if len(lis) > 1:
        list_urls(lis[1:], acc)

print("Registered URLs:")
list_urls(get_resolver().url_patterns)
