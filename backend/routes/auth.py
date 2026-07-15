from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token

from database import db
from models.user import User
from extensions import bcrypt

auth_bp = Blueprint("auth", __name__)


# -----------------------------
# Register
# -----------------------------
@auth_bp.route("/register", methods=["POST"])
def register():

    data = request.get_json()

    if not data:
        return jsonify({
            "success": False,
            "message": "No data received"
        }), 400

    name = data.get("name", "").strip()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not name or not email or not password:

        return jsonify({
            "success": False,
            "message": "All fields are required"
        }), 400

    existing_user = User.query.filter_by(email=email).first()

    if existing_user:

        return jsonify({
            "success": False,
            "message": "Email already exists"
        }), 409

    hashed_password = bcrypt.generate_password_hash(
        password
    ).decode("utf-8")

    new_user = User(
        name=name,
        email=email,
        password=hashed_password
    )

    db.session.add(new_user)
    db.session.commit()

    return jsonify({

        "success": True,

        "message": "Registration Successful"

    }), 201


# -----------------------------
# Login
# -----------------------------
@auth_bp.route("/login", methods=["POST"])
def login():

    data = request.get_json()

    if not data:

        return jsonify({

            "success": False,

            "message": "No data received"

        }), 400

    email = data.get("email", "").strip().lower()

    password = data.get("password", "")

    if not email or not password:

        return jsonify({

            "success": False,

            "message": "Email and Password are required"

        }), 400

    user = User.query.filter_by(email=email).first()

    if not user:

        return jsonify({

            "success": False,

            "message": "User not found"

        }), 404

    if not bcrypt.check_password_hash(
        user.password,
        password
    ):

        return jsonify({

            "success": False,

            "message": "Invalid Password"

        }), 401

    access_token = create_access_token(
        identity=str(user.id)
    )

    return jsonify({

        "success": True,

        "message": "Login Successful",

        "token": access_token,

        "user": {

            "id": user.id,

            "name": user.name,

            "email": user.email

        }

    }), 200


# -----------------------------
# Get All Users (Testing Only)
# -----------------------------
@auth_bp.route("/users", methods=["GET"])
def users():

    all_users = User.query.all()

    data = []

    for user in all_users:

        data.append({

            "id": user.id,

            "name": user.name,

            "email": user.email

        })

    return jsonify(data)


# -----------------------------
# Delete User (Testing Only)
# -----------------------------
@auth_bp.route("/delete/<int:user_id>", methods=["DELETE"])
def delete_user(user_id):

    user = User.query.get(user_id)

    if not user:

        return jsonify({

            "success": False,

            "message": "User not found"

        }), 404

    db.session.delete(user)
    db.session.commit()

    return jsonify({

        "success": True,

        "message": "User Deleted"

    })