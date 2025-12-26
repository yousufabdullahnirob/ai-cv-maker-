from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User, PaymentSettings, Transaction

class CustomUserAdmin(UserAdmin):
    model = User
    list_display = ['username', 'email', 'phone', 'is_pro', 'plan', 'premium_expires_at', 'is_staff']
    
    # Add custom fields to fieldsets
    fieldsets = UserAdmin.fieldsets + (
        (None, {'fields': ('phone', 'is_pro', 'plan', 'premium_expires_at')}),
    )
    
    # Add custom fields to add_fieldsets
    add_fieldsets = UserAdmin.add_fieldsets + (
        (None, {'fields': ('phone', 'is_pro', 'email')}),
    )

@admin.register(PaymentSettings)
class PaymentSettingsAdmin(admin.ModelAdmin):
    list_display = ['__str__', 'bkash_number', 'nagad_number', 'bank_name', 'is_active']
    def has_add_permission(self, request):
        if self.model.objects.exists():
            return False
        return super().has_add_permission(request)

@admin.register(Transaction)
class TransactionAdmin(admin.ModelAdmin):
    list_display = ['transaction_id', 'user', 'amount', 'payment_method', 'status', 'created_at']
    list_filter = ['status', 'payment_method', 'created_at']
    search_fields = ['transaction_id', 'user__username', 'user__email']
    readonly_fields = ['created_at']

admin.site.register(User, CustomUserAdmin)
