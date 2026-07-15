import os
import json

from flask import Blueprint, request, jsonify
from utils.predictor import predict

# Create Blueprint
predict_bp = Blueprint("predict", __name__)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# Load nutrition database
with open("nutrition.json", "r") as f:
    nutrition_db = json.load(f)


@predict_bp.route("/predict", methods=["POST"])
def predict_food():

    print("===== STEP 1: Request received =====")

    if "image" not in request.files:
        print("No image uploaded")
        return jsonify({"error": "No image uploaded"}), 400

    image = request.files["image"]

    print("===== STEP 2: Image received =====", image.filename)

    image_path = os.path.join(UPLOAD_FOLDER, image.filename)

    image.save(image_path)

    print("===== STEP 3: Image saved =====")

    food, confidence = predict(image_path)

    print("===== STEP 4: Prediction complete =====")

    nutrition = nutrition_db.get(food, {})

    print("===== STEP 5: Sending response =====")

    return jsonify({
        "food": food,
        "confidence": round(confidence, 2),
        "nutrition": nutrition
    })