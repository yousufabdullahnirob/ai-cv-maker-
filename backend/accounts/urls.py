from django.urls import path
from .views import (
    RegisterAPI, LoginAPI, ProcessPaymentAPI, PasswordResetRequestAPI, 
    PasswordResetConfirmAPI, ResumeListCreateAPI, ResumeDetailAPI, 
    UserDetailAPI, PaymentSettingsAPI, CreateNagorikCheckoutAPI, 
    NagorikPaymentSuccessAPI, ManualPaymentSubmitAPI, AdminPaymentListAPI,
    AdminPaymentActionAPI, GoogleLogin, RegisterInitiateAPI, RegisterCompleteAPI
)

urlpatterns = [
    path('register/', RegisterAPI.as_view(), name='register'), # Legacy
    path('register/initiate/', RegisterInitiateAPI.as_view(), name='register-initiate'),
    path('register/complete/', RegisterCompleteAPI.as_view(), name='register-complete'),
    path('login/', LoginAPI.as_view(), name='login'),
    path('google/', GoogleLogin.as_view(), name='google_login'),
    path('user/', UserDetailAPI.as_view(), name='user-detail'),
    path('payment/', ProcessPaymentAPI.as_view(), name='payment'),
    path('payment-settings/', PaymentSettingsAPI.as_view(), name='payment-settings'),
    path('password-reset/request/', PasswordResetRequestAPI.as_view(), name='password-reset-request'),
    path('password-reset/confirm/', PasswordResetConfirmAPI.as_view(), name='password-reset-confirm'),
    path('resume/', ResumeListCreateAPI.as_view(), name='resume-list'),
    path('resume/<int:id>/', ResumeDetailAPI.as_view(), name='resume-detail'),
    
    # Nagorik Pay Endpoints
    path('payment/nagorik/checkout/', CreateNagorikCheckoutAPI.as_view(), name='nagorik-checkout'),
    path('payment/nagorik/success/', NagorikPaymentSuccessAPI.as_view(), name='nagorik-success'),

    # Manual Payment & Admin
    path('payment/manual/submit/', ManualPaymentSubmitAPI.as_view(), name='payment-manual-submit'),
    path('admin/payment/list/', AdminPaymentListAPI.as_view(), name='admin-payment-list'),
    path('admin/payment/action/', AdminPaymentActionAPI.as_view(), name='admin-payment-action'),
]
