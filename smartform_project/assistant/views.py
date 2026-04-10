from django.shortcuts import render
from django.http import JsonResponse
from .models import UserFormData


def smart_form(request):
    return render(request, "index.html")


def analyze_form(request):
    if request.method == "POST":

        name = request.POST.get("name")
        email = request.POST.get("email")
        age = request.POST.get("age")
        message = request.POST.get("message")

        # Save to DB
        UserFormData.objects.create(
            name=name,
            email=email,
            age=age,
            message=message
        )

        # Smart suggestions (without AI API)
        suggestions = []

        if len(name) < 3:
            suggestions.append("Name looks too short.")

        if "@" not in email:
            suggestions.append("Email format seems incorrect.")

        if int(age) < 18:
            suggestions.append("Age should be 18+.")

        if len(message) < 10:
            suggestions.append("Message needs more details.")

        if not suggestions:
            suggestions.append("✅ Form looks perfect!")

        return JsonResponse({"suggestions": suggestions})