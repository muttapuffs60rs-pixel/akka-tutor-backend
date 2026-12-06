"""Subscriber-only delivery of the simulation HTML, scripts and model assets."""
import json
import secrets
import threading
import time
from pathlib import Path
from fastapi import APIRouter, Depends, HTTPException, Request
from fastapi.responses import FileResponse, HTMLResponse, JSONResponse
from database_reliability import retry_database

START_PAGE = '''<!doctype html><html><meta name="viewport" content="width=device-width,initial-scale=1"><title>Arivora Simulations</title><body style="font:18px system-ui;background:#101725;color:white;padding:32px"><h1>Opening simulations…</h1><p id="message">Checking your subscriber access.</p><a href="https://arivora.onrender.com/" style="color:#7dd3fc">Return to Arivora</a><script>
const ticket=location.hash.slice(1);history.replaceState(null,'','/simulations/start');
fetch('/simulations/exchange',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ticket})}).then(async r=>{if(!r.ok)throw Error();location.replace('/simulations/');}).catch(()=>{document.querySelector('h1').textContent='Please reopen Simulations from Arivora';document.querySelector('#message').textContent='Your access link expired or an active paid subscription is required.';});
</script></body></html>'''


def create_simulations_router(database, current_user, root=None):
    router = APIRouter(prefix='/simulations')
    root = Path(root or Path(__file__).parent / 'subscriber_simulations').resolve()
    tickets, sessions = {}, {}
    lock = threading.Lock()
    headers = {'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'X-Frame-Options': 'DENY'}

    def require_paid(uid):
        try:
            result = retry_database(lambda: database.rpc('learning_topup_eligibility', {'target_user_id': uid}).execute().data)
        except Exception:
            raise HTTPException(503, 'Subscription check is unavailable. Please try again.')
        if not isinstance(result, dict) or result.get('eligible') is not True:
            raise HTTPException(403, 'An active paid subscription is required for the full simulation library.')

    def prune():
        now = time.time()
        for store in (tickets, sessions):
            for key in [key for key, value in store.items() if value['expires'] <= now]:
                del store[key]

    @router.post('/access')
    def access(uid: str = Depends(current_user)):
        require_paid(uid)
        if not (root / 'index.html').is_file():
            raise HTTPException(503, 'Simulations are being updated. Please try again shortly.')
        with lock:
            prune()
            if len(tickets) >= 5000:
                raise HTTPException(429, 'Please try again shortly.')
            ticket = secrets.token_urlsafe(32)
            tickets[ticket] = {'uid': uid, 'expires': time.time() + 300}
        return JSONResponse({'path': '/simulations/start#' + ticket}, headers=headers)

    @router.get('/start')
    def start():
        return HTMLResponse(START_PAGE, headers=headers)

    @router.post('/exchange')
    async def exchange(request: Request):
        body = await request.body()
        if len(body) > 1024:
            raise HTTPException(400, 'Invalid access link')
        try:
            ticket = json.loads(body).get('ticket')
        except (ValueError, AttributeError):
            raise HTTPException(400, 'Invalid access link')
        if not isinstance(ticket, str) or len(ticket) > 100:
            raise HTTPException(400, 'Invalid access link')
        with lock:
            prune()
            grant = tickets.pop(ticket, None)
        if not grant:
            raise HTTPException(401, 'Please reopen Simulations from Arivora.')
        # Check again on exchange, and on every protected file request.
        from starlette.concurrency import run_in_threadpool
        await run_in_threadpool(require_paid, grant['uid'])
        with lock:
            if len(sessions) >= 5000:
                raise HTTPException(429, 'Please try again shortly.')
            session = secrets.token_urlsafe(32)
            sessions[session] = {'uid': grant['uid'], 'expires': time.time() + 3600}
        response = JSONResponse({'ready': True}, headers=headers)
        response.set_cookie('arivora_simulations', session, max_age=3600, secure=True, httponly=True, samesite='strict', path='/simulations')
        return response

    @router.get('/{asset:path}')
    def content(asset: str, request: Request):
        with lock:
            prune()
            grant = sessions.get(request.cookies.get('arivora_simulations', ''))
        if not grant:
            raise HTTPException(401, 'Please open Simulations from your Arivora account.')
        require_paid(grant['uid'])
        candidate = (root / (asset or 'index.html')).resolve()
        if not candidate.is_relative_to(root) or not candidate.is_file() or candidate.suffix not in {'.html','.js','.css','.glb','.svg','.png','.jpg','.webp','.json','.woff2'}:
            raise HTTPException(404, 'Not found')
        return FileResponse(candidate, headers=headers)

    return router
