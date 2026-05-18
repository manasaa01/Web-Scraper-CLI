from fastapi import APIRouter

from app.models.schemas import ExecuteRequest, ExecuteResponse
from app.services.browser import sessions
from app.services.scraper import execute_command

router = APIRouter()


@router.post("/execute", response_model=ExecuteResponse)
async def execute(req: ExecuteRequest) -> ExecuteResponse:
    # ensure session exists
    page = await sessions.get_page(req.session_id)
    result = await execute_command(page, req)
    return ExecuteResponse(success=True, session_id=req.session_id, data=result)


@router.post("/reset")
async def reset_session(payload: dict):
    session_id = payload.get("session_id")
    if not session_id:
        return {"success": False, "error": "Missing session_id"}
    await sessions.reset(session_id)
    return {"success": True}

