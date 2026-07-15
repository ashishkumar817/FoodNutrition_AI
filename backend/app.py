from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager

from database import db
from extensions import bcrypt
import config

from routes.auth import auth_bp
from routes.predict import predict_bp   # <-- Add this if you have predict.py

from models.user import User

app = Flask(__name__)

app.config["SQLALCHEMY_DATABASE_URI"] = config.SQLALCHEMY_DATABASE_URI
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = config.SQLALCHEMY_TRACK_MODIFICATIONS
app.config["JWT_SECRET_KEY"] = config.JWT_SECRET_KEY

db.init_app(app)
bcrypt.init_app(app)

jwt = JWTManager(app)

CORS(app)

# Register Blueprints
app.register_blueprint(auth_bp)
app.register_blueprint(predict_bp)   # <-- Add this if using prediction API


@app.route("/")
def home():
    return {
        "message": "FoodVision AI Backend Running"
    }


if __name__ == "__main__":

    with app.app_context():
        db.create_all()

    app.run(debug=True)