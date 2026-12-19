from flask import Flask, render_template, request,session,redirect,jsonify
from google import genai
from dotenv import load_dotenv
import os

# Load environment variables
load_dotenv()

app = Flask(__name__)
app.secret_key = "12345"

print("Root Path:", app.root_path)
print("Static Folder:", app.static_folder)

# Create Gemini client
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
@app.route("/test")
def test():
    response = client.models.generate_content(
        model="gemini-3.6-flash",
        contents="I am feeling stressed."
    )
    return response.text

print("API Key:", os.getenv("GEMINI_API_KEY"))


@app.route("/")
def home():
    return render_template("index.html")

@app.route("/analytics")
def analytics():
    return render_template("analytics.html")

@app.route("/wellness")
def wellness():
    return render_template("wellness_form.html")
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

    return jsonify({
        "reply": response.text
    })
@app.route("/journal")
def journal():
    return render_template("journal.html")
@app.route("/progress")
def progress():
    return render_template("progress.html")

if __name__ == "__main__":
    app.run(debug=True)
