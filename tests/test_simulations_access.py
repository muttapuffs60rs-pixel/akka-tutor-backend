import tempfile
import unittest
from pathlib import Path
from unittest.mock import Mock, patch
from fastapi import FastAPI, HTTPException
from fastapi.testclient import TestClient
from simulations_access import create_simulations_router

class SimulationAccessTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = Path(self.tmp.name)
        (self.root / 'index.html').write_text('private-library')
        (self.root / 'model.glb').write_bytes(b'model')
        self.db = Mock()
        self.db.rpc.return_value.execute.return_value.data = {'eligible': True}
        self.authenticated = True
        def user():
            if not self.authenticated: raise HTTPException(401)
            return 'user-1'
        app = FastAPI()
        app.include_router(create_simulations_router(self.db, user, self.root))
        self.client = TestClient(app, base_url='https://testserver')
        self.addCleanup(self.tmp.cleanup)

    def ticket(self):
        r = self.client.post('/simulations/access')
        self.assertEqual(r.status_code, 200)
        return r.json()['path'].split('#')[1]

    def test_free_expired_and_anonymous_cannot_open(self):
        self.assertEqual(self.client.get('/simulations/').status_code, 401)
        self.assertEqual(self.client.get('/simulations/model.glb').status_code, 401)
        self.db.rpc.return_value.execute.return_value.data = {'eligible': False}
        self.assertEqual(self.client.post('/simulations/access').status_code, 403)
        self.authenticated = False
        self.assertEqual(self.client.post('/simulations/access').status_code, 401)

    def test_subscriber_files_cookie_and_one_use_ticket(self):
        ticket = self.ticket()
        r = self.client.post('/simulations/exchange', json={'ticket': ticket})
        self.assertEqual(r.status_code, 200)
        for flag in ['HttpOnly', 'Secure', 'SameSite=strict']:
            self.assertIn(flag, r.headers['set-cookie'])
        r = self.client.get('/simulations/')
        self.assertEqual(r.text, 'private-library')
        self.assertIn('no-store', r.headers['cache-control'])
        self.assertEqual(self.client.get('/simulations/model.glb').status_code, 200)
        self.assertEqual(self.client.post('/simulations/exchange', json={'ticket': ticket}).status_code, 401)
        self.db.rpc.return_value.execute.return_value.data = {'eligible': False}
        self.assertEqual(self.client.get('/simulations/model.glb').status_code, 403)

    def test_expiry_tampering_and_traversal(self):
        ticket = self.ticket()
        with patch('simulations_access.time.time', return_value=9999999999):
            self.assertEqual(self.client.post('/simulations/exchange', json={'ticket': ticket}).status_code, 401)
        self.assertEqual(self.client.post('/simulations/exchange', json={'ticket':'forged'}).status_code, 401)
        self.client.post('/simulations/exchange', json={'ticket':self.ticket()})
        self.assertEqual(self.client.get('/simulations/%2e%2e%2fmain.py').status_code, 404)
        self.assertEqual(self.client.get('/simulations/missing.js').status_code, 404)

    def test_revoked_between_issue_and_exchange(self):
        ticket = self.ticket()
        self.db.rpc.return_value.execute.return_value.data = {'eligible':False}
        self.assertEqual(self.client.post('/simulations/exchange', json={'ticket':ticket}).status_code, 403)

    def test_database_failure_fails_closed(self):
        self.db.rpc.side_effect = RuntimeError('offline')
        self.assertEqual(self.client.post('/simulations/access').status_code, 503)

if __name__ == '__main__': unittest.main()
