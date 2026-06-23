import requests
import os
from dotenv import load_dotenv

load_dotenv()

HF_API_KEY = os.getenv("HF_API_KEY")

API_URL = "https://api-inference.huggingface.co/models/facebook/blenderbot-400M-distill"

headers = {
    "Authorization": f"Bearer {HF_API_KEY}"
}


def ask_ai(message):

    payload = {
        "inputs": message
    }

    response = requests.post(API_URL, headers=headers, json=payload)

    data = response.json()

    try:
        reply = data[0]["generated_text"]
    except:
        reply = "Hello! I am the BlueHire assistant."

    return reply