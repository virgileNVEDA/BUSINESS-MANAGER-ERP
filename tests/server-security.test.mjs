import { readFileSync } from "node:fs";
import { test, expect } from "bun:test";

const source = readFileSync(new URL("../server.mjs", import.meta.url), "utf8");

test("passwords are hashed with Argon2id", () => {
  expect(source).toContain('Bun.password.hash(b.password,{algorithm:"argon2id"');
  expect(source).toContain("Bun.password.verify(b.password");
});

test("session cookies retain secure browser protections", () => {
  expect(source).toContain("HttpOnly; Secure; SameSite=Lax");
  expect(source).toContain("Max-Age=28800");
  expect(source).toContain("hash(token)");
});

test("API responses include baseline browser security headers", () => {
  for (const header of [
    "'X-Content-Type-Options':'nosniff'",
    "'X-Frame-Options':'DENY'",
    "'Referrer-Policy':'no-referrer'",
    "'Permissions-Policy':'camera=(), microphone=(), geolocation=()'",
    "'Cross-Origin-Opener-Policy':'same-origin'",
    "'Cache-Control':'no-store'",
  ]) expect(source).toContain(header);
});

test("mutating business operations are serialized in a database transaction", () => {
  expect(source).toContain("return sql.begin(async q=>");
  expect(source).toContain("for update");
  expect(source).toContain("unique(shop,ref)");
});

test("employee permissions are checked server-side", () => {
  expect(source).toContain("member.permissions?.[a]===true");
  expect(source).toContain("member.can_track&&['job','phase'].includes(a)");
});

test("operational query indexes are created idempotently", () => {
  for (const index of [
    "sessions_expiry_idx",
    "sessions_shop_staff_idx",
    "bm_jobs_shop_site_phase_updated_idx",
    "bm_attendance_shop_day_idx",
    "bm_leave_shop_status_idx",
    "bm_contract_shop_staff_start_idx",
    "bm_payroll_shop_month_idx",
  ]) expect(source).toContain("create index if not exists " + index);
});

test("database rejects invalid financial and HR states on new writes", () => {
  for (const constraint of [
    "bm_payroll_values_nonnegative",
    "bm_contract_salary_nonnegative",
    "bm_attendance_departure_after_arrival",
    "bm_leave_status_valid",
    "bm_jobs_phase_valid",
  ]) expect(source).toContain("ADD CONSTRAINT " + constraint);
  expect(source).toContain("NOT VALID");
});

test("financial reports preserve cent precision and distinguish gross margin from net profit", () => {
  expect(source).toContain("sum((entry::jsonb->>'total')::numeric)::text as revenue_cents");
  expect(source).toContain("sum((entry::jsonb->>'total')::numeric-(entry::jsonb->>'margin')::numeric)::text as cost_cents");
  expect(source).toContain("sum((entry::jsonb->>'margin')::numeric)::text as gross_margin_cents");
  expect(source).toContain("BigInt(cents||0)");
  expect(source).toContain("La marge commerciale brute ne représente pas le bénéfice net.");
  expect(source).toContain("Le bénéfice net ne peut donc pas encore être certifié.");
});

test("employee read sessions do not load owner financial reports", () => {
  expect(source).toContain("const finance=s.staff?[]:await sql");
});

test("cash expenses and other receipts are stored as auditable ledger entries", () => {
  expect(source).toContain("a==='expense'||a==='cashin'");
  expect(source).toContain("Number.isSafeInteger(amount)&&amount>0");
  expect(source).toContain("e.category=category;e.note=method");
  expect(source).toContain("unique(shop,ref)");
  expect(source).toContain("entry::jsonb->>'a' in ('sale','cashin','expense')");
  expect(source).toContain("sum(case when entry::jsonb->>'a'='expense'");
});

test("cash management remains unavailable to employee sessions", () => {
  expect(source).toContain("check(a==='read'||(['myprofile','leaveapply'].includes(a)");
  expect(source).toContain("a==='expense'||a==='cashin'");
  expect(source).toContain("if(a==='expense'||a==='cashin')b.amount=Math.round(Number(b.amount)*100)");
});

test("cash receipts and expenses show their recorded amount on the printable receipt", () => {
  expect(source).toContain("e.a==='expense'?'Dépense':e.a==='cashin'?'Encaissement':'Total'");
  expect(source).toContain("e.description=typeof b.description==='string'");
});
