from flask import Flask, render_template, request, jsonify
from google import genai
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__, static_folder="public/static", static_url_path="/static")

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/analytics")
def analytics():
    return render_template("analytics.html")


@app.route("/coach")
def coach():
    return render_template("coach.html")


@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json()
    response = client.models.generate_content(
        model="gemini-3.6-flash",
        contents=data["message"]
    )
    return jsonify({"reply": response.text})


@app.route("/journal")
def journal():
    return render_template("journal.html")


@app.route("/progress")
def progress():
    return render_template("progress.html")


if __name__ == "__main__":
    app.run(debug=True)