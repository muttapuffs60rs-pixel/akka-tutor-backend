import {PGlite} from '../../.credit-pg-runtime/package/dist/index.js';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const db=new PGlite();
await db.exec(`CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role;
CREATE SCHEMA auth; CREATE TABLE auth.users(id uuid PRIMARY KEY,created_at timestamptz);
CREATE TABLE learning_credit_policy(singleton boolean PRIMARY KEY,welcome_from timestamptz,welcome_amount integer,welcome_amount_from timestamptz,launch_bonus_amount integer,launch_bonus_from timestamptz,launch_bonus_until timestamptz);
INSERT INTO learning_credit_policy VALUES(true,'2026-10-01',30000,'2026-10-10',20000,'2026-10-20','2026-10-21');
CREATE TABLE learning_credit_wallets(user_id uuid PRIMARY KEY,credit_date date,daily_remaining bigint DEFAULT 15000,welcome_remaining bigint CHECK(welcome_remaining BETWEEN 0 AND 50000),welcome_allowance bigint CHECK(welcome_allowance BETWEEN 0 AND 50000),active_request uuid,active_since timestamptz);
CREATE TABLE learning_credit_topups(user_id uuid,remaining bigint,expires_at timestamptz);
INSERT INTO auth.users SELECT ('00000000-0000-0000-0000-'||lpad(i::text,12,'0'))::uuid,'2026-11-01'::timestamptz FROM generate_series(1,4) i;
INSERT INTO learning_credit_wallets(user_id,credit_date,welcome_remaining,welcome_allowance) VALUES
('00000000-0000-0000-0000-000000000001',current_date,12000,30000),
('00000000-0000-0000-0000-000000000002',current_date,0,30000),
('00000000-0000-0000-0000-000000000003',current_date,23000,50000);`);
// Install the current production balance function, then the new migration.
const legacy=fs.readFileSync(new URL('../supabase_welcome_30000.sql', import.meta.url),'utf8');
await db.exec(legacy.slice(legacy.indexOf('CREATE OR REPLACE FUNCTION')).replace('COMMIT;',''));
const migration=fs.readFileSync(new URL('../supabase_welcome_50000.sql', import.meta.url),'utf8');
await db.exec(migration);await db.exec(migration);
const rows=(await db.query('SELECT welcome_remaining,welcome_allowance,daily_remaining FROM learning_credit_wallets ORDER BY user_id')).rows;
assert.deepEqual(rows.map(r=>Number(r.welcome_remaining)),[32000,20000,23000]);
assert(rows.every(r=>Number(r.welcome_allowance)===50000&&Number(r.daily_remaining)===15000));
const balance=(await db.query("SELECT learning_credit_balance('00000000-0000-0000-0000-000000000004') AS b")).rows[0].b;
assert.equal(balance.welcome_remaining,50000);assert.equal(balance.welcome_allowance,50000);
console.log('PASS: new grant 50000, existing 30000 grants increased once, spending preserved, exhausted grants upgraded, existing 50000 grants unchanged, daily allowance unchanged.');
await db.close();

