import asyncio
import random
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, HttpUrl

app = FastAPI()

class HairAnalysisRequest(BaseModel):
    userId: str
    imageUrl: HttpUrl  

async def call_ai_model(image_url: str) -> dict:
    await asyncio.sleep(2)
    if random.random() < 0.2:
        raise TimeoutError("The remote AI model failed to respond within the expected window.")
    status = random.choice(["Healthy", "Thinning"])
    return {"status": status}

@app.post("/analyze-hair")
async def analyze_hair(request: HairAnalysisRequest):
    try:
        assessment = await call_ai_model(str(request.imageUrl))
        return {
            "success": True,
            "message": "Analysis completed successfully.",
            "userId": request.userId,
            "data": assessment
        }
    except TimeoutError as te:
        # Handle specific simulated gateway/AI timeouts (504 Gateway Timeout)
        raise HTTPException(
            status_code=504, 
            detail={
                "success": False,
                "error": "AI_TIMEOUT",
                "message": str(te)
            }
        )
    except Exception as e:
        raise HTTPException(
            status_code=500, 
            detail={
                "success": False,
                "error": "INTERNAL_SERVER_ERROR",
                "message": "An unexpected error occurred while processing the request."
            }
        )