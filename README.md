
# Mental Well-being Dashboard

A web app for daily emotional check-ins, journaling and simple wellness tracking, with an AI wellness coach powered by Google Gemini.

**Live demo:** https://YOUR-APP-NAME.vercel.app

## Features

- **AI Wellness Coach:** chat about how you are feeling.
- **Journal:** record your mood and thoughts, with writing prompts.
- **Progress:** mood trend, mood distribution, recent history and a mindfulness wheel.
- **Wellness score:** a quick check-in on mood, sleep, water, exercise, diet, stress and energy.

## Tech stack

- **Backend:** Python, Flask
- **Frontend:** HTML, CSS, JavaScript
- **AI:** Google Gemini API (`google-genai`)
- **Hosting:** Vercel

## Project structure

```
app.py              Flask routes and coach API
templates/          HTML pages
public/static/      CSS and JavaScript
requirements.txt    Python dependencies
```

## Run locally

Requires Python 3.10 or later and a [Gemini API key](https://aistudio.google.com/apikey).

```bash
git clone https://github.com/gugs930/Metal-wellbeing
cd Metal-wellbeing
python -m venv venv
venv\Scripts\activate        # macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
```

Create a `.env` file in the project folder:

```
GEMINI_API_KEY=your_key_here
```

Start the app, then open http://127.0.0.1:5000

```bash
python app.py
```

## Deploy on Vercel

1. Import the repository in Vercel.
2. Add the `GEMINI_API_KEY` environment variable.
3. Click **Deploy**.

## Privacy

Journal entries are stored in your browser's local storage. Messages sent to the coach are processed by the Google Gemini API.

## Disclaimer

This project is for learning and general well-being. It is not a medical tool and does not replace professional help. In India, you can call Tele-MANAS on **14416** for mental health support, or **112** in an emergency.
