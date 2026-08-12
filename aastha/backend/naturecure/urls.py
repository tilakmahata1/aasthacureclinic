from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('django-admin/', admin.site.urls),
    path('api/', include('core.urls')),
]

admin.site.site_header = 'Aastha Nature Cure Clinic — Admin'
admin.site.site_title = 'Aastha Admin'
admin.site.index_title = 'Website Submissions'
