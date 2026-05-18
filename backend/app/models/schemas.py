from typing import Any, Optional
from pydantic import BaseModel


class ExecuteRequest(BaseModel):
    session_id: str
    command: str
    selector: Optional[str] = None
    url: Optional[str] = None
    attribute: Optional[str] = None
    # timeout in ms
    timeout_ms: Optional[int] = 30000


class ExecuteResponse(BaseModel):
    success: bool
    session_id: str
    data: Any

