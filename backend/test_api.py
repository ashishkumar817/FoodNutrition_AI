import requests

url = "http://127.0.0.1:5000/predict"

# Change this path to the location of your image
image_path = r"C:\Users\Ashish kumar\Downloads\image.png"

with open(image_path, "rb") as img:
    files = {
        "image": img
    }

    response = requests.post(url, files=files)

print("Status Code:", response.status_code)
print(response.text)