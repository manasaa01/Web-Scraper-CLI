import asyncio
import uuid
from typing import Dict

from playwright.async_api import Page, async_playwright


class SessionManager:
    def __init__(self):
        self._lock = asyncio.Lock()
        self._playwright = None
        self._browser = None
        self._pages: Dict[str, Page] = {}
        self._contexts = {}

    async def _ensure_browser(self):
        if self._browser is not None:
            return
        self._playwright = await async_playwright().start()
        self._browser = await self._playwright.chromium.launch(headless=True)

    async def get_page(self, session_id: str) -> Page:
        async with self._lock:
            await self._ensure_browser()
            if session_id in self._pages:
                return self._pages[session_id]

            context = await self._browser.new_context()
            page = await context.new_page()
            self._pages[session_id] = page
            self._contexts[session_id] = context
            return page

    async def reset(self, session_id: str):
        async with self._lock:
            self._pages.pop(session_id, None)
            context = self._contexts.pop(session_id, None)
            if context is not None:
                await context.close()

    async def new_session_id(self) -> str:
        return str(uuid.uuid4())


sessions = SessionManager()
