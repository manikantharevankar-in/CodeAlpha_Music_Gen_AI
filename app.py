import os
import uuid

from flask import Flask, render_template, request, jsonify, send_from_directory
from music_generator import generate_music

app = Flask(__name__)

OUTPUT_FOLDER = os.path.join(
    os.path.dirname(os.path.abspath(__file__)),
    "generated_music"
)

os.makedirs(OUTPUT_FOLDER, exist_ok=True)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/generate", methods=["POST"])
def generate():

    data = request.get_json(silent=True) or {}
    prompt = data.get("prompt", "").strip()

    if not prompt:
        return jsonify({"error": "Please enter a music description."}), 400

    if len(prompt) > 500:
        return jsonify({"error": "Prompt must be under 500 characters."}), 400

    filename = f"music_{uuid.uuid4().hex}.wav"
    output_path = os.path.join(OUTPUT_FOLDER, filename)

    try:
        generate_music(prompt, output_path)

        return jsonify({
            "success": True,
            "audio_url": f"/generated_music/{filename}"
        })

    except Exception as error:
        print("Music generation error:", error)
        return jsonify({
            "error": "Music generation failed. Please check the terminal."
        }), 500


@app.route("/generated_music/<filename>")
def serve_music(filename):
    return send_from_directory(OUTPUT_FOLDER, filename)


if __name__ == "__main__":
    app.run(debug=True)