from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    PLAN_CHOICES = [
        ('free', 'Free'),
        ('pro', 'Pro'),
        ('ultimate', 'Ultimate'),
    ]
    # We will use email or phone as the username
    email = models.EmailField(unique=True, null=True, blank=True)
    phone = models.CharField(max_length=15, unique=True, null=True, blank=True)
    is_pro = models.BooleanField(default=False) # Keep for backward compat, or auto-update
    plan = models.CharField(max_length=20, choices=PLAN_CHOICES, default='free')
    
    otp = models.CharField(max_length=6, null=True, blank=True)
    otp_created_at = models.DateTimeField(null=True, blank=True)
    
    premium_expires_at = models.DateTimeField(null=True, blank=True) # Expiry for premium access

    def __str__(self):
        return self.username

    def save(self, *args, **kwargs):
        # Auto-update is_pro based on plan for backward compatibility
        if self.plan in ['pro', 'ultimate']:
            self.is_pro = True
        else:
            self.is_pro = False
        super().save(*args, **kwargs)

class PaymentSettings(models.Model):
    bkash_number = models.CharField(max_length=15, default="01xxxxxxxxx")
    nagad_number = models.CharField(max_length=15, blank=True, null=True)
    rocket_number = models.CharField(max_length=15, blank=True, null=True)
    
    # Bank Details
    bank_name = models.CharField(max_length=100, blank=True, null=True)
    bank_account_name = models.CharField(max_length=100, blank=True, null=True)
    bank_account_number = models.CharField(max_length=50, blank=True, null=True)
    bank_branch = models.CharField(max_length=100, blank=True, null=True)
    
    is_active = models.BooleanField(default=True)

    class Meta:
        verbose_name = "Payment Settings"
        verbose_name_plural = "Payment Settings"

    def __str__(self):
        return "Payment Configuration"

class Resume(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='resumes')
    data = models.JSONField(default=dict)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.username}'s Resume"
    

    
class Transaction(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('temp_approved', 'Temporary Approved'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='transactions')
    plan = models.CharField(max_length=20)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    payment_method = models.CharField(max_length=50, default='manual') # bkash, nagad, bank, etc.
    transaction_id = models.CharField(max_length=100, unique=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)
    
    rejection_reason = models.TextField(blank=True, null=True)

    def __str__(self):
        return f"{self.user.username} - {self.plan} - {self.amount} ({self.status})"
