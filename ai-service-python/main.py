from fastapi import FastAPI
from pydantic import BaseModel
import requests

app = FastAPI()

# Paste your copied Make.com Webhook URL inside the quotes below
MAKE_WEBHOOK_URL = "https://make.com"

class UserPrompt(BaseModel):
    text: str

@app.post("/analyze")
def analyze_text(data: UserPrompt):
    try:
        make_response = requests.post(
            MAKE_WEBHOOK_URL,
            json={"text": data.text},
            timeout=30
        )
        result_data = make_response.json()
        ai_answer = result_data.get("ai_reply", str(result_data))
        return {"status": "success", "ai_response": ai_answer}
    except Exception as e:
        return {"status": "error", "ai_response": f"Make.com AI Error: {str(e)}"}