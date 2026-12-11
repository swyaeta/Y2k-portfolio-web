from flask import Flask
from flask_cors import CORS
import random

app = Flask(__name__)
CORS(app)

sayings = [
    "Snowrun's yeti is calling you!",
    "Check out my games!",
    "Wanna connect with me?!",
    "U could be my next project :P!",
    "Should we build something together?",
    "Google, Apple... everything started small!",
    "What would you do if claude was free.",
    "Have you checked out my latest project?",
    "Where does your projects bug the most?.",
    "One idea, a little code, and a lot of coffee.",
    "Psst... there's more to explore!",
    "Made with love and coffee.",
    "Don't forget to explore the little details!",
    "Thanks for stopping by !"
]

@app.route("/sayings")
def compliment():
    return random.choice(sayings)

if __name__ == "__main__":
    app.run(debug=True)