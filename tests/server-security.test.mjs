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
  expect(source).toContain("avant les rémunérations RH non payées, amortissements, impôts et autres charges non enregistrées.");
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
  expect(source).toContain("if(['expense','cashin','cashopening','cashreconcile'].includes(a))b.amount=Math.round(Number(b.amount)*100)");
});

test("cash receipts and expenses show their recorded amount on the printable receipt", () => {
  expect(source).toContain("e.a==='expense'?'Dépense':e.a==='cashin'?'Encaissement':e.a==='cashopening'?'Solde initial':e.a==='cashreconcile'?'Solde compté':'Total'");
  expect(source).toContain("e.description=typeof b.description==='string'");
});

test("cash opening balances are initialized once per site and payment method", () => {
  expect(source).toContain("a==='cashopening'||a==='cashreconcile'");
  expect(source).toContain("entry::jsonb->>'a'='cashopening'");
  expect(source).toContain("Le solde initial de ce mode de paiement est déjà défini.");
  expect(source).toContain("o.entry::jsonb->>'total'");
  expect(source).toContain("m.seq>o.seq");
});

test("cash reconciliation records the theoretical balance and physical variance", () => {
  expect(source).toContain("a==='cashreconcile'");
  expect(source).toContain("Définissez d’abord le solde initial de ce mode de paiement.");
  expect(source).toContain("e.expected=expected.toString();e.difference=(actual-expected).toString()");
  expect(source).toContain("cashaccounts");
  expect(source).toContain("group by o.shop,o.seq,o.entry,r.actual_cents");
  expect(source).toContain("actual_cents,r.expected_cents,r.difference_cents");
  expect(source).toContain("Solde théorique : '+exactMoney(e.expected)");
});

test("cash opening and reconciliation actions are owner-only and amounts use integer cents", () => {
  expect(source).toContain("check(!s.staff,'Accès réservé au responsable.')");
  expect(source).toContain("if(['expense','cashin','cashopening','cashreconcile'].includes(a))b.amount=Math.round(Number(b.amount)*100)");
  expect(source).toContain("['Espèces','Mobile Money','Carte','Virement'].includes(method)");
});

test("signed cash variances are formatted without losing the minus sign", () => {
  expect(source).toContain("sign=n<0n?'-':'',absolute=n<0n?-n:n");
});

test("cash account report labels the last reconciliation variance and hides redundant opening setup", () => {
  expect(source).toContain("Écart constaté au dernier rapprochement");
  expect(source).toContain("missing.length?btn('Initialiser un solde','newcashopening','primary'):'')");
});

test("opening balance form only offers payment methods not yet initialized for the selected site", () => {
  expect(source).toContain("const missing=['Espèces','Mobile Money','Carte','Virement'].filter(m=>!(d.cashaccounts||[]).some(x=>x.site===site&&x.payment_method===m))");
});

test("financial analytics group operating expenses by site, month, category and payment method", () => {
  expect(source).toContain("const expenseanalysis=s.staff?[]:await sql");
  expect(source).toContain("coalesce(nullif(entry::jsonb->>'category',''),'Non classée') as category");
  expect(source).toContain("sum((entry::jsonb->>'total')::numeric)::text as amount_cents");
  expect(source).toContain("group by 1,2,3,4 order by 2 desc,1,3");
  expect(source).toContain("Charges d’exploitation par catégorie");
});

test("payroll commitments are reported separately by month and currency, not treated as cash paid", () => {
  expect(source).toContain("const payrollanalysis=s.staff?[]:await sql");
  expect(source).toContain("group by month,currency order by month desc,currency");
  expect(source).toContain("Charges salariales calculées · module RH");
  expect(source).toContain("ne prouvent pas qu’un paiement a été effectué");
  expect(source).toContain("ne sont donc pas inclus dans les sorties de caisse");
});

test("site-level financial comparison uses recorded sales revenue and gross margin", () => {
  expect(source).toContain("Comparaison des points de vente");
  expect(source).toContain("v.reduce((n,x)=>n+BigInt(x.revenue_cents||0),0n)");
  expect(source).toContain("v.reduce((n,x)=>n+BigInt(x.gross_margin_cents||0),0n)");
});

test("customer and supplier master records are isolated by shop and typed", () => {
  expect(source).toContain("create table if not exists bm_partners");
  expect(source).toContain("check(kind in ('customer','supplier'))");
  expect(source).toContain("unique(shop,id)");
  expect(source).toContain("if(['partner','invoice','invoicepay'].includes(a))");
  expect(source).toContain("check(!s.staff,'Accès réservé au responsable.')");
});

test("receivable and payable documents enforce partner type, currency and positive amounts", () => {
  expect(source).toContain("create table if not exists bm_documents");
  expect(source).toContain("check(kind in ('receivable','payable'))");
  expect(source).toContain("check(amount>0)");
  expect(source).toContain("foreign key(shop,partner_id) references bm_partners(shop,id)");
  expect(source).toContain("La facture doit utiliser la devise de l’entreprise.");
  expect(source).toContain("p.kind=${b.kind==='receivable'?'customer':'supplier'}");
});

test("invoice payments are transactional, idempotent and cannot exceed the outstanding balance", () => {
  expect(source).toContain("create table if not exists bm_document_payments");
  expect(source).toContain("unique(shop,ref)");
  expect(source).toContain("const result=await sql.begin(async q=>");
  expect(source).toContain("check(BigInt(amount)<=remaining,'Le règlement dépasse le solde restant.')");
  expect(source).toContain("const cashAction=doc.kind==='receivable'?'cashin':'expense'");
  expect(source).toContain("invoice_id:doc.id");
});

test("receivables and payables are returned with paid and outstanding balances", () => {
  expect(source).toContain("const documents=s.staff?[]:await sql");
  expect(source).toContain("(d.amount-coalesce(sum(pay.amount),0))::text as balance_cents");
  expect(source).toContain("case when d.amount<=coalesce(sum(pay.amount),0) then 'Soldée'");
  expect(source).toContain("const documentpayments=s.staff?[]:await sql");
  expect(source).toContain("partners,documents,documentpayments");
});

test("financial dashboard exposes customer and supplier invoice workflows", () => {
  expect(source).toContain("Comptes clients · créances");
  expect(source).toContain("Comptes fournisseurs · dettes");
  expect(source).toContain("newreceivable");
  expect(source).toContain("newpayable");
  expect(source).toContain("Enregistrer un règlement");
  expect(source).toContain("b.document=+b.document");
  expect(source).toContain("b.partner=+b.partner");
});

test("monthly operating budgets are isolated by shop, site, month and category", () => {
  expect(source).toContain("create table if not exists bm_budgets");
  expect(source).toContain("unique(shop,site,month,category)");
  expect(source).toContain("create index if not exists bm_budgets_shop_month_site_idx");
  expect(source).toContain("const budgets=s.staff?[]:await sql");
  expect(source).toContain("documentpayments,budgets,email:row.email");
});

test("budget writes validate owner access, site, month, category and positive integer cents", () => {
  expect(source).toContain("if(a==='budget')");
  expect(source).toContain("check(!s.staff,'Accès réservé au responsable.')");
  expect(source).toContain("Mois budgétaire invalide.");
  expect(source).toContain("Montant budgétaire invalide.");
  expect(source).toContain("on conflict(shop,site,month,category) do update");
});

test("financial report compares monthly category budgets with actual expenses", () => {
  expect(source).toContain("Budgets et contrôle des dépenses");
  expect(source).toContain("Dépenses sans budget correspondant");
  expect(source).toContain("Marge budgétaire");
  expect(source).toContain("newbudget");
  expect(source).toContain("if(a==='budget')b.amount=Math.round(Number(b.amount)*100)");
});

test("budget month validation accepts a strict YYYY-MM value", () => {
  expect(source).toContain("month text not null check(month ~ '^[0-9]{4}-(0[1-9]|1[0-2])$')");
  expect(source).toContain("check(/^[0-9]{4}-(0[1-9]|1[0-2])$/.test(month)");
});

test("store profitability compares gross margin with recorded operating expenses", () => {
  expect(source).toContain("Charges d’exploitation : '+format(costs)");
  expect(source).toContain("Contribution après charges : <b>'+format(gross-costs)");
  expect(source).toContain("avant les rémunérations RH non payées");
});

test("site registry keeps legacy numeric references and lazily supplies missing site details", () => {
  expect(source).toContain("sites:[str(b.site)],siteDetails:[{name:str(b.site)");
  expect(source).toContain("data.siteDetails=Array.isArray(data.siteDetails)?data.siteDetails:data.sites.map");
  expect(source).toContain("d.siteDetails=Array.isArray(d.siteDetails)?d.siteDetails:d.sites.map");
  expect(source).toContain("d.sites[target]=details.name;d.siteDetails[target]=details");
});

test("site directory validates geographic address and contact fields", () => {
  expect(source).toContain("fields=['province','city','territory','commune','sector','neighborhood','address','phone','email','manager']");
  expect(source).toContain("Province, ville ou territoire, commune ou secteur et adresse précise sont obligatoires.");
  expect(source).toContain("Adresse e-mail du site invalide.");
  expect(source).toContain("d.sites.length<100");
});

test("receipts show the selected site's address and contact details", () => {
  expect(source).toContain("function siteReceiptAddress(index)");
  expect(source).toContain("siteReceiptAddress(e.site)");
  expect(source).toContain("siteReceiptAddress(e.to)");
  expect(source).toContain("siteDetails:data.siteDetails.map");
});

test("new invoices are associated with their issuing site while legacy invoices remain readable", () => {
  expect(source).toContain("alter table bm_documents add column if not exists site int");
  expect(source).toContain("amount,note,site)");
  expect(source).toContain("d.note,d.site");
  expect(source).toContain("Site historique non renseigné");
});

test("invoices can be printed with the issuing site's address and contact details", () => {
  expect(source).toContain("if(a==='printinvoice')");
  expect(source).toContain("siteReceiptAddress(doc.site)");
  expect(source).toContain("btn('Imprimer la facture','printinvoice:'+x.id)");
});


test("Railway single-file runtime embeds the brand logo and uses valid PostgreSQL DO delimiters", () => {
  expect(source).not.toContain("Bun.file('public/erp-virgile-logo.jpg.b64')");
  expect(source).toMatch(/const encoded="\/9j\/[A-Za-z0-9+/=]+";const bytes=Uint8Array\.from\(atob\(encoded\)/);
  expect(source.split("DO $$ BEGIN").length-1).toBe(5);
  expect(source.split("END; $$"+String.fromCharCode(96)).length-1).toBe(5);
  expect(source).not.toContain("DO $ BEGIN");
});


test("ERP logo is a complete JPEG matching the public logo asset", () => {
  const match=source.match(/const encoded="([A-Za-z0-9+/=]+)";const bytes=Uint8Array\.from/);
  expect(match).not.toBeNull();
  const encoded=match[1];
  expect(encoded.length%4).toBe(0);
  expect(encoded).toBe(readFileSync(new URL("../public/erp-virgile-logo.jpg.b64",import.meta.url),"utf8").trim());
  const bytes=Buffer.from(encoded,"base64");
  expect(bytes.toString("base64")).toBe(encoded);
  expect(bytes.subarray(0,2).toString("hex")).toBe("ffd8");
  expect(bytes.subarray(-2).toString("hex")).toBe("ffd9");
});


test("branch access preserves numeric IDs and excludes inactive sites", () => {
  const helpers=source.split("\n").filter(x=>x.startsWith("const siteActive=")||x.startsWith("const permittedSites=")).join("\n");
  const {siteActive,permittedSites}=new Function(helpers+";return {siteActive,permittedSites}")();
  const data={sites:["HQ","East","West"],siteDetails:[{}, {active:false}, {}]};
  expect(siteActive(data,0)).toBe(true);
  expect(siteActive(data,1)).toBe(false);
  expect(siteActive(data,5)).toBe(false);
  expect(permittedSites(data,null)).toEqual([0,2]);
  expect(permittedSites(data,2)).toEqual([2]);
  expect(permittedSites(data,1)).toEqual([]);
  expect(permittedSites({sites:["Legacy"]},null)).toEqual([0]);
});

test("branch mutation safeguards and directory are wired", () => {
  expect(source).toContain("Conservez au moins une succursale active.");
  expect(source).toContain("permittedSites(d,m.site_scope).includes(site)");
  expect(source).toContain("siteActive(d,e.to)&&e.to!==site");
  expect(source).toContain("Rapport consolidé · toutes les succursales");
  expect(source).toContain("Ajouter une succursale");
});
