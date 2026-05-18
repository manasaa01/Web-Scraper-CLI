from typing import Any

from playwright.async_api import Page

from app.models.schemas import ExecuteRequest


async def execute_command(page: Page, req: ExecuteRequest) -> Any:
    cmd = (req.command or "").strip().lower()
    timeout_ms = req.timeout_ms or 30000

    if cmd == "navigate":
        if not req.url:
            raise ValueError("Missing url")
        await page.goto(req.url, timeout=timeout_ms, wait_until="domcontentloaded")
        return {"url": page.url}

    if cmd in {"show", "show code", "show_code", "showcode"}:
        html = await page.content()
        return {"html": html}

    if cmd == "capture":
        if not req.selector:
            raise ValueError("Missing selector")
        locator = page.locator(req.selector)
        await locator.first.wait_for(timeout=timeout_ms, state="attached")
        inner_html = await locator.first.inner_html()
        return {"selector": req.selector, "inner_html": inner_html}

    if cmd == "click":
        if not req.selector:
            raise ValueError("Missing selector")
        locator = page.locator(req.selector).first
        await locator.wait_for(timeout=timeout_ms, state="visible")
        await locator.click(timeout=timeout_ms)
        return {"selector": req.selector, "url": page.url}

    if cmd == "extract":
        if not req.selector:
            raise ValueError("Missing selector")
        locator = page.locator(req.selector).first
        await locator.wait_for(timeout=timeout_ms, state="attached")
        text = await locator.text_content()
        return {"selector": req.selector, "text": text}

    if cmd == "screenshot":
        b64 = await page.screenshot(timeout=timeout_ms, full_page=True, type="png", encoding="base64")
        return {"mime": "image/png", "base64": b64}

    raise ValueError(f"Unknown command: {req.command}")
