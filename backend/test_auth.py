import requests

BASE_URL = "http://127.0.0.1:5000"

# ------------------------
# Register
# ------------------------

register_data = {
    "name": "Adish",
    "email": "adish@gmail.com",
    "password": "123456"
}

response = requests.post(
    f"{BASE_URL}/register",
    json=register_data
)

print("REGISTER")
print(response.status_code)
print(response.json())

print("\n" + "=" * 40 + "\n")

# ------------------------
# Login
# ------------------------

login_data = {
    "email": "adish@gmail.com",
    "password": "123456"
}

response = requests.post(
    f"{BASE_URL}/login",
    json=login_data
)

print("LOGIN")
print(response.status_code)
print(response.json())