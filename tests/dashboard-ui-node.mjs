import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../server.mjs',import.meta.url),'utf8').split('\n');
const js=JSON.parse(source[1].slice(9));
const helpers=js.slice(js.indexOf('function dashboardSyncState()'),js.indexOf('async function draftList()'));
const esc=js.match(/^const esc=.*$/m)[0];
const btn=js.match(/^const btn=.*$/m)[0];
function fake({admin=false,offline=false,rows=0,problem='',name='École <test>'}={}){
 const d={admin,shopId:1,sites:[name,'Autre']},navigator={onLine:!offline},location={hostname:'erpvirgile.com'},offlineRows=Array(rows),queueProblem=problem,site=0;
 const env=new Function('d','navigator','location','offlineRows','queueProblem','site',esc+'\n'+btn+'\nconst queueScope=x=>x?.shopId;const activeSite=i=>i===0;const langSelect=()=>"<select data-language></select>";let last="";const modal=s=>{last=s};'+helpers+';return {dashboardTools,dashboardSite,synchronizationOptions,dashboardMenu,result:()=>last};');
 return env(d,navigator,location,offlineRows,queueProblem,site);
}
test('compact toolbar exposes sync, assistant and tools; admin access remains conditional',()=>{
 const ui=fake({admin:true});const bar=ui.dashboardTools();
 assert.match(bar,/dash-status dash-online/);assert.match(bar,/0 en attente/);
 assert.match(bar,/data-act="overview"/);assert.match(bar,/data-act="assistant"/);assert.match(bar,/data-act="dashboardTools"/);
 assert.doesNotMatch(bar,/Synchroniser maintenant|Voir les brouillons|Langue \/ Language/);
 const normal=fake();assert.doesNotMatch(normal.dashboardTools(),/data-act="overview"/);normal.dashboardMenu();assert.doesNotMatch(normal.result(),/supportInbox|designerRead|data-act="overview"/);
 ui.dashboardMenu();assert.match(ui.result(),/data-language/);assert.match(ui.result(),/supportInbox/);assert.match(ui.result(),/designerRead/);assert.match(ui.result(),/data-act="go:8"/);
});
test('offline and pending status visible; manual sync disabled offline, drafts stay accessible',()=>{
 const offline=fake({offline:true,rows:3});assert.match(offline.dashboardTools(),/Hors connexion/);assert.match(offline.dashboardTools(),/3 en attente/);assert.match(offline.dashboardTools(),/dash-notice/);
 offline.synchronizationOptions();assert.match(offline.result(),/disabled>Synchroniser maintenant/);assert.match(offline.result(),/data-act="draftList"/);
 const queued=fake({rows:2,problem:'Conflit <stock>'});assert.match(queued.dashboardTools(),/Synchronisation interrompue/);queued.synchronizationOptions();assert.match(queued.result(),/Conflit &lt;stock&gt;/);assert.match(queued.result(),/data-act="syncDrafts"/);
});
test('branch picker retains native options and full escaped selected name; KPIs precede shortcuts',()=>{
 const ui=fake();const picker=ui.dashboardSite();assert.match(picker,/École &lt;test&gt;/);assert.match(picker,/select id="site"/);assert.match(picker,/option value="0" selected/);assert.match(picker,/Autre \(inactive\)/);
 const dash=js.slice(js.indexOf('function dashboard(rows)'),js.indexOf('function catalog()'));assert.ok(dash.indexOf('class="stats"')<dash.indexOf('dash-mobile-links'));
 assert.match(dash,/\[2,4,6\]\.map/);
 assert.match(js,/subscriptionBanner\(\)\+dashboardTools\(\)/);
 assert.match(js,/if\(a==='syncOptions'\)return synchronizationOptions\(\)/);
 assert.match(js,/if\(a==='dashboardTools'\)return dashboardMenu\(\)/);
});
