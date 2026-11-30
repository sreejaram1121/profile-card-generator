from flask import Flask, render_template, request, jsonify
from urllib.parse import urlparse

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/generate-profile", methods=["POST"])
def generate_profile():
    data = request.get_json()

    if not data:
        return jsonify({"error": "No form data received."}), 400

    name = data.get("name", "").strip()
    bio = data.get("bio", "").strip()
    image_url = data.get("image_url", "").strip()

    if not name or not bio:
        return jsonify({"error": "Name and bio are required."}), 400

    # Accept only normal HTTP/HTTPS image links.
    if image_url:
        parsed_url = urlparse(image_url)
        if parsed_url.scheme not in ("http", "https") or not parsed_url.netloc:
            return jsonify({"error": "Please enter a valid image URL."}), 400

    profile = {
        "name": name,
        "bio": bio,
        "image_url": image_url or "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400"
    }

    return jsonify({
        "message": "Profile created successfully!",
        "profile": profile
    }), 200

if __name__ == "__main__":
    app.run(debug=True)
