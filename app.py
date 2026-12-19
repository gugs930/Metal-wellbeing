import os
from datetime import date, datetime

import streamlit as st

st.set_page_config(
    page_title="Mindful — Mental Well-being",
    page_icon="🌿",
    layout="wide",
    initial_sidebar_state="expanded",
)

# Read secrets from Streamlit Cloud or local environment.
try:
    GEMINI_API_KEY = st.secrets.get("GEMINI_API_KEY", "")
    GEMINI_MODEL = st.secrets.get("GEMINI_MODEL", "gemini-2.5-flash")
except Exception:
    GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")
    GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")

if not GEMINI_API_KEY:
    GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")

st.markdown("""
<style>
    .stApp { background: #f6f7fb; color: #20243a; }
    [data-testid="stSidebar"] { background: #171b35; }
    [data-testid="stSidebar"] * { color: #f5f5ff !important; }
    .hero {
        padding: 2rem 2.2rem; border-radius: 22px;
        background: linear-gradient(120deg,#28265e,#7556b8);
        color: white; margin-bottom: 1.2rem;
    }
    .hero h1 { color: white; margin-bottom: .25rem; }
    .hero p { color: #e8e4ff; font-size: 1.05rem; }
    .metric-card {
        background: white; border: 1px solid #e8e9f1; border-radius: 16px;
        padding: 1rem 1.2rem; min-height: 115px;
        box-shadow: 0 3px 14px rgba(31,35,65,.04);
    }
    .metric-label { color:#73778d; font-size:.9rem; }
    .metric-value { color:#292653; font-size:1.8rem; font-weight:700; }
    .section-card {
        background:white; border:1px solid #e8e9f1; border-radius:16px;
        padding:1.2rem; margin:.5rem 0 1rem 0;
    }
    .small-note { color:#74788c; font-size:.85rem; }
    div.stButton > button {
        border-radius: 10px; border: 0; background: #6750a4; color: white;
        padding: .55rem 1rem;
    }
    div.stButton > button:hover { background:#514087; color:white; }
</style>
""", unsafe_allow_html=True)

if "journal_entries" not in st.session_state:
    st.session_state.journal_entries = []
if "chat_history" not in st.session_state:
    st.session_state.chat_history = []
if "wellness_score" not in st.session_state:
    st.session_state.wellness_score = None

with st.sidebar:
    st.markdown("## 🌿 Mindful")
    st.caption("Your mental well-being companion")
    page = st.radio(
        "Navigate",
        ["Home", "Mood Analytics", "Wellness Check-in", "AI Wellness Coach", "My Journal", "My Progress"],
        label_visibility="collapsed",
    )
    st.divider()
    st.caption("Take a breath. One small step at a time.")

def metric(label, value, note=""):
    st.markdown(
        f'<div class="metric-card"><div class="metric-label">{label}</div>'
        f'<div class="metric-value">{value}</div><div class="small-note">{note}</div></div>',
        unsafe_allow_html=True,
    )

def call_gemini(prompt):
    if not GEMINI_API_KEY:
        return ("The AI coach is not connected yet. Add GEMINI_API_KEY in "
                "Streamlit Cloud → App → Settings → Secrets, then restart the app.")
    try:
        from google import genai
        client = genai.Client(api_key=GEMINI_API_KEY)
        response = client.models.generate_content(model=GEMINI_MODEL, contents=prompt)
        return response.text or "I couldn't prepare a response. Please try again."
    except Exception as exc:
        return f"Sorry, the AI service returned an error: {exc}"

if page == "Home":
    st.markdown("""
    <div class="hero">
      <h1>Welcome to your well-being space 🌱</h1>
      <p>Check in with yourself, understand your mood, and build small habits that support you.</p>
    </div>
    """, unsafe_allow_html=True)
    entries = st.session_state.journal_entries
    c1, c2, c3 = st.columns(3)
    with c1: metric("Journal entries", len(entries), "Your saved check-ins in this session")
    with c2: metric("Latest mood", entries[-1]["mood"] if entries else "—", "From your latest journal entry")
    with c3: metric("Wellness score", f'{st.session_state.wellness_score}%' if st.session_state.wellness_score is not None else "—", "From your latest check-in")
    st.markdown("### A gentle reminder")
    st.markdown('<div class="section-card">You do not have to solve everything today. Start with one kind thing you can do for yourself.</div>', unsafe_allow_html=True)
    a, b = st.columns(2)
    with a:
        if st.button("📝 Write in my journal", use_container_width=True):
            st.session_state.page_jump = "My Journal"
            st.rerun()
    with b:
        if st.button("💬 Talk to the AI coach", use_container_width=True):
            st.session_state.page_jump = "AI Wellness Coach"
            st.rerun()
    if "page_jump" in st.session_state:
        st.info(f"Choose **{st.session_state.page_jump}** from the navigation menu.")

elif page == "Mood Analytics":
    st.title("📊 Mood Analytics")
    st.write("Explore a simple wellness score based on your daily habits.")
    with st.form("analytics_form"):
        col1, col2 = st.columns(2)
        with col1:
            mood = st.selectbox("How is your mood today?", ["Happy", "Good", "Calm", "Stressed", "Sad"])
            sleep = st.slider("Hours of sleep", 0, 12, 7)
            water = st.slider("Glasses of water", 0, 15, 6)
            exercise = st.selectbox("Did you exercise today?", ["Yes", "No"])
        with col2:
            diet = st.selectbox("How was your diet?", ["Good", "Average", "Poor"])
            stress = st.slider("Stress level", 1, 10, 5)
            energy = st.selectbox("Energy level", ["High", "Medium", "Low"])
        submitted = st.form_submit_button("Calculate my wellness score")
    if submitted:
        score = 0
        score += {"Happy":30, "Good":25, "Calm":20, "Stressed":10, "Sad":5}[mood]
        score += 20 if 7 <= sleep <= 9 else 15 if sleep == 6 else 10 if sleep == 5 else 5
        score += 15 if water >= 8 else 10 if water >= 6 else 5 if water >= 4 else 2
        score += 15 if exercise == "Yes" else 0
        score += {"Good":10, "Average":5, "Poor":2}[diet]
        score += 10 if stress <= 3 else 7 if stress <= 6 else 4 if stress <= 8 else 1
        score += {"High":10, "Medium":7, "Low":3}[energy]
        percentage = round(score / 110 * 100)
        st.session_state.wellness_score = percentage
        st.success(f"Your wellness score: {percentage}%")
        st.progress(percentage / 100)
        st.caption("This is a simple self-reflection score, not a medical assessment.")

elif page == "Wellness Check-in":
    st.title("🌼 Daily Wellness Check-in")
    st.write("Pause for a moment and notice how you are doing.")
    with st.form("checkin_form"):
        checkin_mood = st.select_slider("How are you feeling?", options=["Very low", "Low", "Okay", "Good", "Great"], value="Okay")
        energy = st.select_slider("How is your energy?", options=["Very low", "Low", "Moderate", "High"], value="Moderate")
        note = st.text_area("Anything you would like to note? (optional)", max_chars=1000)
        save = st.form_submit_button("Save check-in")
    if save:
        st.session_state.journal_entries.append({
            "date": date.today().isoformat(),
            "mood": checkin_mood,
            "text": note or "Daily wellness check-in",
        })
        st.success("Your check-in has been saved for this session.")

elif page == "AI Wellness Coach":
    st.title("💬 AI Wellness Coach")
    st.write("Share what's on your mind. The coach can offer general encouragement and coping ideas.")
    if not GEMINI_API_KEY:
        st.warning("Gemini is not connected yet. You can still view the chat, but add your API key in Streamlit Cloud Secrets to enable replies.")
    for item in st.session_state.chat_history:
        with st.chat_message(item["role"]):
            st.markdown(item["content"])
    prompt = st.chat_input("Type a message...")
    if prompt:
        st.session_state.chat_history.append({"role":"user", "content":prompt})
        with st.chat_message("user"):
            st.markdown(prompt)
        with st.chat_message("assistant"):
            with st.spinner("Thinking..."):
                answer = call_gemini(
                    "You are a supportive general wellness companion, not a therapist or doctor. "
                    "Respond with empathy, practical low-risk coping suggestions, and encourage "
                    "professional support for serious or persistent concerns. If someone may be "
                    "in immediate danger, encourage contacting local emergency services or a trusted person.\n\n"
                    + prompt
                )
                st.markdown(answer)
        st.session_state.chat_history.append({"role":"assistant", "content":answer})

elif page == "My Journal":
    st.title("📔 My Journal")
    st.write("Write freely. Your entries are kept in this app session.")
    with st.form("journal_form"):
        mood = st.selectbox("Choose your mood", ["Happy", "Calm", "Neutral", "Sad", "Stressed"])
        prompts = st.selectbox("Writing prompt", [
            "What is one thing I am grateful for today?",
            "What challenged me today, and how did I respond?",
            "What is one kind thing I can do for myself?",
            "Write freely..."
        ])
        journal_text = st.text_area("Your thoughts", height=180, max_chars=1000,
                                    placeholder="Start writing here...")
        save_entry = st.form_submit_button("Save journal entry")
    if save_entry:
        st.session_state.journal_entries.append({
            "date": date.today().isoformat(),
            "mood": mood,
            "text": journal_text.strip() or prompts,
        })
        st.success("Journal entry saved for this session.")
    st.markdown("### Recent entries")
    if not st.session_state.journal_entries:
        st.info("No journal entries yet. Your first entry can be a single sentence.")
    else:
        for idx, entry in enumerate(reversed(st.session_state.journal_entries), 1):
            with st.expander(f'{entry["date"]} · {entry["mood"]}'):
                st.write(entry["text"])

elif page == "My Progress":
    st.title("📈 My Progress")
    entries = st.session_state.journal_entries
    positive = sum(1 for e in entries if e["mood"] in ["Happy", "Calm", "Good", "Great"])
    stressed = sum(1 for e in entries if e["mood"] in ["Stressed", "Very low", "Low", "Sad"])
    c1, c2, c3 = st.columns(3)
    with c1: metric("Total entries", len(entries))
    with c2: metric("Positive check-ins", positive)
    with c3: metric("Low / stressed check-ins", stressed)
    st.markdown("### Mood history")
    if entries:
        st.dataframe(
            [{"Date": e["date"], "Mood": e["mood"], "Note": e["text"][:100]} for e in entries],
            use_container_width=True,
            hide_index=True,
        )
    else:
        st.info("Save a journal entry or daily check-in to start seeing your progress.")

st.divider()
st.caption("Mindful is for general self-reflection and well-being education. It does not provide diagnosis, treatment, or emergency services.")
