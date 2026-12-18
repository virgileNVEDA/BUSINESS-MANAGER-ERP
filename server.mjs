const html="<!doctype html><html lang=\"fr\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><meta name=\"theme-color\" content=\"#0c2541\"><title>Business Manager ERP · Gestion commerciale</title>\n<style>\n[hidden]{display:none!important}*{box-sizing:border-box}body{margin:0;background:#f3f6fb;color:#10243e;font:15px/1.5 system-ui,sans-serif}h1,h2,h3,p{margin:0 0 14px;line-height:1.24}h2{font-size:24px;letter-spacing:-.8px}h3{font-size:17px}small,.muted{color:#566780;font-size:13px}button,input,select{font:inherit;border:1px solid #dbe4ef;border-radius:11px;background:white;color:inherit;padding:11px 15px;max-width:100%}input,select{width:100%;margin:5px 0 14px}button{cursor:pointer;font-weight:650;transition:.16s}button:hover{filter:brightness(.96);transform:translateY(-1px)}button:disabled{opacity:.55;cursor:wait}.primary,.active{background:#008455;color:white;border-color:transparent}.blue{background:#245df5;color:white;border:0}.ghost{border:0;background:transparent;color:inherit}label{display:block;font-weight:600;font-size:14px}input[type=checkbox]{width:auto;accent-color:#008455}svg{vertical-align:middle}.row,.brand,.nav{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.between{justify-content:space-between}.brand{font-weight:800;letter-spacing:-.6px;font-size:18px;gap:9px;flex-wrap:nowrap}.brand svg{color:#15d699}.nav{padding:22px 5vw;justify-content:space-between}.pill{background:#def9ee;color:#00734b;font-size:12px;font-weight:bold;border-radius:30px;padding:5px 11px}.card,form{background:white;border:1px solid #e1e7f1;padding:20px;border-radius:17px;box-shadow:0 4px 15px #12294805;min-width:0;overflow-wrap:anywhere}.grid,.stats,.split{display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:15px;margin:16px 0}.stats{grid-template-columns:repeat(4,minmax(0,1fr))}.split{grid-template-columns:1.45fr 1fr}.value{font-size:clamp(18px,1.6vw,28px);font-weight:800;letter-spacing:-.7px;margin-top:6px}.icon{display:inline-grid;place-items:center;background:#e5f9ef;color:#008455;width:43px;height:43px;border-radius:14px;flex-shrink:0}.card:nth-child(2) .icon{color:#245df5;background:#e9f1ff}.card:nth-child(3) .icon{color:#d77300;background:#fff3de}.card:nth-child(4) .icon{color:#7847db;background:#efe9ff}.preview .grid{grid-template-columns:1fr 1fr}.line{padding:13px 0;border-bottom:1px solid #edf1f6;overflow-wrap:anywhere}.line:last-child{border:none}.center{max-width:550px;margin:4vh auto;padding:14px}form{padding:26px}form button[type=submit]{width:100%;margin-top:12px}aside{position:fixed;inset:0 auto 0 0;width:240px;background:#10243e;color:white;padding:24px 15px;overflow:auto}aside .brand{margin-bottom:36px}aside button{display:flex;gap:14px;align-items:center;width:100%;font-size:14px;background:none;border:none;color:#d9e3f2;text-align:left;margin:5px 0;padding:14px}aside button:hover{background:#ffffff16}main{margin-left:240px}header{position:sticky;top:0;background:white;z-index:3;padding:14px 3%;border-bottom:1px solid #dde4ee}header select{width:auto;margin:0;max-width:45%}article{padding:24px 3%;max-width:1520px;margin:auto}footer{display:none}.chart{display:block;width:100%;height:160px}.tile{display:flex;flex-direction:column;align-items:start;gap:8px;overflow-wrap:anywhere;padding:16px}.tile b{color:#008455}.error{background:#a32635;color:white;position:fixed;bottom:86px;left:50%;transform:translateX(-50%);padding:12px 18px;z-index:15;border-radius:12px;width:max-content;max-width:95%}.error:empty{display:none}dialog{border:none;border-radius:18px;width:420px;max-width:94%;color:inherit}dialog::backdrop{background:#10243e99}.steps{display:flex;gap:6px;margin:15px 0 24px}.steps span{flex:1;height:5px;border-radius:4px;background:#dde4ee}.steps .done{background:#008455}.mobile{display:none}\n@media(max-width:1000px){.hero,.split{grid-template-columns:1fr}.stats{grid-template-columns:1fr 1fr}.hero{padding-top:4vh}.hero p{max-width:620px}}\n@media(max-width:760px){aside{display:none}main{margin:0 0 88px}.mobile{display:grid}.mobile button{font-size:13px;padding:10px 6px}.mobile svg{display:block;margin:auto auto 5px;color:#245df5}.nav{padding:16px 4%}.brand{font-size:15px}.nav button{font-size:13px;padding:10px}.hero{gap:32px;padding-bottom:40px}.preview,.card{padding:14px}.grid,.mobile{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.mobile{grid-template-columns:repeat(3,minmax(0,1fr))}.stats{gap:9px}header{background:#00784e;color:white}header select{font-size:13px;padding:9px;color:#10243e}header strong{max-width:48%;overflow-wrap:anywhere}footer{display:flex;position:fixed;bottom:0;background:white;width:100%;justify-content:space-around;box-shadow:0 -6px 28px #13284710;padding:7px 0 max(7px,env(safe-area-inset-bottom));z-index:4}footer button{font-size:11px;padding:8px;border:0}footer svg{display:block;margin:0 auto 5px}h2{font-size:21px}article{padding:16px 4%}.card input,input,select{font-size:16px}.value{font-size:17px}form{padding:18px}}\n\n:root{--ink:#152039;--tone:#2563eb;--soft:#eff6ff;--hair:#e3e7f0}\nbody{background:#f5f7fb;color:var(--ink);font-family:Inter,\"Segoe UI\",system-ui,sans-serif;font-variant-numeric:tabular-nums}\n*{min-width:0}button,input,select{border-radius:12px;min-height:44px}button:focus-visible,input:focus,select:focus,a:focus-visible{outline:3px solid #829aff;outline-offset:2px}\n.primary,.blue,.active,.steps .done{background:var(--tone);color:white}.primary{box-shadow:0 5px 12px #19265617}\n.brand{font-size:17px;letter-spacing:-.65px}.brand svg,.monogram{color:white;background:var(--tone);border-radius:11px;padding:7px;width:36px;height:36px;flex-shrink:0}.brand small{font-size:10px;letter-spacing:.1em;color:var(--tone)}\n.nav{background:white;border-bottom:1px solid var(--hair);padding:16px max(5%,(100vw - 1280px)/2);position:sticky;top:0;z-index:3}.nav a{margin-left:auto;margin-right:24px;font-weight:600;text-decoration:none;color:inherit}\n.outline{color:var(--tone);border-color:#c7ccfb;padding-inline:23px}\n.front{background:#fff}.showcase,#secteurs{width:min(90%,1280px);margin:auto}.showcase{display:grid;grid-template-columns:.94fr 1.06fr;align-items:center;gap:4%;padding:clamp(44px,6vw,96px) 0}\n.eyebrow{font-size:11px;font-weight:750;letter-spacing:1.65px;color:var(--tone)}.eyebrow:before{content:\"\";display:inline-block;background:#ff8048;width:8px;height:8px;border-radius:50%;margin-right:9px}\nh1{letter-spacing:-.065em;font-size:clamp(46px,5.25vw,80px);line-height:1.04;margin:22px 0}em{color:var(--tone);font-style:normal}.showcase p{font-size:clamp(16px,1.4vw,20px);line-height:1.62;max-width:490px;color:#536078;margin:0 0 28px}.showcase .primary{padding:16px 26px;font-size:17px}\n.stage{border-radius:32px;padding:8% 7%;background:radial-gradient(ellipse at 95% 95%,#ffb67b,transparent 38%),radial-gradient(ellipse at 5% 90%,#8dcfff,transparent 58%),linear-gradient(130deg,#3836a7,#939afa);position:relative;overflow:hidden}\n.stage:before{content:\"\";position:absolute;border:1px solid #ffffff60;border-radius:50%;width:90%;height:120%;top:-50%;left:34%;box-shadow:0 0 0 24px #ffffff14,0 0 0 50px #ffffff12,0 0 0 78px #ffffff0f}\n.sample{position:relative;background:#fff;border-radius:21px;padding:5%;box-shadow:0 20px 42px #1d206538}.sample svg:not(.chart){color:var(--tone)}.summary,.task{display:flex;align-items:center;justify-content:space-between;background:#f6f7fc;padding:15px;border-radius:13px;margin:20px 0}.task{gap:10px;font-size:13px;margin:16px 0 0;background:#eef0ff}.task span{margin-left:auto;color:#4049ce}.sample .chart{height:135px}\n#secteurs{scroll-margin-top:90px;border-top:1px solid var(--hair);padding:38px 0 60px}#secteurs h2{font-size:clamp(26px,3vw,38px);letter-spacing:-.045em;margin:10px 0 25px}.choices{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.choices button{display:flex;gap:14px;align-items:center;padding:19px;text-align:left}.choices svg{color:var(--tone)}.choices span{margin-left:auto;color:#65728c}.choices button:hover{background:var(--soft);border-color:var(--tone)}.credit{text-align:center;padding:22px;font-size:12px;color:#57647b;background:#f6f8fc}\n.center{margin:5vh auto;text-align:center}.center form{text-align:left;padding:clamp(20px,4vw,36px);box-shadow:0 17px 55px #13214c0c}.center h2{font-size:28px}.center .ghost{color:var(--tone);font-size:14px}.center input[type=password]{margin-bottom:0}\naside{background:white;color:var(--ink);border-right:1px solid var(--hair);padding:24px 14px}aside .brand{font-size:16px;margin-bottom:27px}aside button{color:#536078;margin:3px 0;padding:12px}aside button:hover,aside .blue,footer .blue{background:var(--soft);color:var(--tone)}aside .blue{box-shadow:inset 3px 0 var(--tone)}aside small{display:block;font-size:10px;letter-spacing:.14em;font-weight:700;margin:24px 12px 8px}\nheader strong{display:flex;align-items:center;gap:10px;overflow-wrap:anywhere;max-width:55%}header select{background:#f6f8fc;border-color:transparent;font-weight:600}.logo{width:40px;height:40px;object-fit:contain;border-radius:10px;flex:none}\narticle>div:first-child{margin:4px 0 23px}article h2{margin:0;letter-spacing:-.045em}.card,form,dialog{border-radius:18px}.card,form,.tile{border-color:var(--hair);box-shadow:0 3px 10px #1a254405}.stats .card:first-child{background:linear-gradient(125deg,var(--tone),color-mix(in srgb,var(--tone),#11162f 33%));color:white}.stats .card:first-child small{color:white}.stats .card:first-child .icon{background:#ffffff24;color:white}.stats small{font-weight:600}.stats .value{margin-top:15px}.stats .row{gap:8px}.tile b,.mobile svg{color:var(--tone)}.tile:hover{border-color:var(--tone)}\n.studio{display:grid;grid-template-columns:1fr 1fr;gap:25px}.studio h3{margin:12px 0 18px}.studio .card{background:#f7f8fc;margin-bottom:15px}.studio img{width:64px;height:64px;object-fit:contain}.studio label:has(input[type=checkbox]),.center label:has(input[type=checkbox]){padding:13px 0;border-top:1px solid var(--hair)}input[type=checkbox]{width:20px;height:20px;min-height:0;vertical-align:middle;accent-color:var(--tone);margin:0 8px 0 0}\nbody:has(.center){background:radial-gradient(ellipse at top left,#e4eaff,transparent 55%),#f6f8fe;min-height:100vh}\ndialog{max-height:90dvh;overflow:auto}dialog::backdrop{backdrop-filter:blur(4px)}.row>*{overflow-wrap:anywhere}.chart+.row{gap:2px}.chart+.row small{font-size:11px}\n@media(max-width:1060px){.studio{grid-template-columns:1fr}.split{grid-template-columns:minmax(0,1fr)}}\n@media(max-width:900px){.showcase{grid-template-columns:1fr;gap:35px}.showcase>div:first-child{max-width:610px}.choices{grid-template-columns:1fr 1fr}.stage{padding:6%}.showcase h1{font-size:clamp(42px,8.5vw,67px)}}\n@media(max-width:760px){header{background:white;color:var(--ink);gap:6px!important}header strong{max-width:51%;font-size:14px}.nav a,.brand small{display:none}.nav{padding:12px 4%}.brand{font-size:15px}.nav button{padding:9px 13px}.choices{grid-template-columns:1fr;gap:9px}.choices button{padding:13px}.sample{padding:14px}.sample .row{gap:5px}.sample .chart{height:103px}.summary,.task{padding:10px;font-size:12px;gap:5px}.sample small{font-size:11px}.stage{border-radius:23px;padding:5%}.showcase{padding-top:36px}.showcase h1{margin:17px 0}.sample b{font-size:12px}.task{flex-wrap:wrap}.stats .card{padding:12px}.stats .icon{width:32px;height:32px;border-radius:10px}.stats small{font-size:12px}.stats .value{margin-top:9px}article>div:first-child button{font-size:13px;padding:10px}.mobile button{background:white;min-height:72px}.mobile{gap:7px}footer{border-top:1px solid var(--hair);padding-inline:4px}footer button{flex:1;font-size:11px;padding:7px 1px}footer .blue{border-radius:12px}.split{gap:10px}.center{margin:2vh auto}}\n@media(prefers-reduced-motion:reduce){button{transition:none}}\n\n.employee-card{width:85.6mm;max-width:100%;height:53.98mm;border:1px solid #cbd5e1;border-radius:3mm;overflow:hidden;background:white;color:#10243e;margin:10px auto;display:flex;flex-direction:column}.employee-head,.employee-foot{background:var(--tone,#2563eb);color:white;padding:8px 12px}.employee-head small{display:block;color:white;font-size:9px}.employee-head .logo{float:left;margin-right:8px;width:30px;height:30px}.employee-body{padding:10px 14px;flex:1}.employee-photo{float:left;width:24mm;height:27mm;object-fit:cover;border-radius:2mm;margin-right:10px}.employee-body h3,.employee-body p{margin:4px 0}.employee-foot{font-size:9px;text-align:center}.employee-back{padding:18px;justify-content:center;text-align:center}.employee-back p{font-size:12px}@media print{.employee-card{max-width:none;break-inside:avoid;print-color-adjust:exact;-webkit-print-color-adjust:exact}}\n@media print{body:has(dialog[open]) #root,aside,footer,button,.error,dialog button{display:none}main{margin:0}dialog[open]{display:block;position:static;width:100%}}\n.receipt-copy{padding:12px;border-bottom:1px dashed #888;margin-bottom:12px}.receipt-copy .logo{max-width:64px;max-height:64px;object-fit:contain}@media print{.receipt-copy{break-inside:avoid}.receipt-copy:last-of-type{border:0}}.receipt-identity{font-size:.85em;text-align:center;margin:8px 0;overflow-wrap:anywhere}.official-mark{width:auto;max-width:110px;max-height:75px;object-fit:contain;margin:4px}</style><div id=\"root\"></div><div role=\"alert\" class=\"error\"></div><dialog></dialog><script src=\"/app.js\"></script></html>\n"
const js="const models={\n 'Boutique':['Alimentation','Magasin principal','Commande','Préparation','Prête','Livrée'],\n 'Supermarché':['Épicerie','Magasin principal','Commande','Préparation','Prête','Livrée'],\n 'Grossiste':['Vente en gros','Dépôt principal','Commande','Préparation','Expédiée','Livrée'],\n 'Pharmacie':['Parapharmacie','Officine principale','Réapprovisionnement','Commandé','En transit','Reçu'],\n 'Habillement':['Vêtements','Boutique principale','Commande','Retouches','Prête','Livrée'],\n 'Imprimerie':['Impression numérique','Atelier principal','Travail','Maquette','Impression','Livré'],\n 'Restauration':['Plats','Restaurant principal','Commande','En cuisine','Prête','Servie'],\n 'Réparation':['Pièces détachées','Atelier principal','Intervention','Diagnostic','Réparation','Restituée'],\n 'Autre commerce':['Divers','Site principal','Commande','Préparation','Prête','Livrée']\n}\nconst model=x=>Object.hasOwn(models,x.activity)?models[x.activity]:models.Boutique\nfunction flow(x){return '<div class=\"card\"><small>'+esc(x.activity)+' · '+model(x)[2]+'</small><h3 style=\"margin:8px 0\">'+model(x).slice(3).join(' → ')+'</h3></div>'}\nfunction tracking(){\n const m=model(d), jobs=d.jobs.filter(o=>o.site===site)\n const today=new Date().toLocaleDateString('sv-SE',{timeZone:'Africa/Kinshasa'})\n return flow(d)+btn('+ Ajouter au suivi','newjob','primary')+'<p class=\"muted\" style=\"margin-top:10px\">Ce suivi ne modifie ni la caisse ni le stock. Enregistrez les mouvements séparément.</p>'+\n [0,1,2].map(k=>{\n const list=jobs.filter(o=>o.phase===k)\n return '<section class=\"card\" style=\"overflow-wrap:anywhere\"><h3>'+m[k+3]+' · '+list.length+'</h3>'+list.map(o=>'<div class=\"line\"><strong>#'+o.id+' · '+esc(o.subject)+'</strong><br>'+esc(o.party)+(o.detail?'<br>'+esc(o.detail):'')+' · '+esc(o.due.split('-').reverse().join('/'))+(o.due<today&&k<2?' <b style=\"color:#b42318\">En retard</b>':'')+'<div class=\"row\">'+(k?btn('← '+m[k+2],'undo:'+o.id,'ghost'):'')+(k<2?btn(m[k+4]+' →','next:'+o.id,'primary'):'')+'</div></div>').join('')+(k===2?'<small>Les 30 dernières clôtures de ce site sont affichées.</small>':'')+'</section>'\n }).join('')\n}\nconst $=s=>document.querySelector(s),root=$('#root'),dialog=$('dialog')\nconst esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('\"','&quot;').replaceAll(\"'\",\"&#39;\")\nconst paths=['M3 10l9-7 9 7v11h-6v-7H9v7H3z','M2 3h3l3 13h11l3-10H6M10 20h.1M18 20h.1','M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10','M3 4h18v5H3zM5 9v12h14V9M10 13h4','M5 3h14v18l-4-2-3 2-3-2-4 2zM9 8h6M9 12h4','M4 11v10h16V11M2 10l3-7h14l3 7H2M9 21v-7h6v7','M3 3v18h18M8 16v-4M13 16V6M18 16V9','M3 6h8m4 0h6M3 18h3m4 0h11M11 4h4v4h-4zM6 16h4v4H6z','M10 4H3v16h7M9 12h13l-5-5m5 5-5 5','M3 7h18v15H3zM8 7V5a4 4 0 0 1 8 0v2M8 18v-3m4 3v-6m4 6v-8']\nfunction svg(i){return '<svg width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.85\" stroke-linecap=\"round\" stroke-linejoin=\"round\" viewBox=\"0 0 24 24\"><path d=\"'+paths[i]+'\"/></svg>'}\nconst brand='<div class=\"brand\">'+svg(9)+' Business Manager <small>ERP</small></div>'\nconst btn=(text,act,c='')=>'<button type=\"button\" class=\"'+c+'\" data-act=\"'+act+'\">'+text+'</button>'\nconst input=(l,k,v='',type='text',extra='required')=>'<label>'+l+'<input name=\"'+k+'\" type=\"'+type+'\" value=\"'+esc(v)+'\" '+extra+'></label>'\nconst select=(l,k,list)=>'<label>'+l+'<select name=\"'+k+'\">'+list.map(x=>'<option>'+esc(x)+'</option>').join('')+'</select></label>'\nconst toggle=(l,k,y)=>'<label><input type=\"checkbox\" name=\"'+k+'\" '+(y?'checked':'')+'> '+l+'</label>'\nconst submit=t=>'<button class=\"primary\" type=\"submit\">'+t+'</button>'\nconst form=(a,body,t)=>'<form data-action=\"'+a+'\">'+body+submit(t)+'</form>'\nlet d,page=0,site=0,cart={},wizard={},step=0,busy=false,ref=crypto.randomUUID(),timer\nfunction warn(s){$('.error').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('.error').textContent='',6000)}\nasync function api(action,b={}){\n const r=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...b,action})})\n if(r.status===401){dialog.close();page=0;d=null;cart={};site=0;landing();return null}\n let x=await r.json()\n if(!r.ok)throw Error(x.error||'Opération impossible')\n return x\n}\nfunction chart(vals,labels){\n let high=Math.max(1,...vals),p=vals.map((v,i)=>[6+i*65,145-132*v/high])\n return '<svg class=\"chart\" viewBox=\"0 0 402 160\" preserveAspectRatio=\"none\"><defs><linearGradient id=\"fill\" x2=\"0\" y2=\"1\"><stop stop-color=\"var(--tone)\" stop-opacity=\".3\"/><stop offset=\"1\" stop-color=\"var(--tone)\" stop-opacity=\".01\"/></linearGradient></defs>'+[15,58,101,145].map(y=>'<path d=\"M0 '+y+'h402\" stroke=\"#e7edf6\"/>').join('')+'<polygon points=\"6,150 '+p.join(' ')+' 396,150\" fill=\"url(#fill)\"/><polyline points=\"'+p.join(' ')+'\" stroke=\"var(--tone)\" stroke-width=\"3\" fill=\"none\"/>'+p.map(([x,y],i)=>'<circle cx=\"'+x+'\" cy=\"'+y+'\" r=\"4\" stroke=\"white\" fill=\"var(--tone)\"><title>'+esc(vals[i]/100)+'</title></circle>').join('')+'</svg><div class=\"row between\">'+labels.map(x=>'<small>'+x+'</small>').join('')+'</div>'\n}\nfunction landing(){\n wizard={};step=0\n root.innerHTML='<div class=\"front\"><div class=\"nav\">'+brand+'<a href=\"#secteurs\">Secteurs</a>'+btn('Connexion','login','outline')+'</div><div class=\"showcase\"><div><span class=\"eyebrow\">GESTION COMMERCIALE &nbsp; / &nbsp; RDC</span><h1>Vos ventes, vos stocks.<br><em>Une seule vue.</em></h1><p>Encaissez en CDF ou en USD, suivez les commandes et retrouvez chaque point de vente au même endroit.</p>'+btn('Créer mon espace &nbsp; ↗','join','primary')+'</div><div class=\"stage\"><div class=\"sample\"><div class=\"row between\"><b>'+svg(5)+' &nbsp; Atelier Limete</b><span class=\"pill\">Exemple</span></div><div class=\"summary\"><div><small>Ventes du jour</small><div class=\"value\">1 245 $</div></div><div><small>Tickets</small><div class=\"value\">38</div></div><div><small>Marge</small><div class=\"value\">465 $</div></div></div><div class=\"row between\"><b>Ventes</b><small>7 derniers jours</small></div>'+chart([21000,61000,41000,83000,69000,101000,124500],['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'])+'<div class=\"task\">'+svg(9)+'<b>12 travaux en cours</b><span>3 à livrer</span></div></div></div></div><section id=\"secteurs\"><div class=\"eyebrow\">09 MODÈLES</div><h2>Quel est votre métier ?</h2><div class=\"choices\">'+Object.keys(models).map((x,i)=>btn(svg([5,1,2,3,9,4,1,7,5][i])+'<b>'+x+'</b><span>↗</span>','sector:'+i)).join('')+'</div></section><div class=\"credit\">Business Manager ERP &nbsp; · &nbsp; Ir. Virgile NVEDA</div></div>'\n}\nconst tones={Indigo:'#2563eb',Océan:'#03678c',Émeraude:'#007359',Prune:'#833779',Terre:'#a44118'}\nlet logoDraft='',reading=false,sealDraft={},sealPending=0\nfunction staffCard(m){const code='AG-'+String(d.shopId||m.shop_id).padStart(4,'0')+'-'+String(m.id).padStart(5,'0');return '<div class=\"employee-card\"><div class=\"employee-head\">'+(d.logo?'<img class=\"logo\" src=\"'+esc(d.logo)+'\" alt=\"\">':'')+'<b>'+esc(d.name)+'</b><small>CARTE PROFESSIONNELLE</small></div><div class=\"employee-body\">'+(m.photo?'<img class=\"employee-photo\" src=\"'+esc(m.photo)+'\" alt=\"Photo du travailleur\">':'')+'<small>NOM COMPLET</small><h3>'+esc(m.full_name||m.login)+'</h3><p>'+esc(m.role_name||'Collaborateur')+'</p><b>'+code+'</b></div><div class=\"employee-foot\">PERSONNEL · IDENTIFICATION</div></div><div class=\"employee-card employee-back\"><h3>'+esc(d.name)+'</h3><p>Carte personnelle et non cessible.</p><p>En cas de perte, contacter l’entreprise.</p><b>'+code+'</b></div>'+btn('Imprimer / PDF','print','primary')}\nfunction contractList(items){return items.map(p=>'<div class=\"line\"><b>'+esc(p.kind)+'</b><p>'+esc(p.start_day)+' → '+esc(p.end_day||'Indéterminée')+'</p><p>Rémunération mensuelle : '+(p.salary/100).toLocaleString('fr-FR')+' '+esc(p.currency)+'</p><small>'+(p.end_day&&p.end_day<new Date().toISOString().slice(0,10)?'Échu':p.end_day&&Date.parse(p.end_day)-Date.now()<30*86400000?'Échéance proche':'Échéance non atteinte')+'</small></div>').join('')||'<p>Aucun contrat enregistré.</p>'}\nfunction leaveList(items,owner=false){return items.map(p=>'<div class=\"line\"><b>'+esc(p.start_day)+' → '+esc(p.end_day)+'</b><p>'+esc(p.reason)+' · '+esc(p.status)+'</p>'+(owner&&p.status==='En attente'?btn('Accepter','leaveapprove:'+p.id)+btn('Refuser','leavereject:'+p.id):'')+'</div>').join('')||'<p>Aucune demande.</p>'}\nfunction payslip(p,m){return '<h2>Reçu de paiement salarial</h2><p>'+esc(d.name)+'</p><p>Travailleur : '+esc(m.full_name||m.login)+'<br>Fonction : '+esc(m.role_name)+'<br>Mois : '+esc(p.month)+'</p>'+(p.base_amount!=null?'<p>Salaire de base : '+(p.base_amount/100).toLocaleString('fr-FR')+'<br>Primes : '+(p.bonus/100).toLocaleString('fr-FR')+'<br>Avances : '+(p.advance/100).toLocaleString('fr-FR')+'<br>Retenues : '+(p.deduction/100).toLocaleString('fr-FR')+'</p>':'')+'<h2>'+(p.amount/100).toLocaleString('fr-FR')+' '+esc(p.currency)+'</h2><p>Référence : '+esc(p.note)+'</p>'+btn('Imprimer / PDF','print','primary')}\nfunction payList(items){return items.map(p=>'<div class=\"line\"><b>'+esc(p.month)+' · '+(p.amount/100).toLocaleString('fr-FR')+' '+esc(p.currency)+'</b><br><small>'+esc(p.note)+'</small></div>').join('')||'<p class=\"muted\">Aucun paiement enregistré.</p>'}\nfunction teamPanel(){\n return '<div class=\"card\"><h3>Équipe · espace nº '+d.shopId+'</h3><p class=\"muted\">Les collaborateurs voient et modifient uniquement le suivi métier de tous vos sites. Pour se connecter, ils utilisent votre adresse d’entreprise, leur identifiant et leur propre mot de passe.</p>'+\n (d.team||[]).map(m=>'<div class=\"row between line\">'+'<div><b>'+esc(m.full_name||m.login)+'</b><br><small>'+esc(m.role_name||m.login)+' · '+(m.enabled?(m.online?'En ligne':'Hors ligne'):'Suspendu')+'</small></div>'+btn('Contrats','contractstaff:'+m.id)+btn('Congés','leavestaff:'+m.id)+btn('Pointage','attendance:'+m.id)+btn('Photo','staffphoto:'+m.id)+btn(m.enabled?'Suspendre':'Réactiver','staffstatus:'+m.id)+btn('Carte','staffcard:'+m.id)+btn('Paiements','paystaff:'+m.id)+btn('Modifier','editstaff:'+m.id)+btn('Retirer','revoke:'+m.id)+'</div>').join('')+\n btn('+ Ajouter un collaborateur','invite')+(d.admin?btn('Administration générale','overview','primary'):'')+'</div>'\n}\nfunction studio(){\n logoDraft=d.logo||'';sealDraft={signature:d.identity?.signature||'',stamp:d.identity?.stamp||''}\n return form('settings','<div class=\"studio\"><div><h3>Identité de l’entreprise</h3>'+input('Nom de l’entreprise','name',d.name)+input(\"Adresse\",'identity_address',(d.identity||{}).address||'','text','maxlength=160')+input(\"Téléphone\",'identity_phone',(d.identity||{}).phone||'','text','maxlength=160')+input(\"E-mail officiel\",'identity_official_email',(d.identity||{}).official_email||'','text','maxlength=160')+input(\"RCCM\",'identity_rccm',(d.identity||{}).rccm||'','text','maxlength=160')+input(\"ID.NAT\",'identity_national_id',(d.identity||{}).national_id||'','text','maxlength=160')+input(\"Numéro fiscal\",'identity_tax_id',(d.identity||{}).tax_id||'','text','maxlength=160')+input(\"Nom du gérant\",'identity_manager',(d.identity||{}).manager||'','text','maxlength=160')+input(\"Fonction du responsable\",'identity_manager_role',(d.identity||{}).manager_role||'','text','maxlength=160')+input(\"Mention complémentaire\",'identity_extra',(d.identity||{}).extra||'','text','maxlength=160')+\n '<div class=\"card\"><img alt=\"Logo\" id=\"sampleLogo\" '+(logoDraft?'src=\"'+esc(logoDraft)+'\"':'hidden')+'><label>Logo · PNG ou JPEG, 4 Mo maximum<input id=\"logo\" type=\"file\" accept=\"image/png,image/jpeg\"></label>'+btn('Retirer le logo','clearlogo','ghost')+'</div>'+\n sealInputs()+select('Couleur principale','tone',[d.tone||'Indigo',...Object.keys(tones).filter(x=>x!==(d.tone||'Indigo'))])+'<p class=\"muted\">'+esc(d.email)+' · '+esc(d.activity)+' · '+d.currency+'</p></div><div><h3>Modules de votre espace</h3>'+modules(d)+\n '<h3>Formulaire de suivi</h3><p class=\"muted\">Ajoutez un champ facultatif, par exemple « Format du papier ». Les anciennes fiches conservent leur libellé.</p>'+input('Libellé du champ','custom',d.custom||'','text','maxlength=40')+'</div></div>','Enregistrer les modifications')+teamPanel()+btn('Déconnexion','go:8','ghost')\n}\nasync function logoFile(file){\n if(!file||reading)return\n reading=true\n try{\n if(file.size>4194304||!['image/png','image/jpeg'].includes(file.type))throw Error()\n const pic=await createImageBitmap(file)\n const canvas=document.createElement('canvas'),size=Math.min(1,180/Math.max(pic.width,pic.height))\n canvas.width=Math.max(1,Math.round(pic.width*size));canvas.height=Math.max(1,Math.round(pic.height*size))\n const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(pic,0,0,canvas.width,canvas.height);pic.close()\n const data=canvas.toDataURL('image/jpeg',.82)\n if(data.length>48000)throw Error()\n if($('#sampleLogo')){logoDraft=data;$('#sampleLogo').src=data;$('#sampleLogo').hidden=false}\n }catch{warn('Choisissez une image JPEG ou PNG de moins de 4 Mo.')}\n finally{reading=false}\n}\nconst credentials=()=>input('Adresse e-mail','email',wizard.email,'email','required maxlength=80 autocomplete=username')+input('Mot de passe · 10 caractères minimum','password',wizard.password,'password','required minlength=10 maxlength=120')+btn('Afficher le mot de passe','show','ghost')\nfunction auth(login=false){\n const titles=['Votre compte','Activité','Magasin','Produits','Modules','Confirmation']\n let body=login||!step?credentials()+(login?'<details><summary>Accès collaborateur</summary>'+input('Identifiant du collaborateur','staff','','text','maxlength=32')+'</details>':''):step===1?input('Nom de l’entreprise','name',wizard.name)+select('Secteur','activity',Object.keys(models)):step===2?input('Premier point de vente','site',wizard.site||model(wizard)[1])+select('Devise de gestion (fixe)','currency',['CDF','USD']):step===3?input('Que vendez-vous ? Première catégorie','cat',wizard.cat||model(wizard)[0])+'<p class=\"muted\">Vous pourrez ajouter les articles et d’autres catégories dans Produits.</p>':step===4?modules(wizard):'<h3>'+esc(wizard.name)+'</h3><p>'+[wizard.email,wizard.activity,wizard.site,wizard.currency,wizard.cat].map(esc).join('<br>')+'</p>'\n root.innerHTML='<div class=\"nav\">'+brand+btn('Accueil','home')+'</div><div class=\"center\">'+form(login?'login':'join','<h2>'+(login?'Connexion':titles[step])+'</h2>'+(login?'':'<small>Création de votre espace · '+(step+1)+' / 6</small><div class=\"steps\">'+titles.map((_,i)=>'<span class=\"'+(i<=step?'done':'')+'\"></span>').join('')+'</div>')+body,login?'Se connecter':step===5?'Créer mon espace':'Continuer →')+btn(login?'Créer mon espace':step?'← Retour':'Déjà inscrit ? Connexion',login?'join':step?'back':'login','ghost')+'</div>'\n for(let e of document.querySelectorAll('select'))if(wizard[e.name])e.value=wizard[e.name]\n}\nfunction modules(x){return flow(x)+toggle('Suivi par site','tracking',x.tracking!==false)+'<p>Ventes, produits, stocks et magasins inclus</p>'+toggle('Alertes de stock','alerts',x.alerts!==false)+toggle('Rapports de ventes','reports',x.reports!==false)}\nconst names=['Tableau de bord','Caisse','Produits','Stocks','Journal','Magasins','Rapports','App Studio','Déconnexion','Suivi métier']\nconst money=n=>(n/100).toLocaleString('fr-FR',{maximumFractionDigits:2})+' '+d.currency\nconst stock=p=>p.stock[site]||0\nconst date=t=>new Date(t).toLocaleDateString('fr-FR',{timeZone:'Africa/Kinshasa'})\nconst types={sale:'Vente',in:'Entrée',count:'Inventaire',transfer:'Transfert',product:'Création',expense:'Dépense',cashin:'Autre encaissement',cashopening:'Solde initial',cashreconcile:'Rapprochement'}\nfunction nav(i,m=false){return (i===9&&!d.tracking)||i===6&&!d.reports?'':btn(svg(i)+(m?({0:'Accueil',7:'Studio'}[i]||names[i]):names[i]),'go:'+i,i===page?'blue':'')}\nfunction journal(rows){\n return rows.map(e=>'<div class=\"line row between\"><div><b>'+types[e.a]+' Nº '+e.seq+'</b><br><small>'+date(e.date)+' · '+esc(e.note||e.lines[0].name)+'</small></div>'+btn(e.a==='sale'?money(e.total)+' ›':'Détail ›','receipt:'+e.seq)+'</div>').join('')||'<p class=\"muted\">Aucune opération enregistrée.</p>'\n}\nfunction exactMoney(cents){\n const n=BigInt(cents||0),sign=n<0n?'-':'',absolute=n<0n?-n:n,whole=(absolute/100n).toLocaleString('fr-FR'),fraction=String(absolute%100n).padStart(2,'0')\n return sign+whole+','+fraction+' '+d.currency\n}\nfunction formatDocMoney(c,cur){const n=BigInt(c||0),v=n<0n?-n:n;return (n<0n?'-':'')+(v/100n).toLocaleString('fr-FR')+','+String(v%100n).padStart(2,'0')+' '+cur}\nfunction financeReport(){\n const rows=(d.finance||[]).filter(x=>x.site===site),flows=(d.cashflow||[]).filter(x=>x.site===site),accounts=(d.cashaccounts||[]).filter(x=>x.site===site)\n const expenses=(d.expenseanalysis||[]).filter(x=>x.site===site),payroll=d.payrollanalysis||[]\n const methods=['Espèces','Mobile Money','Carte','Virement']\n const total=key=>rows.reduce((sum,x)=>sum+BigInt(x[key]||0),0n)\n const incoming=flows.reduce((sum,x)=>sum+BigInt(x.inflow_cents||0),0n),outgoing=flows.reduce((sum,x)=>sum+BigInt(x.outflow_cents||0),0n)\n const expenseTotal=expenses.reduce((sum,x)=>sum+BigInt(x.amount_cents||0),0n)\n const format=(c,cur=d.currency)=>{const n=BigInt(c||0),sign=n<0n?'-':'',v=n<0n?-n:n;return sign+(v/100n).toLocaleString('fr-FR')+','+String(v%100n).padStart(2,'0')+' '+cur}\n const accountRows=accounts.map((x,i)=>'<div class=\"line\"><b>'+esc(x.payment_method)+'</b><br><small>Solde initial : '+exactMoney(x.opening_cents)+' · Mouvements depuis l’ouverture : '+exactMoney(x.movements_cents)+' · Solde théorique : <b>'+exactMoney(x.balance_cents)+'</b></small><br><small>'+(x.actual_cents===null?'Aucun comptage physique enregistré.':'Dernier comptage ('+esc(x.reconciled_at)+') : '+exactMoney(x.actual_cents)+' · Écart constaté au dernier rapprochement : '+exactMoney(x.difference_cents))+'</small><div class=\"row\">'+btn('Effectuer le rapprochement','reconcile:'+i,'primary')+'</div></div>').join('')\n const missing=methods.filter(m=>!accounts.some(x=>x.payment_method===m))\n const sites=(d.sites||[]).map((name,i)=>{const v=(d.finance||[]).filter(x=>x.site===i);return '<div class=\"line\"><b>'+esc(name)+'</b><br><small>CA : '+format(v.reduce((n,x)=>n+BigInt(x.revenue_cents||0),0n))+' · Marge brute : '+format(v.reduce((n,x)=>n+BigInt(x.gross_margin_cents||0),0n))+' · '+v.reduce((n,x)=>n+x.tickets,0)+' ticket(s)</small></div>'}).join('')\n return '<div class=\"card\"><h3>Synthèse financière · '+esc(d.sites[site])+'</h3><div class=\"stats\">'+[['Chiffre d’affaires',exactMoney(total('revenue_cents'))],['Coût des marchandises vendues',exactMoney(total('cost_cents'))],['Marge commerciale brute',exactMoney(total('gross_margin_cents'))],['Tickets',rows.reduce((n,x)=>n+x.tickets,0).toLocaleString('fr-FR')]].map(([label,value])=>'<div class=\"card\"><small>'+label+'</small><div class=\"value\">'+value+'</div></div>').join('')+'</div><p class=\"muted\">La marge commerciale brute ne représente pas le bénéfice net.</p></div>'+\n '<div class=\"card\"><h3>Comparaison des points de vente</h3>'+sites+'</div>'+\n '<div class=\"card\"><h3>Charges d’exploitation par catégorie · '+esc(d.sites[site])+'</h3><div class=\"value\">'+format(expenseTotal)+'</div>'+expenses.map(x=>'<div class=\"line\"><b>'+esc(x.category)+'</b> · '+esc(x.month)+'<br><small>'+esc(x.payment_method)+' · '+x.entries+' opération(s) · '+format(x.amount_cents)+'</small></div>').join('')+(expenses.length?'':'<p class=\"muted\">Aucune dépense enregistrée.</p>')+'</div>'+\n '<div class=\"card\"><h3>Charges salariales calculées · module RH</h3><p class=\"muted\">Ces montants représentent les rémunérations nettes enregistrées dans le module RH. Ils ne prouvent pas qu’un paiement a été effectué et ne sont donc pas inclus dans les sorties de caisse.</p>'+payroll.map(x=>'<div class=\"line\"><b>'+esc(x.month)+' · '+esc(x.currency)+'</b><br><small>'+x.payments+' paiement(s) RH enregistré(s) · '+format(x.amount_cents,x.currency)+'</small></div>').join('')+(payroll.length?'':'<p class=\"muted\">Aucun paiement salarial RH enregistré.</p>')+'</div>'+\n '<div class=\"card\"><h3>Journal de caisse · mouvements enregistrés</h3><div class=\"stats\">'+[['Entrées enregistrées',exactMoney(incoming)],['Sorties enregistrées',exactMoney(outgoing)],['Flux net cumulé',exactMoney(incoming-outgoing)]].map(([label,value])=>'<div class=\"card\"><small>'+label+'</small><div class=\"value\">'+value+'</div></div>').join('')+'</div><p class=\"muted\">Flux net global, tous modes de paiement confondus. Ce montant n’est pas un solde réel.</p></div>'+\n '<div class=\"card\"><h3>Soldes par mode de paiement · '+esc(d.sites[site])+'</h3><p class=\"muted\">Initialisez chaque mode à partir d’un comptage réel. Les mouvements antérieurs à cette initialisation ne sont pas repris dans le solde théorique.</p>'+accountRows+(accounts.length?'':'<p>Aucun solde initial n’a été défini pour ce site.</p>')+(missing.length?'<p><b>Modes non initialisés :</b> '+missing.map(esc).join(', ')+'</p>':'')+(missing.length?btn('Initialiser un solde','newcashopening','primary'):'')+'</div>'+\n '<div class=\"card\"><h3>Mouvements par mois et mode de paiement</h3>'+flows.map(x=>'<div class=\"line\"><b>'+esc(x.month)+' · '+esc(x.payment_method)+'</b><br><small>Entrées : '+exactMoney(x.inflow_cents)+' · Sorties : '+exactMoney(x.outflow_cents)+' · '+x.entries+' mouvement(s)</small></div>').join('')+(flows.length?'':'<p class=\"muted\">Aucun mouvement enregistré.</p>')+'</div>'+\n '<div class=\"card\"><h3>Ventes et marge par mois</h3>'+rows.map(x=>'<div class=\"line\"><b>'+esc(x.month)+' · '+esc(x.payment_method)+'</b><br><small>'+x.tickets+' ticket(s) · CA : '+exactMoney(x.revenue_cents)+' · Coût des articles : '+exactMoney(x.cost_cents)+' · Marge brute : '+exactMoney(x.gross_margin_cents)+'</small></div>').join('')+(rows.length?'':'<p class=\"muted\">Aucune vente enregistrée.</p>')+'</div>'+\n '<div class=\"card\"><h3>Budgets et contrôle des dépenses · '+esc(d.sites[site])+'</h3><p class=\"muted\">Définissez un plafond mensuel par catégorie. Les dépenses réelles sont rapprochées du budget du même mois et de la même catégorie. Les budgets sont des prévisions, pas des décaissements.</p><div class=\"row\">'+btn('Définir / actualiser un budget','newbudget','primary')+'</div>'+((d.budgets||[]).filter(x=>x.site===site).map(x=>{const actual=expenses.filter(e=>e.month===x.month&&e.category===x.category).reduce((n,e)=>n+BigInt(e.amount_cents||0),0n),planned=BigInt(x.amount_cents),variance=planned-actual;return '<div class=\"line\"><b>'+esc(x.month)+' · '+esc(x.category)+'</b><br><small>Prévu : '+format(planned,x.currency)+' · Réel : '+format(actual,x.currency)+' · '+(variance>=0n?'Marge budgétaire : ':'Dépassement : ')+ '<b>'+format(variance>=0n?variance:-variance,x.currency)+'</b></small><div class=\"bar\"><span style=\"width:'+Math.min(100,Number(actual*100n/(planned||1n)))+'%\"></span></div><small>'+ (planned>0n?Number(actual*100n/planned).toFixed(1):'0.0')+' % consommé</small></div>'}).join('')||'<p class=\"muted\">Aucun budget défini pour ce point de vente.</p>')+'</div>'+\n '<div class=\"card\"><h3>Dépenses sans budget correspondant</h3>'+(()=>{const unplanned=expenses.filter(e=>!(d.budgets||[]).some(x=>x.site===site&&x.month===e.month&&x.category===e.category));return unplanned.map(x=>'<div class=\"line\"><b>'+esc(x.month)+' · '+esc(x.category)+'</b><br><small>'+format(x.amount_cents)+' · '+x.entries+' opération(s) sans budget défini</small></div>').join('')||'<p class=\"muted\">Toutes les dépenses de la période affichée ont un budget correspondant.</p>'})()+'</div>'+\n '<div class=\"card\"><h3>Comptes clients · créances</h3><div class=\"row\">'+btn('Nouveau client','newcustomer','primary')+btn('Nouvelle facture client','newreceivable')+'</div><div class=\"stats\"><div class=\"card\"><small>Montant facturé</small><div class=\"value\">'+format((d.documents||[]).filter(x=>x.kind==='receivable').reduce((n,x)=>n+BigInt(x.amount_cents),0n))+'</div></div><div class=\"card\"><small>Solde à recevoir</small><div class=\"value\">'+format((d.documents||[]).filter(x=>x.kind==='receivable').reduce((n,x)=>n+BigInt(x.balance_cents),0n))+'</div></div></div>'+ (d.documents||[]).filter(x=>x.kind==='receivable').map(x=>'<div class=\"line\"><b>'+esc(x.number)+' · '+esc(x.partner_name)+'</b><br><small>Émise le '+esc(x.issue_date)+' · Échéance : '+esc(x.due_date||'Non précisée')+' · '+esc(x.status)+'</small><br><small>Facturé : '+format(x.amount_cents,x.currency)+' · Réglé : '+format(x.paid_cents,x.currency)+' · Reste : <b>'+format(x.balance_cents,x.currency)+'</b></small>'+(BigInt(x.balance_cents)>0n?'<div class=\"row\">'+btn('Enregistrer un règlement','settledoc:'+x.id)+'</div>':'')+'</div>').join('')+((d.documents||[]).some(x=>x.kind==='receivable')?'':'<p class=\"muted\">Aucune facture client enregistrée.</p>')+'</div>'+\n '<div class=\"card\"><h3>Comptes fournisseurs · dettes</h3><div class=\"row\">'+btn('Nouveau fournisseur','newsupplier','primary')+btn('Nouvelle facture fournisseur','newpayable')+'</div><div class=\"stats\"><div class=\"card\"><small>Montant facturé</small><div class=\"value\">'+format((d.documents||[]).filter(x=>x.kind==='payable').reduce((n,x)=>n+BigInt(x.amount_cents),0n))+'</div></div><div class=\"card\"><small>Solde à payer</small><div class=\"value\">'+format((d.documents||[]).filter(x=>x.kind==='payable').reduce((n,x)=>n+BigInt(x.balance_cents),0n))+'</div></div></div>'+ (d.documents||[]).filter(x=>x.kind==='payable').map(x=>'<div class=\"line\"><b>'+esc(x.number)+' · '+esc(x.partner_name)+'</b><br><small>Émise le '+esc(x.issue_date)+' · Échéance : '+esc(x.due_date||'Non précisée')+' · '+esc(x.status)+'</small><br><small>Facturé : '+format(x.amount_cents,x.currency)+' · Réglé : '+format(x.paid_cents,x.currency)+' · Reste : <b>'+format(x.balance_cents,x.currency)+'</b></small>'+(BigInt(x.balance_cents)>0n?'<div class=\"row\">'+btn('Enregistrer un paiement','settledoc:'+x.id)+'</div>':'')+'</div>').join('')+((d.documents||[]).some(x=>x.kind==='payable')?'':'<p class=\"muted\">Aucune facture fournisseur enregistrée.</p>')+'</div>'+\n '<div class=\"card\"><h3>Derniers règlements</h3>'+ (d.documentpayments||[]).slice(0,20).map(x=>'<div class=\"line\"><b>'+esc(x.number)+' · '+esc(x.partner_name)+'</b><br><small>'+esc(x.paid_at)+' · '+esc(x.method)+' · '+format(x.amount_cents)+'</small></div>').join('')+((d.documentpayments||[]).length?'':'<p class=\"muted\">Aucun règlement enregistré.</p>')+'</div>'+\n\n '<div class=\"card\"><h3>Limites comptables</h3><p class=\"muted\">Les dettes clients/fournisseurs, les amortissements, les impôts dus et les rapprochements bancaires détaillés restent à intégrer. Les dépenses et salaires sont présentés séparément pour éviter tout double comptage. Le bénéfice net ne peut donc pas encore être certifié.</p></div>'\n}\nfunction dashboard(rows){\n const sales=rows.filter(x=>x.a==='sale'),days=Array.from({length:7},(_,i)=>date(Date.now()-(6-i)*86400000)),daily=d.totals.filter(x=>x.site===site),today=daily.filter(x=>x.day===days[6])\n const sum=(arr,k='total')=>arr.reduce((s,x)=>s+x[k],0)\n const low=d.products.filter(p=>stock(p)<=p.low)\n return (d.tracking?'<div class=\"card row between\"><strong>'+esc(d.activity)+' · '+d.jobs.filter(o=>o.site===site&&o.phase<2).length+' en cours</strong>'+btn('Suivi métier →','go:9','primary')+'</div>':'')+'<div class=\"mobile grid\">'+[1,2,3,4,5,7].map(i=>nav(i)).join('')+'</div>'+(!d.products.length?'<div class=\"card row between\"><b>Commencez par votre premier article</b>'+btn('+ Ajouter un produit','add','primary')+'</div>':'')+'<div class=\"stats\">'+[['Ventes du jour',money(sum(today)),1],['Tickets du jour',sum(today,'tickets'),4],['Stock au coût',money(d.products.reduce((s,p)=>s+stock(p)*p.cost,0)),3],['Marge du jour',money(sum(today,'margin')),6]].map(([l,v,i])=>'<div class=\"card\"><div class=\"row\"><span class=\"icon\">'+svg(i)+'</span><small>'+l+'</small></div><div class=\"value\">'+v+'</div></div>').join('')+'</div><div class=\"split\"><div class=\"card\"><h3>Ventes sur 7 jours · '+d.currency+'</h3>'+chart(days.map(day=>sum(daily.filter(x=>x.day===day))),days.map(x=>x.slice(0,5)))+'</div><div class=\"card\"><h3>Ventes récentes</h3>'+journal(sales.slice(0,3))+'</div></div>'+(d.alerts?'<div class=\"card\"><h3>Alertes de stock · '+low.length+'</h3>'+low.slice(0,8).map(p=>'<div class=\"row line between\">'+esc(p.name)+'<b style=\"color:#b45309\">'+stock(p)+' en stock</b></div>').join('')+(low.length?'':'Aucune alerte')+'</div>':'')\n}\n\nfunction catalog(){\n return '<input type=\"search\" placeholder=\"Rechercher un produit ou une catégorie…\" aria-label=\"Recherche\"><div class=\"grid\">'+d.products.map((p,i)=>'<button class=\"tile\" data-act=\"'+(page===1?'plus':page===3?'move':'detail')+':'+i+'\"><span class=\"icon\">'+svg(2)+'</span><small>'+esc(p.cat)+'</small>'+esc(p.name)+'<b>'+money(p.price)+'</b><small>Stock · '+stock(p)+'</small></button>').join('')+'</div>'+(d.products.length?'':btn('Créer un produit','add'))\n}\nfunction basket(){\n let total=0\n const items=Object.entries(cart).map(([i,n])=>{\n const p=d.products[i];total+=p.price*n\n return '<div class=\"line\"><b>'+esc(p.name)+'</b><div class=\"row between\">'+btn('−','minus:'+i)+n+btn('+','plus:'+i)+money(n*p.price)+'</div></div>'\n }).join('')\n return form('sale','<h3>Panier</h3>'+(items||'<p>Sélectionnez un article.</p>')+'<h2>'+money(total)+'</h2>'+select('Paiement enregistré','note',['Espèces','Mobile Money','Carte','Virement']),'Encaisser')\n}\nfunction render(){\n root.style.setProperty('--tone',tones[d.tone]||tones.Indigo)\n root.style.setProperty('--soft',(tones[d.tone]||tones.Indigo)+'10')\n if(d.staff){\n  page=9\n  root.innerHTML='<header class=\"row between\"><strong>'+esc(d.name)+'</strong>'+btn('Déconnexion','go:8')+'</header><article><div class=\"card\"><h3>'+esc(d.profile.full_name||d.profile.login)+'</h3><p>'+esc(d.profile.role_name)+'</p>'+btn('Modifier mon profil','myprofile')+btn('Ma carte professionnelle','staffcard')+'</div><div class=\"card\"><h3>Mes paiements mensuels</h3>'+payList(d.payments||[])+(d.payments||[]).map((p,i)=>btn('Reçu '+esc(p.month),'mypayslip:'+i)).join('')+'</div><div class=\"card\"><h3>Mes congés et absences</h3>'+btn('Nouvelle demande','leaveapply','primary')+leaveList(d.leaves||[])+'</div><div class=\"card\"><h3>Mes contrats</h3>'+contractList(d.contracts||[])+'</div><h2>Suivi métier</h2><select id=\"site\" aria-label=\"Site\">'+d.sites.map((n,i)=>'<option value=\"'+i+'\" '+(site===i?'selected':'')+'>'+esc(n)+'</option>').join('')+'</select>'+(d.tracking?tracking():'Le suivi est désactivé.')+'</article>'\n  return\n }\n const rows=d.history.filter(x=>x.site===site||x.to===site)\n if(page===9&&!d.tracking)page=0\n const body=page===9?tracking():page===0?dashboard(rows):page===1?'<div class=\"split\"><div>'+catalog()+'</div><div id=\"basket\">'+basket()+'</div></div>':page===2?btn('+ Ajouter un produit','add','primary')+catalog():page===3?'<p>Choisissez un produit pour enregistrer une entrée, un comptage ou un transfert.</p>'+catalog():page===4?'<div class=\"card\">'+journal(rows)+'</div>':page===5?'<div class=\"grid\">'+d.sites.map((n,i)=>btn(svg(5)+' '+esc(n),'site:'+i,site===i?'active':'')).join('')+'</div>'+form('site',input('Nom du nouveau magasin ou dépôt','name'),'Ajouter le site'):page===6?financeReport()+btn('Imprimer le rapport','print','primary'):studio()\n root.innerHTML='<aside>'+brand+'<small>ACTIVITÉ</small>'+[0,1,9,4].map(i=>nav(i)).join('')+'<small>GESTION</small>'+[2,3,5,6].map(i=>nav(i)).join('')+'<small>ESPACE</small>'+nav(7)+nav(8)+'</aside><main><header class=\"row between\"><strong>'+(d.logo?'<img class=\"logo\" alt=\"\" src=\"'+esc(d.logo)+'\">':svg(5))+' '+esc(d.name)+'</strong><select id=\"site\" aria-label=\"Magasin\">'+d.sites.map((n,i)=>'<option value=\"'+i+'\" '+(i===site?'selected':'')+'>'+esc(n)+'</option>').join('')+'</select></header><article><div class=\"row between\"><h2>'+names[page]+'</h2>'+btn(page===0?'+ Nouvelle vente':'← Accueil',page===0?'go:1':'go:0','primary')+'</div>'+body+(d.history.length>=500?'<p>Le journal affiche les 500 dernières opérations. Les totaux couvrent toute la période.</p>':'')+'</article></main><footer>'+[0,1,3,d.reports?6:4,7].map(i=>nav(i,true)).join('')+'</footer>'\n}\nfunction modal(s){dialog.innerHTML=btn('Fermer ×','close','ghost')+s;dialog.showModal()}\nfunction sealInputs(){return ['signature','stamp'].map(k=>'<div class=\"card\"><label>'+ (k==='signature'?'Signature officielle':'Cachet officiel')+'<input type=\"file\" id=\"seal_'+k+'\" accept=\"image/png,image/jpeg\"></label><img class=\"official-mark\" id=\"preview_'+k+'\" '+(sealDraft[k]?'src=\"'+esc(sealDraft[k])+'\"':'hidden')+'><label><input type=\"checkbox\" name=\"remove_'+k+'\"> Retirer cette image</label></div>').join('')}\nasync function sealFile(k,file){if(!file)return;sealPending++;try{if(file.size>4194304||!['image/png','image/jpeg'].includes(file.type))throw Error();const pic=await createImageBitmap(file),c=document.createElement('canvas'),ratio=Math.min(1,360/Math.max(pic.width,pic.height));c.width=Math.max(1,Math.round(pic.width*ratio));c.height=Math.max(1,Math.round(pic.height*ratio));const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(pic,0,0,c.width,c.height);pic.close();const v=c.toDataURL('image/jpeg',.8);if(v.length>48000)throw Error();sealDraft[k]=v;const img=$('#preview_'+k);if(img){img.src=v;img.hidden=false}}catch{warn('Image invalide ou trop volumineuse')}finally{sealPending--}}\nfunction identityHeader(){const v=d.identity||{};return '<div class=\"receipt-identity\">'+['address','phone','official_email','rccm','national_id','tax_id','extra'].filter(k=>v[k]).map(k=>'<div>'+esc(({rccm:'RCCM : ',national_id:'ID.NAT : ',tax_id:'NIF : '})[k]||'')+esc(v[k])+'</div>').join('')+'</div>'}\nfunction identityFooter(){const v=d.identity||{};return v.manager?'<div class=\"receipt-identity\"><b>'+esc(v.manager)+'</b><div>'+esc(v.manager_role||'Gérant')+'</div>'+['signature','stamp'].filter(k=>v[k]).map(k=>'<img class=\"official-mark\" alt=\"'+k+'\" src=\"'+esc(v[k])+'\">').join('')+'</div>':''}\nfunction receiptCopies(content){return '<section class=\"receipt-copy\"><small>EXEMPLAIRE CLIENT</small>'+content+'</section><section class=\"receipt-copy\"><small>EXEMPLAIRE ENTREPRISE</small>'+content+'</section>'}\nfunction receipt(e){\n const content=((d.logo?'<img class=\"logo\" alt=\"\" src=\"'+esc(d.logo)+'\">':'')+'<h2>'+esc(d.name)+'</h2>'+identityHeader()+esc(d.sites[e.site])+(e.to!=null?' → '+esc(d.sites[e.to]):'')+'<h3>'+types[e.a]+' Nº '+e.seq+'</h3>'+new Date(e.date).toLocaleString('fr-FR',{timeZone:'Africa/Kinshasa'})+'<p>Caisse : '+esc(e.cash_register||'Non enregistrée')+'<br>Agent : '+esc(e.operator_name||'Non enregistré')+'</p><p>'+esc(e.note)+'</p>'+(e.a==='cashreconcile'?'<p>Solde théorique : '+exactMoney(e.expected)+'<br>Écart : '+exactMoney(e.difference)+'</p>':'')+e.lines.map(x=>'<div class=\"line\">'+esc(x.name)+' · '+(e.a==='count'?x.old+' → ':'')+x.qty+(e.a==='sale'?' × '+money(x.price):'')+'</div>').join('')+(['sale','expense','cashin','cashopening','cashreconcile'].includes(e.a)?'<h2>'+(e.a==='expense'?'Dépense':e.a==='cashin'?'Encaissement':e.a==='cashopening'?'Solde initial':e.a==='cashreconcile'?'Solde compté':'Total')+' '+money(e.total)+'</h2>':'')+identityFooter() ); modal(receiptCopies(content)+btn('Imprimer les deux exemplaires','print','primary'))\n}\nasync function refresh(){d=await api('read');if(d)render()}\nfunction go(n){page=n;cart={};ref=crypto.randomUUID();render();scrollTo(0,0)}\nconst number=(l,k,v=0,step=1)=>input(l,k,v,'number','required min=0 step='+step)\nasync function click(a,i){\n if(a==='newexpense')modal(form('expense','<h3>Enregistrer une dépense</h3>'+select('Catégorie','category',['Loyer','Transport','Électricité / Eau','Salaire','Fournitures','Entretien','Impôts et taxes','Autre'])+number('Montant · '+d.currency,'amount','',.01)+select('Mode de paiement','note',['Espèces','Mobile Money','Carte','Virement'])+input('Bénéficiaire / référence','description','','text','maxlength=240'),'Enregistrer la dépense'))\n if(a==='newcashopening'){const missing=['Espèces','Mobile Money','Carte','Virement'].filter(m=>!(d.cashaccounts||[]).some(x=>x.site===site&&x.payment_method===m));if(missing.length)modal(form('cashopening','<h3>Initialiser un solde</h3>'+select('Mode de paiement','note',missing)+number('Solde réel au démarrage · '+d.currency,'amount','',.01),'Enregistrer le solde initial'))}\n if(a==='reconcile'){\n  const account=d.cashaccounts?.filter(x=>x.site===site)[i]\n  if(account)modal(form('cashreconcile','<h3>Rapprochement · '+esc(account.payment_method)+'</h3><p>Solde théorique : <b>'+exactMoney(account.balance_cents)+'</b></p><input type=\"hidden\" name=\"note\" value=\"'+esc(account.payment_method)+'\">'+number('Solde physique compté · '+d.currency,'amount','',.01),'Enregistrer le comptage'))\n }\n if(a==='newcashin')modal(form('cashin','<h3>Autre encaissement</h3>'+select('Origine','category',['Apport du propriétaire','Remboursement','Recette diverse','Autre'])+number('Montant · '+d.currency,'amount','',.01)+select('Mode de réception','note',['Espèces','Mobile Money','Carte','Virement'])+input('Origine / référence','description','','text','maxlength=240'),'Enregistrer l’entrée'))\n if(a==='newbudget'){\n  modal(form('budget','<h3>Budget mensuel · '+esc(d.sites[site])+'</h3>'+input('Mois','month',new Date().toISOString().slice(0,7),'month')+input('Catégorie de dépense','category','','text','required maxlength=80')+number('Montant prévu · '+d.currency,'amount','',.01),'Enregistrer le budget'))\n }\n if(a==='newcustomer'||a==='newsupplier'){\n  const kind=a==='newcustomer'?'customer':'supplier'\n  modal(form('partner','<h3>'+(kind==='customer'?'Nouveau client':'Nouveau fournisseur')+'</h3><input type=\"hidden\" name=\"kind\" value=\"'+kind+'\">'+input('Nom / raison sociale','name')+input('Téléphone','phone','','tel','maxlength=40')+input('E-mail','email','','email','maxlength=120')+input('Adresse','address','','text','maxlength=160')+input('N° fiscal / RCCM','tax_ref','','text','maxlength=80'),'Enregistrer le tiers'))\n }\n if(a==='newreceivable'||a==='newpayable'){\n  const kind=a==='newreceivable'?'receivable':'payable',wanted=kind==='receivable'?'customer':'supplier'\n  const list=(d.partners||[]).filter(p=>p.kind===wanted)\n  if(!list.length)return warn('Enregistrez d’abord un '+(wanted==='customer'?'client.':'fournisseur.'))\n  const opts=list.map(p=>'<option value=\"'+p.id+'\">'+esc(p.name)+'</option>').join('')\n  modal(form('invoice','<h3>'+(kind==='receivable'?'Nouvelle facture client':'Nouvelle facture fournisseur')+'</h3><input type=\"hidden\" name=\"kind\" value=\"'+kind+'\"><input type=\"hidden\" name=\"currency\" value=\"'+d.currency+'\"><label>'+(wanted==='customer'?'Client':'Fournisseur')+'<select name=\"partner\">'+opts+'</select></label>'+input('Numéro de facture','number')+input('Date de facture','issue_date',new Date().toISOString().slice(0,10),'date')+input('Date d’échéance','due_date','','date')+number('Montant · '+d.currency,'amount','',.01)+input('Note / référence','note','','text','maxlength=240'),'Enregistrer la facture'))\n }\n if(a==='settledoc'){\n  const doc=(d.documents||[]).find(x=>x.id===i)\n  if(doc&&BigInt(doc.balance_cents)>0n)modal(form('invoicepay','<h3>Enregistrer un règlement</h3><p>'+esc(doc.number)+' · '+esc(doc.partner_name)+'</p><p>Solde restant : <b>'+formatDocMoney(doc.balance_cents,doc.currency)+'</b></p><input type=\"hidden\" name=\"document\" value=\"'+doc.id+'\">'+number('Montant reçu / payé · '+doc.currency,'amount','',.01)+select('Mode de paiement','method',['Espèces','Mobile Money','Carte','Virement'])+input('Référence / note','note','','text','maxlength=240'),'Valider le règlement'))\n }\n if(a==='newjob')modal(form('job','<h2>'+model(d)[2]+'</h2>'+input('Objet','subject','','text','required maxlength=80')+input(d.activity==='Pharmacie'?'Fournisseur':'Client ou référence','party','','text','required maxlength=80')+input('Échéance','due','','date')+(d.custom?input(esc(d.custom),'extra','','text','maxlength=80'):''),'Enregistrer'))\n if(a==='next'||a==='undo'){\n  const o=d.jobs.find(x=>x.id===i&&x.site===site)\n  if(o&&await api('phase',{site,id:i,phase:o.phase,target:o.phase+(a==='next'?1:-1)}))await refresh()\n  return\n }\n if(a==='editstaff'){const m=d.team.find(x=>x.id===i);if(m)modal(form('editstaff','<h3>Modifier le profil</h3><input type=\"hidden\" name=\"member\" value=\"'+i+'\">'+input('Nom complet','full_name',m.full_name||m.login)+input('Fonction','role_name',m.role_name||'Collaborateur')+toggle('Autoriser le suivi métier','can_track',m.can_track)+'<h3>Autorisations individuelles</h3>'+[['Créer une fiche de suivi','job'],['Modifier une étape de suivi','phase'],['Modifier son profil','myprofile'],['Demander un congé','leaveapply']].map(([l,k])=>toggle(l,'perm_'+k,m.permissions?.[k]===true)).join(''),'Enregistrer'))}\n if(a==='contractstaff'){const m=d.team.find(x=>x.id===i);if(m)modal('<h3>Contrats · '+esc(m.full_name||m.login)+'</h3>'+contractList(m.contracts||[])+form('contractstaff','<input type=\"hidden\" name=\"member\" value=\"'+i+'\">'+select('Type','kind',['CDI','CDD','Stage','Prestation'])+input('Début','start_day','','date','required')+input('Fin (si applicable)','end_day','','date')+number('Salaire mensuel','salary','',.01)+select('Devise','currency',['CDF','USD']),'Enregistrer'))}\n if(a==='leavestaff'){const m=d.team.find(x=>x.id===i);if(m)modal('<h3>Congés · '+esc(m.full_name||m.login)+'</h3>'+leaveList(m.leaves||[],true))}\n if(a==='leaveapply')modal(form('leaveapply','<h3>Demande de congé ou absence</h3>'+input('Début','start_day','','date','required')+input('Fin','end_day','','date','required')+input('Motif','reason'),'Envoyer'))\n if(a==='leaveapprove'||a==='leavereject'){await api('leavedecide',{leave:i,status:a==='leaveapprove'?'Accepté':'Refusé'});dialog.close();await refresh()}\n if(a==='attendance'){const m=d.team.find(x=>x.id===i);if(m)modal('<h3>Pointage · '+esc(m.full_name||m.login)+'</h3>'+btn('Enregistrer arrivée','arrive:'+i,'primary')+btn('Enregistrer départ','depart:'+i)+(m.attendance||[]).map(p=>'<div class=\"line\">'+esc(p.day)+' · '+esc(p.arrival)+' → '+esc(p.departure||'En cours')+'</div>').join(''))}\n if(a==='arrive'||a==='depart'){await api('attendance',{member:i,kind:a});dialog.close();await refresh()}\n if(a==='staffphoto'){const m=d.team.find(x=>x.id===i);if(m){logoDraft=m.photo||'';modal(form('staffphoto','<h3>Photo du travailleur</h3><input type=\"hidden\" name=\"member\" value=\"'+i+'\"><img id=\"sampleLogo\" class=\"logo\" '+(logoDraft?'src=\"'+esc(logoDraft)+'\"':'hidden')+'><label>Photo JPEG ou PNG<input id=\"logo\" type=\"file\" accept=\"image/jpeg,image/png\"></label>'+btn('Retirer la photo','clearlogo','ghost'),'Enregistrer'))}}\n if(a==='staffstatus'){const m=d.team.find(x=>x.id===i);if(m&&confirm(m.enabled?'Suspendre ce compte ?':'Réactiver ce compte ?')){await api('staffstatus',{member:i,enabled:!m.enabled});await refresh()}}\n if(a==='mypayslip'){const p=d.payments[i];if(p)modal(payslip(p,d.profile))}\n if(a==='staffcard'){const m=d.staff?d.profile:d.team.find(x=>x.id===i);if(m)modal(staffCard(m))}\n if(a==='paystaff'){const m=d.team.find(x=>x.id===i);if(m)modal('<h3>Paiements · '+esc(m.full_name||m.login)+'</h3>'+payList(m.payments||[])+form('paystaff','<input type=\"hidden\" name=\"member\" value=\"'+i+'\">'+input('Mois','month',new Date().toISOString().slice(0,7),'month')+number('Salaire de base','base_amount','',.01)+number('Primes','bonus',0,.01)+number('Avances','advance',0,.01)+number('Retenues','deduction',0,.01)+select('Devise','currency',['CDF','USD'])+input('Référence','note'),'Enregistrer le paiement'))}\n if(a==='myprofile')modal(form('myprofile','<h3>Mon profil</h3>'+input('Nom complet','full_name',d.profile.full_name||d.profile.login),'Enregistrer'))\n if(a==='invite')modal(form('invite','<h3>Accès au suivi</h3>'+input('Nom complet','full_name')+input('Fonction','role_name')+input('Identifiant · 3 à 32 caractères, sans espace','login','','text','required pattern=\"[a-zA-Z0-9_.\\\\-]{3,32}\" autocomplete=off')+input('Mot de passe personnel · 12 caractères minimum','password','','password','required minlength=12 maxlength=120 autocomplete=new-password'),'Créer l’accès'))\n if(a==='revoke'&&confirm('Retirer cet accès et fermer ses sessions ?')){await api('revoke',{member:i});await refresh()}\n if(a==='overview'){\n  const list=await api('overview')\n  if(list)modal('<h2>Administration générale</h2><p>'+list.length+' entreprises sur 50</p>'+list.map(x=>'<div class=\"line\"><b>'+esc(x.name)+'</b><br>'+esc(x.activity)+' · '+x.sites+' site(s)</div>').join(''))\n }\n if(a==='home')landing()\n if(a==='sector'){step=0;wizard={activity:Object.keys(models)[i]};auth()}\n if(a==='clearlogo'&&!reading){logoDraft='';$('#logo').value='';$('#sampleLogo').hidden=true;$('#sampleLogo').removeAttribute('src')}\n if(a==='login'){wizard={};auth(true)}\n if(a==='join'){step=0;wizard={};auth()}\n if(a==='back'){step--;auth()}\n if(a==='show'){let p=$('[name=password]');p.type=p.type==='password'?'text':'password';$('[data-act=show]').textContent=p.type==='text'?'Masquer':'Afficher le mot de passe'}\n if(a==='go'){if(i===8){await api('logout');location.reload()}else go(i)}\n if(a==='site'){site=i;go(0)}\n if(a==='close')dialog.close()\n if(a==='print')print()\n if(a==='receipt')receipt(d.history.find(x=>x.seq===i))\n if(a==='add')modal(form('product','<h2>Nouveau produit</h2>'+input('Produit','name')+input('Catégorie','cat',d.cat||'Divers')+number('Prix de vente · '+d.currency,'price','',.01)+number('Coût unitaire','cost',0,.01)+number('Stock initial · '+esc(d.sites[site]),'qty')+number('Seuil d’alerte','low',3),'Enregistrer'))\n if(a==='detail'||a==='move'){\n const p=d.products[i]\n modal('<h2>'+esc(p.name)+'</h2><p>'+esc(p.cat)+' · '+money(p.price)+'<br>Coût · '+money(p.cost)+'<br>Stock · '+stock(p)+' | Alerte · '+p.low+'</p>'+form('move','<input type=\"hidden\" name=\"i\" value=\"'+i+'\">'+select('Mouvement','kind',['Entrée','Inventaire',...(d.sites.length>1?['Transfert']:[])])+'<label id=\"dest\" hidden>Destination<select name=\"to\">'+d.sites.map((n,j)=>j===site?'':'<option value=\"'+j+'\">'+esc(n)+'</option>').join('')+'</select></label>'+number('Quantité (total compté pour l’inventaire)','qty','')+input('Motif ou référence','note'),'Valider'))\n }\n if(a==='plus'||a==='minus'){\n let n=(cart[i]||0)+(a==='plus'?1:-1)\n if(n>stock(d.products[i]))return warn('Stock insuffisant sur ce site.')\n if(n)cart[i]=n;else delete cart[i]\n const mode=$('[name=note]').value\n $('#basket').innerHTML=basket();$('[name=note]').value=mode\n }\n}\nasync function save(f){\n let b=Object.fromEntries(new FormData(f)),a=f.dataset.action\n if(a==='join'){\n  if(step===4){b.tracking=!!b.tracking;b.reports=!!b.reports;b.alerts=!!b.alerts}\n  if(step===1&&wizard.activity!==b.activity){\n   if(wizard.site===model(wizard)[1])delete wizard.site\n   if(wizard.cat===model(wizard)[0])delete wizard.cat\n  }\n  Object.assign(wizard,b)\n  if(step<5){step++;auth();return}\n  b=wizard;a='register'\n }\n if(a==='register'||a==='login'){\n  await api(a,b);wizard={};site=page=0;await refresh();return\n }\n if(a==='invoice'||a==='invoicepay')b.amount=Math.round(Number(b.amount)*100)\n if(a==='budget')b.amount=Math.round(Number(b.amount)*100)\n if(a==='invoice')b.partner=+b.partner\n if(a==='invoicepay')b.document=+b.document\n if(a==='contractstaff'){b.member=+b.member;b.salary=Math.round(+b.salary*100)}\n if(a==='staffphoto'){if(reading)return warn('Traitement en cours');b.member=+b.member;b.photo=logoDraft}\n if(a==='paystaff'){b.member=+b.member;for(const k of ['base_amount','bonus','advance','deduction'])b[k]=Math.round(+b[k]*100)}\n if(['expense','cashin','cashopening','cashreconcile'].includes(a))b.amount=Math.round(Number(b.amount)*100)\n if(a==='editstaff'){b.member=+b.member;b.can_track=!!b.can_track;for(const k of ['job','phase','myprofile','leaveapply'])b['perm_'+k]=!!b['perm_'+k]}\n if(a==='settings'){if(sealPending)return warn('Traitement des images en cours');for(const k of ['signature','stamp'])b['identity_'+k]=b['remove_'+k]?'':sealDraft[k];if(reading)return warn('Traitement du logo en cours');b.logo=logoDraft;b.alerts=!!b.alerts;b.tracking=!!b.tracking;b.reports=!!b.reports}\n if(a==='product'){for(let k of ['price','cost'])b[k]=Math.round(+b[k]*100);b.low=+b.low;b.qty=+b.qty}\n if(a==='sale'){\n  if(!Object.keys(cart).length)return warn('Panier vide')\n  b.lines=Object.keys(cart).map(i=>({i:+i,qty:cart[i],price:d.products[i].price}))\n }\n if(a==='move'){\n  a=({'Entrée':'in','Inventaire':'count','Transfert':'transfer'})[b.kind]\n  const p=d.products[b.i]\n  b.lines=[{i:+b.i,qty:+b.qty,price:p.price,old:stock(p)}];b.to=+b.to\n }\n const r=await api(a,{...b,ref,site})\n dialog.close()\n if(!r)return\n ref=crypto.randomUUID();cart={}\n await refresh()\n if(a==='settings'&&d)modal('<h3>Modifications enregistrées</h3><p>Votre espace est à jour.</p>')\n if(a==='sale'&&d)receipt(d.history.find(x=>x.seq===r.seq))\n}\nasync function run(fn){\n if(busy)return\n busy=true;warn('')\n try{await fn()}catch(e){const m=e.message==='Failed to fetch'?'Connexion interrompue. Vérifiez le journal avant de réessayer.':e.message;if(dialog.open){dialog.querySelector('.msg')?.remove();dialog.insertAdjacentHTML('afterbegin','<p class=\"msg\" style=\"color:#b91c1c\">'+esc(m)+'</p>');dialog.scrollTop=0}else warn(m)}finally{busy=false}\n}\ndocument.onclick=e=>{const el=e.target.closest('[data-act]');if(el){let [a,i]=el.dataset.act.split(':');run(()=>click(a,+i))}}\ndocument.onsubmit=e=>{e.preventDefault();run(()=>save(e.target))}\ndocument.onchange=e=>{if(['seal_signature','seal_stamp'].includes(e.target.id))sealFile(e.target.id.slice(5),e.target.files[0]);if(e.target.id==='logo')logoFile(e.target.files[0]);if(e.target.name==='tone')root.style.setProperty('--tone',tones[e.target.value]);if(e.target.id==='site')click('site',+e.target.value);if(e.target.name==='kind')$('#dest').hidden=e.target.value!=='Transfert'}\ndocument.oninput=e=>{if(e.target.type==='search')document.querySelectorAll('.tile').forEach(t=>t.style.display=t.textContent.toLowerCase().includes(e.target.value.toLowerCase())?'':'none')}\nsetInterval(()=>{if(d&&document.visibilityState==='visible'&&!busy)api('presence').catch(()=>{})},45000)\nrun(refresh)\n"
const sql=Bun.sql
await sql`create table if not exists shops(id serial primary key,email text unique not null,pass text not null,data text not null)`
await sql`create table if not exists sessions(token text primary key,shop int references shops(id),expiry timestamptz not null)`
await sql`create table if not exists ledger(shop int references shops(id),seq serial,ref text,entry text,primary key(shop,seq),unique(shop,ref))`
await sql`create table if not exists bm_jobs(shop int references shops(id),site int,id serial,ref text not null,subject text not null,party text not null,due text not null,phase int not null default 0,updated timestamptz default now(),primary key(shop,id),unique(shop,ref))`
await sql`alter table bm_jobs add column if not exists detail text`
await sql`create table if not exists bm_staff(id serial primary key,shop int references shops(id),login text not null,pass text not null,unique(shop,login))`
await sql`alter table sessions add column if not exists staff int references bm_staff(id) on delete cascade`
await sql`alter table sessions add column if not exists last_seen timestamptz default now()`
await sql`alter table bm_staff add column if not exists full_name text not null default ''`
await sql`alter table bm_staff add column if not exists role_name text not null default ''`
await sql`alter table bm_staff add column if not exists can_track boolean not null default true`
await sql`alter table bm_staff add column if not exists enabled boolean not null default true`
await sql`alter table bm_staff add column if not exists permissions jsonb not null default '{"job":true,"phase":true,"myprofile":true,"leaveapply":true}'::jsonb`
await sql`alter table bm_staff add column if not exists photo text not null default ''`
await sql`create table if not exists bm_contract(id serial primary key,shop int references shops(id),staff int references bm_staff(id) on delete restrict,kind text not null,start_day date not null,end_day date,salary bigint not null,currency text not null,created timestamptz default now(),check(end_day is null or end_day>=start_day))`
await sql`create table if not exists bm_leave(id serial primary key,shop int references shops(id),staff int references bm_staff(id) on delete restrict,start_day date not null,end_day date not null,reason text not null,status text not null default 'En attente',check(end_day>=start_day))`
await sql`create table if not exists bm_attendance(shop int references shops(id),staff int references bm_staff(id) on delete restrict,day date not null,arrival timestamptz not null default now(),departure timestamptz,primary key(shop,staff,day))`
await sql`create table if not exists bm_payroll(shop int references shops(id),staff int references bm_staff(id) on delete restrict,month text not null,amount bigint not null,currency text not null,note text not null,created timestamptz default now(),primary key(shop,staff,month))`
await sql`alter table bm_payroll add column if not exists base_amount bigint`
await sql`alter table bm_payroll add column if not exists bonus bigint not null default 0`
await sql`alter table bm_payroll add column if not exists advance bigint not null default 0`
await sql`alter table bm_payroll add column if not exists deduction bigint not null default 0`
await sql`create table if not exists bm_partners(
 id serial primary key,shop int not null references shops(id),kind text not null check(kind in ('customer','supplier')),
 name text not null,phone text not null default '',email text not null default '',address text not null default '',
 tax_ref text not null default '',created timestamptz not null default now(),unique(shop,id))`
await sql`create index if not exists bm_partners_shop_kind_name_idx on bm_partners(shop,kind,name)`
await sql`create table if not exists bm_documents(
 id serial primary key,shop int not null references shops(id),partner_id int not null,
 kind text not null check(kind in ('receivable','payable')),number text not null,
 issue_date date not null,due_date date,currency text not null check(currency in ('CDF','USD')),
 amount bigint not null check(amount>0),note text not null default '',created timestamptz not null default now(),
 foreign key(shop,partner_id) references bm_partners(shop,id),unique(shop,kind,number),unique(shop,id))`
await sql`create index if not exists bm_documents_shop_kind_due_idx on bm_documents(shop,kind,due_date)`
await sql`create table if not exists bm_document_payments(
 id serial primary key,shop int not null,document_id int not null,ref text not null,
 amount bigint not null check(amount>0),method text not null,note text not null default '',
 paid_at timestamptz not null default now(),foreign key(shop,document_id) references bm_documents(shop,id),
 unique(shop,ref))`
await sql`create index if not exists bm_document_payments_shop_document_idx on bm_document_payments(shop,document_id,paid_at)`
await sql`create table if not exists bm_budgets(
 id serial primary key,shop int not null references shops(id),site int not null,
 month text not null check(month ~ '^[0-9]{4}-(0[1-9]|1[0-2])$'),
 category text not null,currency text not null check(currency in ('CDF','USD')),
 amount bigint not null check(amount>0),updated timestamptz not null default now(),
 unique(shop,site,month,category))`
await sql`create index if not exists bm_budgets_shop_month_site_idx on bm_budgets(shop,month,site)`
await sql`create index if not exists sessions_expiry_idx on sessions(expiry)`
await sql`create index if not exists sessions_shop_staff_idx on sessions(shop,staff)`
await sql`create index if not exists bm_jobs_shop_site_phase_updated_idx on bm_jobs(shop,site,phase,updated desc)`
await sql`create index if not exists bm_attendance_shop_day_idx on bm_attendance(shop,day desc)`
await sql`create index if not exists bm_leave_shop_status_idx on bm_leave(shop,status)`
await sql`create index if not exists bm_contract_shop_staff_start_idx on bm_contract(shop,staff,start_day desc)`
await sql`create index if not exists bm_payroll_shop_month_idx on bm_payroll(shop,month desc)`
await sql`DO $ BEGIN
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='bm_payroll_values_nonnegative' AND conrelid='bm_payroll'::regclass) THEN
  ALTER TABLE bm_payroll ADD CONSTRAINT bm_payroll_values_nonnegative CHECK (amount>=0 AND (base_amount IS NULL OR base_amount>=0) AND bonus>=0 AND advance>=0 AND deduction>=0) NOT VALID;
 END IF;
END $`
await sql`DO $ BEGIN
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='bm_contract_salary_nonnegative' AND conrelid='bm_contract'::regclass) THEN
  ALTER TABLE bm_contract ADD CONSTRAINT bm_contract_salary_nonnegative CHECK (salary>=0) NOT VALID;
 END IF;
END $`
await sql`DO $ BEGIN
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='bm_attendance_departure_after_arrival' AND conrelid='bm_attendance'::regclass) THEN
  ALTER TABLE bm_attendance ADD CONSTRAINT bm_attendance_departure_after_arrival CHECK (departure IS NULL OR departure>=arrival) NOT VALID;
 END IF;
END $`
await sql`DO $ BEGIN
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='bm_leave_status_valid' AND conrelid='bm_leave'::regclass) THEN
  ALTER TABLE bm_leave ADD CONSTRAINT bm_leave_status_valid CHECK (status IN ('En attente','Accepté','Refusé')) NOT VALID;
 END IF;
END $`
await sql`DO $ BEGIN
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='bm_jobs_phase_valid' AND conrelid='bm_jobs'::regclass) THEN
  ALTER TABLE bm_jobs ADD CONSTRAINT bm_jobs_phase_valid CHECK (phase BETWEEN 0 AND 2) NOT VALID;
 END IF;
END $`
const check=(ok,msg="Vérifiez les informations saisies.")=>{if(!ok)throw new Error(msg,{cause:400})}
function str(v){check(typeof v==='string'&&v.trim().length&&v.length<=80);return v.trim()}
function num(n,min=0){check(Number.isSafeInteger(n)&&n>=min&&n<=1000000000);return n}
function product(b,site){
 return {name:str(b.name),cat:str(b.cat),price:num(b.price,1),cost:num(b.cost),low:num(b.low),stock:{[site]:num(b.qty)}}
}
const hash=t=>new Bun.CryptoHasher('sha256').update(t).digest('hex')
const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'no-referrer','Permissions-Policy':'camera=(), microphone=(), geolocation=()','Cross-Origin-Opener-Policy':'same-origin','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"}
const reply=(body,status=200,h={})=>Response.json(body,{status,headers:{...headers,...h}})
const limits=new Map()
function throttle(key,max){
 let t=Date.now()
 if(limits.size>5000)for(let [k,v] of limits)if(v.until<t)limits.delete(k)
 let v=limits.get(key)
 if(!v||v.until<t)limits.set(key,v={until:t+600000,n:0})
 check(++v.n<=max,"Trop de tentatives. Réessayez dans 10 minutes.")
}
async function api(req){
 const b=await req.json().catch(()=>null)
 check(b&&typeof b.action==='string')
 const a=b.action,t=hash(req.headers.get('cookie')?.match(/(?:^|; *)bm=([a-f0-9-]+)/)?.[1]||'')
 if(a==='logout'){await sql`delete from sessions where token=${t}`;return reply({})}
 if(a==='register'||a==='login'){
  throttle(req.headers.get('x-real-ip')||req.headers.get('x-forwarded-for')?.split(',').at(-1)||'anon',100)
  const email=str(b.email).toLowerCase()
  throttle('email:'+email,12)
  check(/^\S+@\S+\.\S+$/.test(email)&&typeof b.password==='string'&&b.password.length>=10&&b.password.length<=120)
  let id,staff=null
  if(a==='register'){
   const data={name:str(b.name),activity:str(b.activity),cat:str(b.cat||"Divers"),currency:b.currency==='USD'?'USD':'CDF',sites:[str(b.site)],products:[],tracking:b.tracking!==false,reports:!!b.reports,alerts:!!b.alerts}
   if(b.product)data.products.push(product(b.product,0))
   const pass=await Bun.password.hash(b.password,{algorithm:"argon2id",memoryCost:19456,timeCost:3})
   id=await sql.begin(async q=>{
    await q`select pg_advisory_xact_lock(784733)`
    check((await q`select count(*)::int n from shops`)[0].n<50,"Les 50 places du pilote sont occupées.")
    const [s]=await q`insert into shops(email,pass,data) values(${email},${pass},${JSON.stringify(data)}) on conflict do nothing returning id`
    check(s,"Adresse déjà utilisée. Connectez-vous.")
    return s.id
   })
  }else if(b.staff){
   const [member]=await sql`select m.id,m.shop,m.pass from bm_staff m join shops v on m.shop=v.id where v.email=${email} and m.login=${str(b.staff).toLowerCase()} and m.enabled`
   check(member&&await Bun.password.verify(b.password,member.pass),"Accès incorrect.")
   id=member.shop;staff=member.id
  }else{
   const [s]=await sql`select id,pass from shops where email=${email}`
   check(s&&await Bun.password.verify(b.password,s.pass),"E-mail ou mot de passe incorrect.")
   id=s.id
  }
  const token=crypto.randomUUID()+crypto.randomUUID()
  await sql`delete from sessions where expiry<now()`
  await sql`insert into sessions(token,shop,expiry,staff) values(${hash(token)},${id},now()+interval '8 hours',${staff})`
  return reply({ok:true},200,{'Set-Cookie':'bm='+token+'; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=28800'})
 }
 const [s]=await sql`select shop,staff from sessions where token=${t} and expiry>now()`
 if(!s)return reply({error:"Connexion requise"},401)
 const id=s.shop
 if(s.staff&&!(await sql`select 1 from bm_staff where shop=${id} and id=${s.staff} and enabled`).length)return reply({error:'Compte suspendu'},401)
 await sql`update sessions set last_seen=now() where token=${t}`
 if(a==='presence')return reply({ok:true})
 const admin=!s.staff&&String(id)===Bun.env.BM_ADMIN_SHOP_ID
 if(s.staff){
  const [member]=await sql`select id,login,full_name,role_name,can_track,permissions from bm_staff where shop=${id} and id=${s.staff}`
  check(member,"Compte indisponible.")
  check(a==='read'||(['myprofile','leaveapply'].includes(a)&&member.permissions?.[a]===true)||(member.can_track&&['job','phase'].includes(a)&&member.permissions?.[a]===true),"Accès non autorisé.")
  if(a==='myprofile'){await sql`update bm_staff set full_name=${str(b.full_name)} where shop=${id} and id=${s.staff}`;return reply({ok:true})}
 }
 if(a==='contractstaff'){
  check(!s.staff&&['CDI','CDD','Stage','Prestation'].includes(b.kind)&&['CDF','USD'].includes(b.currency))
  const valid=day=>typeof day==='string'&&/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(day)&&Number.isFinite(Date.parse(day))&&new Date(day).toISOString().slice(0,10)===day
  check(valid(b.start_day)&&(!b.end_day||(valid(b.end_day)&&b.end_day>=b.start_day))&&(b.kind!=='CDD'||b.end_day))
  const [m]=await sql`insert into bm_contract(shop,staff,kind,start_day,end_day,salary,currency) select ${id},id,${b.kind},${b.start_day},${b.end_day||null},${num(b.salary)},${b.currency} from bm_staff where shop=${id} and id=${num(b.member,1)} returning id`
  check(m,'Travailleur introuvable');return reply({ok:true})
 }
 if(a==='leaveapply'){
  check(s.staff&&typeof b.start_day==='string'&&typeof b.end_day==='string')
  for(const day of [b.start_day,b.end_day])check(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(day)&&Number.isFinite(Date.parse(day))&&new Date(day).toISOString().slice(0,10)===day)
  check(b.start_day<=b.end_day)
  await sql`insert into bm_leave(shop,staff,start_day,end_day,reason) values(${id},${s.staff},${b.start_day},${b.end_day},${str(b.reason)})`
  return reply({ok:true})
 }
 if(a==='leavedecide'){
  check(!s.staff&&['Accepté','Refusé'].includes(b.status))
  const [p]=await sql`update bm_leave set status=${b.status} where shop=${id} and id=${num(b.leave,1)} and status='En attente' returning id`
  check(p,'Demande introuvable ou déjà traitée');return reply({ok:true})
 }
 if(a==='attendance'){
  check(!s.staff&&['arrive','depart'].includes(b.kind));const member=num(b.member,1)
  const [m]=await sql`select id from bm_staff where shop=${id} and id=${member} and enabled`;check(m,'Compte indisponible')
  const rows=b.kind==='arrive'?await sql`insert into bm_attendance(shop,staff,day) values(${id},${member},(now() at time zone 'Africa/Kinshasa')::date) on conflict do nothing returning staff`:await sql`update bm_attendance set departure=now() where shop=${id} and staff=${member} and day=(now() at time zone 'Africa/Kinshasa')::date and departure is null returning staff`
  check(rows.length,'Pointage déjà enregistré ou arrivée manquante');return reply({ok:true})
 }
 if(a==='staffphoto'){
  check(!s.staff&&typeof b.photo==='string'&&b.photo.length<=48000&&(!b.photo||b.photo.startsWith('data:image/jpeg;base64,/9j/')))
  const [m]=await sql`update bm_staff set photo=${b.photo} where shop=${id} and id=${num(b.member,1)} returning id`
  check(m,'Compte introuvable');return reply({ok:true})
 }
 if(a==='staffstatus'){
  check(!s.staff&&typeof b.enabled==='boolean')
  await sql.begin(async q=>{const [m]=await q`update bm_staff set enabled=${b.enabled} where shop=${id} and id=${num(b.member,1)} returning id`;check(m,'Compte introuvable');if(!b.enabled)await q`delete from sessions where shop=${id} and staff=${m.id}`})
  return reply({ok:true})
 }
 if(a==='paystaff'){
  check(!s.staff&&typeof b.month==='string'&&/^[0-9]{4}-(0[1-9]|1[0-2])$/.test(b.month)&&['CDF','USD'].includes(b.currency))
  const member=num(b.member,1),base=num(b.base_amount),bonus=num(b.bonus),advance=num(b.advance),deduction=num(b.deduction),amount=num(base+bonus-advance-deduction)
  const [saved]=await sql`insert into bm_payroll(shop,staff,month,amount,currency,note,base_amount,bonus,advance,deduction) select ${id},id,${b.month},${amount},${b.currency},${str(b.note)},${base},${bonus},${advance},${deduction} from bm_staff where shop=${id} and id=${member} on conflict do nothing returning staff`
  check(saved,'Travailleur introuvable ou paiement mensuel déjà enregistré.')
  return reply({ok:true})
 }
 if(a==='editstaff'){
  check(!s.staff&&typeof b.can_track==='boolean')
  const [member]=await sql`update bm_staff set full_name=${str(b.full_name)},role_name=${str(b.role_name)},can_track=${b.can_track},permissions=${JSON.stringify(Object.fromEntries(['job','phase','myprofile','leaveapply'].map(k=>[k,b['perm_'+k]===true])))}::jsonb where shop=${id} and id=${num(b.member,1)} returning id`
  check(member,"Collaborateur introuvable.")
  return reply({ok:true})
 }
 if(a==='overview'){
  check(admin,"Accès réservé.")
  return reply(await sql`select id,data::jsonb->>'name' as name,data::jsonb->>'activity' as activity,jsonb_array_length(data::jsonb->'sites') as sites from shops order by id`)
 }
 if(a==='invite'){
  throttle('staff:'+id,20)
  const login=str(b.login).toLowerCase()
  check(/^[a-z0-9_.-]{3,32}$/.test(login)&&typeof b.password==='string'&&b.password.length>=12&&b.password.length<=120,"Identifiant ou mot de passe invalide.")
  const pass=await Bun.password.hash(b.password,{algorithm:"argon2id",memoryCost:19456,timeCost:3})
  const [member]=await sql`insert into bm_staff(shop,login,pass,full_name,role_name) values(${id},${login},${pass},${b.full_name?str(b.full_name):''},${b.role_name?str(b.role_name):''}) on conflict do nothing returning id`
  check(member,"Cet identifiant existe déjà.")
  return reply({ok:true})
 }
 if(a==='revoke'){
  const member=num(b.member,1)
  check(!(await sql`select 1 from bm_contract where shop=${id} and staff=${member} limit 1`).length,'Historique contractuel existant : suspendez le compte.')
  check(!(await sql`select 1 from bm_leave where shop=${id} and staff=${member} limit 1`).length,'Historique de congés existant : suspendez le compte.')
  check(!(await sql`select 1 from bm_attendance where shop=${id} and staff=${member} limit 1`).length,'Historique de pointage existant : suspendez le compte.')
  check(!(await sql`select 1 from bm_payroll where shop=${id} and staff=${member} limit 1`).length,'Ce compte possède un historique salarial et ne peut pas être supprimé.')
  await sql`delete from bm_staff where shop=${id} and id=${member}`
  return reply({ok:true})
 }
 if(['partner','invoice','invoicepay'].includes(a)){
  check(!s.staff,'Accès réservé au responsable.')
  if(a==='partner'){
   check(['customer','supplier'].includes(b.kind),'Type de tiers invalide.')
   const name=str(b.name),phone=typeof b.phone==='string'?b.phone.trim().slice(0,40):'',email=typeof b.email==='string'?b.email.trim().slice(0,120):'',address=typeof b.address==='string'?b.address.trim().slice(0,160):'',tax=typeof b.tax_ref==='string'?b.tax_ref.trim().slice(0,80):''
   const [saved]=await sql`insert into bm_partners(shop,kind,name,phone,email,address,tax_ref) values(${id},${b.kind},${name},${phone},${email},${address},${tax}) returning id`
   return reply({ok:true,id:saved.id})
  }
  if(a==='invoice'){
   check(['receivable','payable'].includes(b.kind),'Nature de facture invalide.')
   const [shopCurrency]=await sql`select data::jsonb->>'currency' as currency from shops where id=${id}`
   check(b.currency===shopCurrency.currency,'La facture doit utiliser la devise de l’entreprise.')
   const amount=Number(b.amount);check(Number.isSafeInteger(amount)&&amount>0&&amount<=9000000000000000,'Montant invalide.')
   const valid=day=>typeof day==='string'&&/^\\d{4}-\\d{2}-\\d{2}$/.test(day)&&Number.isFinite(Date.parse(day))&&new Date(day).toISOString().slice(0,10)===day
   check(valid(b.issue_date)&&(!b.due_date||valid(b.due_date))&&(!b.due_date||b.due_date>=b.issue_date),'Dates de facture invalides.')
   const [saved]=await sql`insert into bm_documents(shop,partner_id,kind,number,issue_date,due_date,currency,amount,note)
    select ${id},p.id,${b.kind},${str(b.number)},${b.issue_date},${b.due_date||null},${b.currency},${amount},${typeof b.note==='string'?b.note.trim().slice(0,240):''}
    from bm_partners p where p.shop=${id} and p.id=${num(b.partner,1)} and p.kind=${b.kind==='receivable'?'customer':'supplier'} returning id`
   check(saved,'Tiers introuvable ou numéro de facture déjà utilisé.')
   return reply({ok:true,id:saved.id})
  }
  const amount=Number(b.amount);check(Number.isSafeInteger(amount)&&amount>0&&amount<=9000000000000000,'Montant invalide.')
  check(['Espèces','Mobile Money','Carte','Virement'].includes(b.method),'Mode de paiement invalide.')
  const ref=str(b.ref),note=typeof b.note==='string'?b.note.trim().slice(0,240):''
  const result=await sql.begin(async q=>{
   const [shopRow]=await q`select data from shops where id=${id} for update`
   const shopData=JSON.parse(shopRow.data),site=num(b.site)
   check(shopData.sites[site],'Point de vente invalide.')
   const [previous]=await q`select id from bm_document_payments where shop=${id} and ref=${ref}`
   if(previous)return {id:previous.id,duplicate:true}
   const [doc]=await q`select d.id,d.kind,d.number,d.amount,d.currency,p.name as partner_name
    from bm_documents d join bm_partners p on p.id=d.partner_id and p.shop=d.shop
    where d.shop=${id} and d.id=${num(b.document,1)} for update of d`
   check(doc,'Facture introuvable.')
   const [paid]=await q`select coalesce(sum(amount),0)::text as total from bm_document_payments where shop=${id} and document_id=${doc.id}`
   const remaining=BigInt(doc.amount)-BigInt(paid.total)
   check(BigInt(amount)<=remaining,'Le règlement dépasse le solde restant.')
   const [payment]=await q`insert into bm_document_payments(shop,document_id,ref,amount,method,note) values(${id},${doc.id},${ref},${amount},${b.method},${note}) returning id`
   const cashAction=doc.kind==='receivable'?'cashin':'expense'
   const entry={a:cashAction,site,date:Date.now(),lines:[{name:(doc.kind==='receivable'?'Règlement facture client ':'Règlement facture fournisseur ')+doc.number,qty:1,price:amount}],total:amount,margin:0,category:doc.kind==='receivable'?'Règlement client':'Règlement fournisseur',note:b.method,description:(doc.partner_name+' · '+doc.number+(note?' · '+note:'' )).slice(0,240),invoice_id:doc.id,operator_name:'Responsable'}
   const [ledgerRow]=await q`insert into ledger(shop,ref,entry) values(${id},${ref},${JSON.stringify(entry)}) returning seq`
   return {id:payment.id,seq:ledgerRow.seq,duplicate:false}
  })
  return reply({ok:true,...result})
 }
 if(a==='budget'){
  check(!s.staff,'Accès réservé au responsable.')
  const [shopRow]=await sql`select data from shops where id=${id}`
  const shopData=JSON.parse(shopRow.data),site=num(b.site)
  check(shopData.sites[site],'Point de vente invalide.')
  const month=typeof b.month==='string'?b.month:''
  check(/^[0-9]{4}-(0[1-9]|1[0-2])$/.test(month),'Mois budgétaire invalide.')
  const category=str(b.category)
  check(category.length<=80,'Catégorie trop longue.')
  const amount=Number(b.amount)
  check(Number.isSafeInteger(amount)&&amount>0&&amount<=9000000000000000,'Montant budgétaire invalide.')
  const [saved]=await sql`insert into bm_budgets(shop,site,month,category,currency,amount)
   values(${id},${site},${month},${category},${shopData.currency},${amount})
   on conflict(shop,site,month,category) do update set currency=excluded.currency,amount=excluded.amount,updated=now()
   returning id`
  return reply({ok:true,id:saved.id})
 }
 if(a==='read'){
  const [row]=await sql`select email,data from shops where id=${id}`
  const history=s.staff?[]:await sql`select seq,entry from ledger where shop=${id} order by seq desc limit 500`
  const totals=s.staff?[]:await sql`select (entry::jsonb->>'site')::int as site,
  to_char(to_timestamp((entry::jsonb->>'date')::double precision/1000) at time zone 'Africa/Kinshasa','DD/MM/YYYY') as day,
  sum((entry::jsonb->>'total')::numeric)::float8 as total,
  sum((entry::jsonb->>'margin')::numeric)::float8 as margin,count(*)::int as tickets
  from ledger where shop=${id} and entry::jsonb->>'a'='sale' group by 1,2`
  const finance=s.staff?[]:await sql`select (entry::jsonb->>'site')::int as site,
  to_char(to_timestamp((entry::jsonb->>'date')::double precision/1000) at time zone 'Africa/Kinshasa','YYYY-MM') as month,
  coalesce(nullif(entry::jsonb->>'note',''),'Non précisé') as payment_method,
  sum((entry::jsonb->>'total')::numeric)::text as revenue_cents,
  sum((entry::jsonb->>'total')::numeric-(entry::jsonb->>'margin')::numeric)::text as cost_cents,
  sum((entry::jsonb->>'margin')::numeric)::text as gross_margin_cents,
  count(*)::int as tickets
  from ledger where shop=${id} and entry::jsonb->>'a'='sale'
  group by 1,2,3 order by 2 desc,1,3`
  const cashflow=s.staff?[]:await sql`select (entry::jsonb->>'site')::int as site,
  to_char(to_timestamp((entry::jsonb->>'date')::double precision/1000) at time zone 'Africa/Kinshasa','YYYY-MM') as month,
  coalesce(nullif(entry::jsonb->>'note',''),'Non précisé') as payment_method,
  sum(case when entry::jsonb->>'a' in ('sale','cashin') then (entry::jsonb->>'total')::numeric else 0 end)::text as inflow_cents,
  sum(case when entry::jsonb->>'a'='expense' then (entry::jsonb->>'total')::numeric else 0 end)::text as outflow_cents,
  count(*)::int as entries
  from ledger where shop=${id} and entry::jsonb->>'a' in ('sale','cashin','expense')
  group by 1,2,3 order by 2 desc,1,3`
  const budgets=s.staff?[]:await sql`select id,site,month,category,currency,amount::text as amount_cents,
   to_char(updated at time zone 'Africa/Kinshasa','DD/MM/YYYY HH24:MI') as updated_at
   from bm_budgets where shop=${id} order by month desc,site,category`
  const expenseanalysis=s.staff?[]:await sql`select
  (entry::jsonb->>'site')::int as site,
  to_char(to_timestamp((entry::jsonb->>'date')::double precision/1000) at time zone 'Africa/Kinshasa','YYYY-MM') as month,
  coalesce(nullif(entry::jsonb->>'category',''),'Non classée') as category,
  coalesce(nullif(entry::jsonb->>'note',''),'Non précisé') as payment_method,
  sum((entry::jsonb->>'total')::numeric)::text as amount_cents,
  count(*)::int as entries
  from ledger where shop=${id} and entry::jsonb->>'a'='expense'
  group by 1,2,3,4 order by 2 desc,1,3`
  const payrollanalysis=s.staff?[]:await sql`select month,currency,
  sum(amount)::text as amount_cents,count(*)::int as payments
  from bm_payroll where shop=${id}
  group by month,currency order by month desc,currency`
  const partners=s.staff?[]:await sql`select id,kind,name,phone,email,address,tax_ref from bm_partners where shop=${id} order by kind,name`
  const documents=s.staff?[]:await sql`select d.id,d.partner_id,p.kind as partner_kind,p.name as partner_name,d.kind,d.number,
   to_char(d.issue_date,'YYYY-MM-DD') as issue_date,to_char(d.due_date,'YYYY-MM-DD') as due_date,
   d.currency,d.amount::text as amount_cents,d.note,
   coalesce(sum(pay.amount),0)::text as paid_cents,
   (d.amount-coalesce(sum(pay.amount),0))::text as balance_cents,
   case when d.amount<=coalesce(sum(pay.amount),0) then 'Soldée'
    when d.due_date<current_date then 'En retard' else 'En cours' end as status
   from bm_documents d join bm_partners p on p.id=d.partner_id and p.shop=d.shop
   left join bm_document_payments pay on pay.shop=d.shop and pay.document_id=d.id
   where d.shop=${id} group by d.id,p.name,p.kind order by d.created desc`
  const documentpayments=s.staff?[]:await sql`select pay.id,pay.document_id,pay.amount::text as amount_cents,pay.method,pay.note,
   to_char(pay.paid_at at time zone 'Africa/Kinshasa','DD/MM/YYYY HH24:MI') as paid_at,d.number,p.name as partner_name
   from bm_document_payments pay join bm_documents d on d.id=pay.document_id and d.shop=pay.shop
   join bm_partners p on p.id=d.partner_id and p.shop=d.shop
   where pay.shop=${id} order by pay.paid_at desc limit 300`
  const cashaccounts=s.staff?[]:await sql`select
  o.seq as opening_seq,
  (o.entry::jsonb->>'site')::int as site,
  o.entry::jsonb->>'note' as payment_method,
  (o.entry::jsonb->>'total')::text as opening_cents,
  coalesce(sum(case
    when m.entry::jsonb->>'a' in ('sale','cashin') then (m.entry::jsonb->>'total')::numeric
    when m.entry::jsonb->>'a'='expense' then -(m.entry::jsonb->>'total')::numeric
    else 0 end),0)::text as movements_cents,
  ((o.entry::jsonb->>'total')::numeric+coalesce(sum(case
    when m.entry::jsonb->>'a' in ('sale','cashin') then (m.entry::jsonb->>'total')::numeric
    when m.entry::jsonb->>'a'='expense' then -(m.entry::jsonb->>'total')::numeric
    else 0 end),0))::text as balance_cents,
  r.actual_cents,r.expected_cents,r.difference_cents,r.reconciled_at
  from ledger o
  left join ledger m on m.shop=o.shop and m.seq>o.seq
    and (m.entry::jsonb->>'site')::int=(o.entry::jsonb->>'site')::int
    and m.entry::jsonb->>'note'=o.entry::jsonb->>'note'
    and m.entry::jsonb->>'a' in ('sale','cashin','expense')
  left join lateral (
    select (entry::jsonb->>'total')::text as actual_cents,
      entry::jsonb->>'expected' as expected_cents,
      entry::jsonb->>'difference' as difference_cents,
      to_char(to_timestamp((entry::jsonb->>'date')::double precision/1000) at time zone 'Africa/Kinshasa','DD/MM/YYYY HH24:MI') as reconciled_at
    from ledger r where r.shop=o.shop and r.seq>o.seq
      and r.entry::jsonb->>'a'='cashreconcile'
      and (r.entry::jsonb->>'site')::int=(o.entry::jsonb->>'site')::int
      and r.entry::jsonb->>'note'=o.entry::jsonb->>'note'
    order by r.seq desc limit 1
  ) r on true
  where o.shop=${id} and o.entry::jsonb->>'a'='cashopening'
  group by o.shop,o.seq,o.entry,r.actual_cents,r.expected_cents,r.difference_cents,r.reconciled_at
  order by 2,3`
  const jobs=await sql`select id,site,subject,party,due,phase,detail from (
    select *,row_number() over(partition by site,phase order by updated desc,id desc) as pos from bm_jobs where shop=${id}
    ) ranked where phase<2 or pos<=30 order by due,id`
  const data=JSON.parse(row.data)
  if(s.staff){
   const {name,activity,logo,sites,tone,custom,tracking=true}=data
   const [profile]=await sql`select id,shop as shop_id,login,full_name,role_name,can_track,permissions,photo from bm_staff where shop=${id} and id=${s.staff}`
   const payments=await sql`select month,amount::float8 as amount,currency,note,base_amount::float8 as base_amount,bonus::float8 as bonus,advance::float8 as advance,deduction::float8 as deduction from bm_payroll where shop=${id} and staff=${s.staff} order by month desc`
   const leaves=await sql`select id,start_day::text as start_day,end_day::text as end_day,reason,status from bm_leave where shop=${id} and staff=${s.staff} order by id desc`
   const contracts=await sql`select id,kind,start_day::text as start_day,end_day::text as end_day,salary::float8 as salary,currency from bm_contract where shop=${id} and staff=${s.staff} order by start_day desc`
   return reply({name,activity,logo,sites,tone,custom,tracking:tracking&&profile.can_track,profile,payments,leaves,contracts,staff:true,jobs:tracking&&profile.can_track?jobs:[],history:[]})
  }
  const team=await sql`select m.id,m.login,m.full_name,m.role_name,m.can_track,m.permissions,m.enabled,m.photo,exists(select 1 from sessions v where v.staff=m.id and v.shop=m.shop and v.expiry>now() and v.last_seen>now()-interval '2 minutes') as online from bm_staff m where m.shop=${id} order by m.login`
  const payments=await sql`select staff,month,amount::float8 as amount,currency,note,base_amount::float8 as base_amount,bonus::float8 as bonus,advance::float8 as advance,deduction::float8 as deduction from bm_payroll where shop=${id} order by month desc`
  const attendance=await sql`select staff,day::text as day,to_char(arrival at time zone 'Africa/Kinshasa','HH24:MI') as arrival,to_char(departure at time zone 'Africa/Kinshasa','HH24:MI') as departure from bm_attendance where shop=${id} and day>=current_date-31 order by day desc`
  const leaves=await sql`select id,staff,start_day::text as start_day,end_day::text as end_day,reason,status from bm_leave where shop=${id} order by id desc`
  const contracts=await sql`select id,staff,kind,start_day::text as start_day,end_day::text as end_day,salary::float8 as salary,currency from bm_contract where shop=${id} order by start_day desc`
  for(const m of team){m.contracts=contracts.filter(p=>p.staff===m.id);m.leaves=leaves.filter(p=>p.staff===m.id);m.payments=payments.filter(p=>p.staff===m.id);m.attendance=attendance.filter(p=>p.staff===m.id)}
  return reply({tracking:true,...data,team,admin,shopId:id,jobs,totals,finance,cashflow,expenseanalysis,payrollanalysis,cashaccounts,partners,documents,documentpayments,budgets,email:row.email,history:history.map(x=>({...JSON.parse(x.entry),seq:x.seq}))})
 }
 return sql.begin(async q=>{
  const [row]=await q`select data from shops where id=${id} for update`
  if(s.staff)check((await q`select id from bm_staff where id=${s.staff} and shop=${id} for share`).length)
  const d=JSON.parse(row.data),site=num(b.site)
  check(d.sites[site])
  let seq=null
  if(a==='cashopening'||a==='cashreconcile'){
   check(!s.staff,'Accès réservé au responsable.')
   const method=str(b.note)
   check(['Espèces','Mobile Money','Carte','Virement'].includes(method),'Mode de paiement invalide.')
   const ref=str(b.ref)
   const [previous]=await q`select seq from ledger where shop=${id} and ref=${ref}`
   if(previous)return reply({ok:true,seq:previous.seq})
   let e={a,site,date:Date.now(),lines:[],total:0,margin:0,note:method,cash_register:String(site+1).padStart(3,'0'),operator_id:null,operator_name:d.identity?.manager||'Responsable de l’entreprise'}
   if(a==='cashopening'){
    const amount=num(b.amount,0)
    const [existing]=await q`select seq from ledger where shop=${id} and entry::jsonb->>'a'='cashopening' and (entry::jsonb->>'site')::int=${site} and entry::jsonb->>'note'=${method} limit 1`
    check(!existing,'Le solde initial de ce mode de paiement est déjà défini.')
    e.total=amount;e.lines.push({name:'Solde initial',qty:1,price:amount})
   }else{
    const [opening]=await q`select seq,(entry::jsonb->>'total')::text as opening_cents from ledger where shop=${id} and entry::jsonb->>'a'='cashopening' and (entry::jsonb->>'site')::int=${site} and entry::jsonb->>'note'=${method} order by seq limit 1`
    check(opening,'Définissez d’abord le solde initial de ce mode de paiement.')
    const [movement]=await q`select coalesce(sum(case when entry::jsonb->>'a' in ('sale','cashin') then (entry::jsonb->>'total')::numeric when entry::jsonb->>'a'='expense' then -(entry::jsonb->>'total')::numeric else 0 end),0)::text as amount from ledger where shop=${id} and seq>${opening.seq} and (entry::jsonb->>'site')::int=${site} and entry::jsonb->>'note'=${method} and entry::jsonb->>'a' in ('sale','cashin','expense')`
    const expected=BigInt(opening.opening_cents)+BigInt(movement.amount)
    const actual=BigInt(num(b.amount,0))
    e.total=Number(actual);e.expected=expected.toString();e.difference=(actual-expected).toString()
    e.lines.push({name:'Solde physique compté',qty:1,price:Number(actual)})
   }
   seq=(await q`insert into ledger(shop,ref,entry) values(${id},${ref},${JSON.stringify(e)}) returning seq`)[0].seq
   return reply({ok:true,seq})
  }
  if(a==='job'||a==='phase'){
   check(d.tracking!==false)
   if(a==='job'){
    const due=str(b.due)
    check(/^\d{4}-\d{2}-\d{2}$/.test(due)&&Number.isFinite(Date.parse(due))&&new Date(due).toISOString().slice(0,10)===due,'Échéance invalide')
    await q`insert into bm_jobs(shop,site,ref,subject,party,due,detail) values(${id},${site},${str(b.ref)},${str(b.subject)},${str(b.party)},${due},${d.custom&&b.extra?.trim()?d.custom+" · "+str(b.extra):null}) on conflict(shop,ref) do nothing`
   }else{
    const from=num(b.phase),to=num(b.target)
    check(from<=2&&to<=2&&Math.abs(from-to)===1)
    const [changed]=await q`update bm_jobs set phase=${to},updated=now() where shop=${id} and site=${site} and id=${num(b.id,1)} and phase=${from} returning id`
    check(changed,'Fiche modifiée ou introuvable. Actualisez la page.')
   }
   return reply({ok:true})
  }
  if(a==='site'){
   const name=str(b.name)
   check(!d.sites.includes(name),"Ce site existe déjà.")
   d.sites.push(name)
  }else if(a==='settings'){
   if(b.tone!==undefined){
    check(['Indigo','Océan','Émeraude','Prune','Terre'].includes(b.tone))
    check(typeof b.logo==='string'&&b.logo.length<=48000&&(!b.logo||/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+=*$/.test(b.logo)))
    check(typeof b.custom==='string'&&b.custom.length<=40)
    d.logo=b.logo;d.tone=b.tone;d.custom=b.custom.trim();const identity={...(d.identity||{})};for(const k of ["address","phone","official_email","rccm","national_id","tax_id","manager","manager_role","extra"]){const v=b['identity_'+k];if(v!==undefined){check(typeof v==='string'&&v.length<=160);identity[k]=v.trim()}}for(const k of ['signature','stamp']){const v=b['identity_'+k];if(v!==undefined){check(typeof v==='string'&&v.length<=48000&&(!v||/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+=*$/.test(v)));identity[k]=v}}d.identity=identity
   }
   if(typeof b.tracking==='boolean')d.tracking=b.tracking
   d.name=str(b.name);d.reports=!!b.reports;d.alerts=!!b.alerts
  }else{
   const ref=str(b.ref)
   const [previous]=await q`select seq from ledger where shop=${id} and ref=${ref}`
   if(previous)return reply({ok:true,seq:previous.seq})
   const [operator]=s.staff?await q`select id,full_name,login from bm_staff where shop=${id} and id=${s.staff}`:[];let e={a,site,date:Date.now(),lines:[],total:0,margin:0,cash_register:String(site+1).padStart(3,'0'),operator_id:operator?.id||null,operator_name:operator?(operator.full_name||operator.login):(d.identity?.manager||'Responsable de l’entreprise')}
   if(a==='product'){
    const p=product(b,site)
    check(!d.products.some(x=>x.name.toLowerCase()===p.name.toLowerCase()),"Produit déjà enregistré.")
    d.products.push(p);e.lines.push({name:p.name,qty:b.qty})
   }else if(a==='expense'||a==='cashin'){
    const amount=num(b.amount,1),category=str(b.category),method=str(b.note)
    check(Number.isSafeInteger(amount)&&amount>0&&amount<=9000000000000000,'Montant invalide.')
    check(category.length>0&&category.length<=80&&method.length>0&&method.length<=40,'Catégorie et mode de paiement obligatoires.')
    e.total=amount;e.margin=0;e.category=category;e.note=method;e.description=typeof b.description==='string'?b.description.trim().slice(0,240):''
    e.lines.push({name:category,qty:1,price:amount})
   }else{
    check(['sale','in','transfer','count'].includes(a)&&Array.isArray(b.lines)&&b.lines.length>0&&b.lines.length<=100)
    e.note=str(b.note)
    for(const line of b.lines){
     const p=d.products[num(line.i)],n=num(line.qty,a==='count'?0:1)
     check(p&&p.price===line.price,"Actualisez la liste des articles.")
     const old=p.stock[site]||0
     if(a==='count')check(old===line.old,"Le stock a changé. Recommencez le comptage.")
     const qty=a==='count'?n:a==='in'?old+n:old-n
     check(qty>=0,"Stock insuffisant. Actualisez votre caisse.")
     p.stock[site]=num(qty)
     if(a==='transfer'){
      e.to=num(b.to);check(d.sites[e.to]&&e.to!==site,"Choisissez un autre site.")
      p.stock[e.to]=num((p.stock[e.to]||0)+n)
     }
     e.lines.push({name:p.name,qty:n,price:p.price,old})
     if(a==='sale'){e.total+=p.price*n;e.margin+=(p.price-p.cost)*n}
    }
   }
   check(Number.isSafeInteger(e.total)&&Number.isSafeInteger(e.margin))
   seq=(await q`insert into ledger(shop,ref,entry) values(${id},${ref},${JSON.stringify(e)}) returning seq`)[0].seq
  }
  await q`update shops set data=${JSON.stringify(d)} where id=${id}`
  return reply({ok:true,seq})
 })
}
Bun.serve({port:Number(Bun.env.PORT||8080),maxRequestBodySize:262144,async fetch(req){
 try{
  const u=new URL(req.url)
  if(u.pathname==='/health'){await sql`select 1`;return reply({ok:true})}
  if(u.pathname==='/api'&&req.method==='POST'&&req.headers.get('content-type')==='application/json'&&req.headers.get('origin')==='https://'+req.headers.get('host'))return await api(req)
  if(req.method==='GET'&&['/','/app.js'].includes(u.pathname))return new Response(u.pathname==='/'?html:js,{headers:{...headers,'Content-Type':(u.pathname==='/'?'text/html':'application/javascript')+'; charset=utf-8'}})
  return new Response(null,{status:404})
 }catch(e){if(e.cause===400)return reply({error:e.message},400);console.error(e.code||e.name);return reply({error:"Opération interrompue. Vérifiez le journal avant de recommencer."},500)}
}})
),
 category text not null,currency text not null check(currency in ('CDF','USD')),
 amount bigint not null check(amount>0),updated timestamptz not null default now(),
 unique(shop,site,month,category))`
await sql`create index if not exists bm_budgets_shop_month_site_idx on bm_budgets(shop,month,site)`
await sql`create index if not exists sessions_expiry_idx on sessions(expiry)`
await sql`create index if not exists sessions_shop_staff_idx on sessions(shop,staff)`
await sql`create index if not exists bm_jobs_shop_site_phase_updated_idx on bm_jobs(shop,site,phase,updated desc)`
await sql`create index if not exists bm_attendance_shop_day_idx on bm_attendance(shop,day desc)`
await sql`create index if not exists bm_leave_shop_status_idx on bm_leave(shop,status)`
await sql`create index if not exists bm_contract_shop_staff_start_idx on bm_contract(shop,staff,start_day desc)`
await sql`create index if not exists bm_payroll_shop_month_idx on bm_payroll(shop,month desc)`
await sql`DO $ BEGIN
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='bm_payroll_values_nonnegative' AND conrelid='bm_payroll'::regclass) THEN
  ALTER TABLE bm_payroll ADD CONSTRAINT bm_payroll_values_nonnegative CHECK (amount>=0 AND (base_amount IS NULL OR base_amount>=0) AND bonus>=0 AND advance>=0 AND deduction>=0) NOT VALID;
 END IF;
END $`
await sql`DO $ BEGIN
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='bm_contract_salary_nonnegative' AND conrelid='bm_contract'::regclass) THEN
  ALTER TABLE bm_contract ADD CONSTRAINT bm_contract_salary_nonnegative CHECK (salary>=0) NOT VALID;
 END IF;
END $`
await sql`DO $ BEGIN
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='bm_attendance_departure_after_arrival' AND conrelid='bm_attendance'::regclass) THEN
  ALTER TABLE bm_attendance ADD CONSTRAINT bm_attendance_departure_after_arrival CHECK (departure IS NULL OR departure>=arrival) NOT VALID;
 END IF;
END $`
await sql`DO $ BEGIN
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='bm_leave_status_valid' AND conrelid='bm_leave'::regclass) THEN
  ALTER TABLE bm_leave ADD CONSTRAINT bm_leave_status_valid CHECK (status IN ('En attente','Accepté','Refusé')) NOT VALID;
 END IF;
END $`
await sql`DO $ BEGIN
 IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='bm_jobs_phase_valid' AND conrelid='bm_jobs'::regclass) THEN
  ALTER TABLE bm_jobs ADD CONSTRAINT bm_jobs_phase_valid CHECK (phase BETWEEN 0 AND 2) NOT VALID;
 END IF;
END $`
const check=(ok,msg="Vérifiez les informations saisies.")=>{if(!ok)throw new Error(msg,{cause:400})}
function str(v){check(typeof v==='string'&&v.trim().length&&v.length<=80);return v.trim()}
function num(n,min=0){check(Number.isSafeInteger(n)&&n>=min&&n<=1000000000);return n}
function product(b,site){
 return {name:str(b.name),cat:str(b.cat),price:num(b.price,1),cost:num(b.cost),low:num(b.low),stock:{[site]:num(b.qty)}}
}
const hash=t=>new Bun.CryptoHasher('sha256').update(t).digest('hex')
const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'no-referrer','Permissions-Policy':'camera=(), microphone=(), geolocation=()','Cross-Origin-Opener-Policy':'same-origin','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"}
const reply=(body,status=200,h={})=>Response.json(body,{status,headers:{...headers,...h}})
const limits=new Map()
function throttle(key,max){
 let t=Date.now()
 if(limits.size>5000)for(let [k,v] of limits)if(v.until<t)limits.delete(k)
 let v=limits.get(key)
 if(!v||v.until<t)limits.set(key,v={until:t+600000,n:0})
 check(++v.n<=max,"Trop de tentatives. Réessayez dans 10 minutes.")
}
async function api(req){
 const b=await req.json().catch(()=>null)
 check(b&&typeof b.action==='string')
 const a=b.action,t=hash(req.headers.get('cookie')?.match(/(?:^|; *)bm=([a-f0-9-]+)/)?.[1]||'')
 if(a==='logout'){await sql`delete from sessions where token=${t}`;return reply({})}
 if(a==='register'||a==='login'){
  throttle(req.headers.get('x-real-ip')||req.headers.get('x-forwarded-for')?.split(',').at(-1)||'anon',100)
  const email=str(b.email).toLowerCase()
  throttle('email:'+email,12)
  check(/^\S+@\S+\.\S+$/.test(email)&&typeof b.password==='string'&&b.password.length>=10&&b.password.length<=120)
  let id,staff=null
  if(a==='register'){
   const data={name:str(b.name),activity:str(b.activity),cat:str(b.cat||"Divers"),currency:b.currency==='USD'?'USD':'CDF',sites:[str(b.site)],products:[],tracking:b.tracking!==false,reports:!!b.reports,alerts:!!b.alerts}
   if(b.product)data.products.push(product(b.product,0))
   const pass=await Bun.password.hash(b.password,{algorithm:"argon2id",memoryCost:19456,timeCost:3})
   id=await sql.begin(async q=>{
    await q`select pg_advisory_xact_lock(784733)`
    check((await q`select count(*)::int n from shops`)[0].n<50,"Les 50 places du pilote sont occupées.")
    const [s]=await q`insert into shops(email,pass,data) values(${email},${pass},${JSON.stringify(data)}) on conflict do nothing returning id`
    check(s,"Adresse déjà utilisée. Connectez-vous.")
    return s.id
   })
  }else if(b.staff){
   const [member]=await sql`select m.id,m.shop,m.pass from bm_staff m join shops v on m.shop=v.id where v.email=${email} and m.login=${str(b.staff).toLowerCase()} and m.enabled`
   check(member&&await Bun.password.verify(b.password,member.pass),"Accès incorrect.")
   id=member.shop;staff=member.id
  }else{
   const [s]=await sql`select id,pass from shops where email=${email}`
   check(s&&await Bun.password.verify(b.password,s.pass),"E-mail ou mot de passe incorrect.")
   id=s.id
  }
  const token=crypto.randomUUID()+crypto.randomUUID()
  await sql`delete from sessions where expiry<now()`
  await sql`insert into sessions(token,shop,expiry,staff) values(${hash(token)},${id},now()+interval '8 hours',${staff})`
  return reply({ok:true},200,{'Set-Cookie':'bm='+token+'; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=28800'})
 }
 const [s]=await sql`select shop,staff from sessions where token=${t} and expiry>now()`
 if(!s)return reply({error:"Connexion requise"},401)
 const id=s.shop
 if(s.staff&&!(await sql`select 1 from bm_staff where shop=${id} and id=${s.staff} and enabled`).length)return reply({error:'Compte suspendu'},401)
 await sql`update sessions set last_seen=now() where token=${t}`
 if(a==='presence')return reply({ok:true})
 const admin=!s.staff&&String(id)===Bun.env.BM_ADMIN_SHOP_ID
 if(s.staff){
  const [member]=await sql`select id,login,full_name,role_name,can_track,permissions from bm_staff where shop=${id} and id=${s.staff}`
  check(member,"Compte indisponible.")
  check(a==='read'||(['myprofile','leaveapply'].includes(a)&&member.permissions?.[a]===true)||(member.can_track&&['job','phase'].includes(a)&&member.permissions?.[a]===true),"Accès non autorisé.")
  if(a==='myprofile'){await sql`update bm_staff set full_name=${str(b.full_name)} where shop=${id} and id=${s.staff}`;return reply({ok:true})}
 }
 if(a==='contractstaff'){
  check(!s.staff&&['CDI','CDD','Stage','Prestation'].includes(b.kind)&&['CDF','USD'].includes(b.currency))
  const valid=day=>typeof day==='string'&&/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(day)&&Number.isFinite(Date.parse(day))&&new Date(day).toISOString().slice(0,10)===day
  check(valid(b.start_day)&&(!b.end_day||(valid(b.end_day)&&b.end_day>=b.start_day))&&(b.kind!=='CDD'||b.end_day))
  const [m]=await sql`insert into bm_contract(shop,staff,kind,start_day,end_day,salary,currency) select ${id},id,${b.kind},${b.start_day},${b.end_day||null},${num(b.salary)},${b.currency} from bm_staff where shop=${id} and id=${num(b.member,1)} returning id`
  check(m,'Travailleur introuvable');return reply({ok:true})
 }
 if(a==='leaveapply'){
  check(s.staff&&typeof b.start_day==='string'&&typeof b.end_day==='string')
  for(const day of [b.start_day,b.end_day])check(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(day)&&Number.isFinite(Date.parse(day))&&new Date(day).toISOString().slice(0,10)===day)
  check(b.start_day<=b.end_day)
  await sql`insert into bm_leave(shop,staff,start_day,end_day,reason) values(${id},${s.staff},${b.start_day},${b.end_day},${str(b.reason)})`
  return reply({ok:true})
 }
 if(a==='leavedecide'){
  check(!s.staff&&['Accepté','Refusé'].includes(b.status))
  const [p]=await sql`update bm_leave set status=${b.status} where shop=${id} and id=${num(b.leave,1)} and status='En attente' returning id`
  check(p,'Demande introuvable ou déjà traitée');return reply({ok:true})
 }
 if(a==='attendance'){
  check(!s.staff&&['arrive','depart'].includes(b.kind));const member=num(b.member,1)
  const [m]=await sql`select id from bm_staff where shop=${id} and id=${member} and enabled`;check(m,'Compte indisponible')
  const rows=b.kind==='arrive'?await sql`insert into bm_attendance(shop,staff,day) values(${id},${member},(now() at time zone 'Africa/Kinshasa')::date) on conflict do nothing returning staff`:await sql`update bm_attendance set departure=now() where shop=${id} and staff=${member} and day=(now() at time zone 'Africa/Kinshasa')::date and departure is null returning staff`
  check(rows.length,'Pointage déjà enregistré ou arrivée manquante');return reply({ok:true})
 }
 if(a==='staffphoto'){
  check(!s.staff&&typeof b.photo==='string'&&b.photo.length<=48000&&(!b.photo||b.photo.startsWith('data:image/jpeg;base64,/9j/')))
  const [m]=await sql`update bm_staff set photo=${b.photo} where shop=${id} and id=${num(b.member,1)} returning id`
  check(m,'Compte introuvable');return reply({ok:true})
 }
 if(a==='staffstatus'){
  check(!s.staff&&typeof b.enabled==='boolean')
  await sql.begin(async q=>{const [m]=await q`update bm_staff set enabled=${b.enabled} where shop=${id} and id=${num(b.member,1)} returning id`;check(m,'Compte introuvable');if(!b.enabled)await q`delete from sessions where shop=${id} and staff=${m.id}`})
  return reply({ok:true})
 }
 if(a==='paystaff'){
  check(!s.staff&&typeof b.month==='string'&&/^[0-9]{4}-(0[1-9]|1[0-2])$/.test(b.month)&&['CDF','USD'].includes(b.currency))
  const member=num(b.member,1),base=num(b.base_amount),bonus=num(b.bonus),advance=num(b.advance),deduction=num(b.deduction),amount=num(base+bonus-advance-deduction)
  const [saved]=await sql`insert into bm_payroll(shop,staff,month,amount,currency,note,base_amount,bonus,advance,deduction) select ${id},id,${b.month},${amount},${b.currency},${str(b.note)},${base},${bonus},${advance},${deduction} from bm_staff where shop=${id} and id=${member} on conflict do nothing returning staff`
  check(saved,'Travailleur introuvable ou paiement mensuel déjà enregistré.')
  return reply({ok:true})
 }
 if(a==='editstaff'){
  check(!s.staff&&typeof b.can_track==='boolean')
  const [member]=await sql`update bm_staff set full_name=${str(b.full_name)},role_name=${str(b.role_name)},can_track=${b.can_track},permissions=${JSON.stringify(Object.fromEntries(['job','phase','myprofile','leaveapply'].map(k=>[k,b['perm_'+k]===true])))}::jsonb where shop=${id} and id=${num(b.member,1)} returning id`
  check(member,"Collaborateur introuvable.")
  return reply({ok:true})
 }
 if(a==='overview'){
  check(admin,"Accès réservé.")
  return reply(await sql`select id,data::jsonb->>'name' as name,data::jsonb->>'activity' as activity,jsonb_array_length(data::jsonb->'sites') as sites from shops order by id`)
 }
 if(a==='invite'){
  throttle('staff:'+id,20)
  const login=str(b.login).toLowerCase()
  check(/^[a-z0-9_.-]{3,32}$/.test(login)&&typeof b.password==='string'&&b.password.length>=12&&b.password.length<=120,"Identifiant ou mot de passe invalide.")
  const pass=await Bun.password.hash(b.password,{algorithm:"argon2id",memoryCost:19456,timeCost:3})
  const [member]=await sql`insert into bm_staff(shop,login,pass,full_name,role_name) values(${id},${login},${pass},${b.full_name?str(b.full_name):''},${b.role_name?str(b.role_name):''}) on conflict do nothing returning id`
  check(member,"Cet identifiant existe déjà.")
  return reply({ok:true})
 }
 if(a==='revoke'){
  const member=num(b.member,1)
  check(!(await sql`select 1 from bm_contract where shop=${id} and staff=${member} limit 1`).length,'Historique contractuel existant : suspendez le compte.')
  check(!(await sql`select 1 from bm_leave where shop=${id} and staff=${member} limit 1`).length,'Historique de congés existant : suspendez le compte.')
  check(!(await sql`select 1 from bm_attendance where shop=${id} and staff=${member} limit 1`).length,'Historique de pointage existant : suspendez le compte.')
  check(!(await sql`select 1 from bm_payroll where shop=${id} and staff=${member} limit 1`).length,'Ce compte possède un historique salarial et ne peut pas être supprimé.')
  await sql`delete from bm_staff where shop=${id} and id=${member}`
  return reply({ok:true})
 }
 if(['partner','invoice','invoicepay'].includes(a)){
  check(!s.staff,'Accès réservé au responsable.')
  if(a==='partner'){
   check(['customer','supplier'].includes(b.kind),'Type de tiers invalide.')
   const name=str(b.name),phone=typeof b.phone==='string'?b.phone.trim().slice(0,40):'',email=typeof b.email==='string'?b.email.trim().slice(0,120):'',address=typeof b.address==='string'?b.address.trim().slice(0,160):'',tax=typeof b.tax_ref==='string'?b.tax_ref.trim().slice(0,80):''
   const [saved]=await sql`insert into bm_partners(shop,kind,name,phone,email,address,tax_ref) values(${id},${b.kind},${name},${phone},${email},${address},${tax}) returning id`
   return reply({ok:true,id:saved.id})
  }
  if(a==='invoice'){
   check(['receivable','payable'].includes(b.kind),'Nature de facture invalide.')
   const [shopCurrency]=await sql`select data::jsonb->>'currency' as currency from shops where id=${id}`
   check(b.currency===shopCurrency.currency,'La facture doit utiliser la devise de l’entreprise.')
   const amount=Number(b.amount);check(Number.isSafeInteger(amount)&&amount>0&&amount<=9000000000000000,'Montant invalide.')
   const valid=day=>typeof day==='string'&&/^\\d{4}-\\d{2}-\\d{2}$/.test(day)&&Number.isFinite(Date.parse(day))&&new Date(day).toISOString().slice(0,10)===day
   check(valid(b.issue_date)&&(!b.due_date||valid(b.due_date))&&(!b.due_date||b.due_date>=b.issue_date),'Dates de facture invalides.')
   const [saved]=await sql`insert into bm_documents(shop,partner_id,kind,number,issue_date,due_date,currency,amount,note)
    select ${id},p.id,${b.kind},${str(b.number)},${b.issue_date},${b.due_date||null},${b.currency},${amount},${typeof b.note==='string'?b.note.trim().slice(0,240):''}
    from bm_partners p where p.shop=${id} and p.id=${num(b.partner,1)} and p.kind=${b.kind==='receivable'?'customer':'supplier'} returning id`
   check(saved,'Tiers introuvable ou numéro de facture déjà utilisé.')
   return reply({ok:true,id:saved.id})
  }
  const amount=Number(b.amount);check(Number.isSafeInteger(amount)&&amount>0&&amount<=9000000000000000,'Montant invalide.')
  check(['Espèces','Mobile Money','Carte','Virement'].includes(b.method),'Mode de paiement invalide.')
  const ref=str(b.ref),note=typeof b.note==='string'?b.note.trim().slice(0,240):''
  const result=await sql.begin(async q=>{
   const [shopRow]=await q`select data from shops where id=${id} for update`
   const shopData=JSON.parse(shopRow.data),site=num(b.site)
   check(shopData.sites[site],'Point de vente invalide.')
   const [previous]=await q`select id from bm_document_payments where shop=${id} and ref=${ref}`
   if(previous)return {id:previous.id,duplicate:true}
   const [doc]=await q`select d.id,d.kind,d.number,d.amount,d.currency,p.name as partner_name
    from bm_documents d join bm_partners p on p.id=d.partner_id and p.shop=d.shop
    where d.shop=${id} and d.id=${num(b.document,1)} for update of d`
   check(doc,'Facture introuvable.')
   const [paid]=await q`select coalesce(sum(amount),0)::text as total from bm_document_payments where shop=${id} and document_id=${doc.id}`
   const remaining=BigInt(doc.amount)-BigInt(paid.total)
   check(BigInt(amount)<=remaining,'Le règlement dépasse le solde restant.')
   const [payment]=await q`insert into bm_document_payments(shop,document_id,ref,amount,method,note) values(${id},${doc.id},${ref},${amount},${b.method},${note}) returning id`
   const cashAction=doc.kind==='receivable'?'cashin':'expense'
   const entry={a:cashAction,site,date:Date.now(),lines:[{name:(doc.kind==='receivable'?'Règlement facture client ':'Règlement facture fournisseur ')+doc.number,qty:1,price:amount}],total:amount,margin:0,category:doc.kind==='receivable'?'Règlement client':'Règlement fournisseur',note:b.method,description:(doc.partner_name+' · '+doc.number+(note?' · '+note:'' )).slice(0,240),invoice_id:doc.id,operator_name:'Responsable'}
   const [ledgerRow]=await q`insert into ledger(shop,ref,entry) values(${id},${ref},${JSON.stringify(entry)}) returning seq`
   return {id:payment.id,seq:ledgerRow.seq,duplicate:false}
  })
  return reply({ok:true,...result})
 }
 if(a==='read'){
  const [row]=await sql`select email,data from shops where id=${id}`
  const history=s.staff?[]:await sql`select seq,entry from ledger where shop=${id} order by seq desc limit 500`
  const totals=s.staff?[]:await sql`select (entry::jsonb->>'site')::int as site,
  to_char(to_timestamp((entry::jsonb->>'date')::double precision/1000) at time zone 'Africa/Kinshasa','DD/MM/YYYY') as day,
  sum((entry::jsonb->>'total')::numeric)::float8 as total,
  sum((entry::jsonb->>'margin')::numeric)::float8 as margin,count(*)::int as tickets
  from ledger where shop=${id} and entry::jsonb->>'a'='sale' group by 1,2`
  const finance=s.staff?[]:await sql`select (entry::jsonb->>'site')::int as site,
  to_char(to_timestamp((entry::jsonb->>'date')::double precision/1000) at time zone 'Africa/Kinshasa','YYYY-MM') as month,
  coalesce(nullif(entry::jsonb->>'note',''),'Non précisé') as payment_method,
  sum((entry::jsonb->>'total')::numeric)::text as revenue_cents,
  sum((entry::jsonb->>'total')::numeric-(entry::jsonb->>'margin')::numeric)::text as cost_cents,
  sum((entry::jsonb->>'margin')::numeric)::text as gross_margin_cents,
  count(*)::int as tickets
  from ledger where shop=${id} and entry::jsonb->>'a'='sale'
  group by 1,2,3 order by 2 desc,1,3`
  const cashflow=s.staff?[]:await sql`select (entry::jsonb->>'site')::int as site,
  to_char(to_timestamp((entry::jsonb->>'date')::double precision/1000) at time zone 'Africa/Kinshasa','YYYY-MM') as month,
  coalesce(nullif(entry::jsonb->>'note',''),'Non précisé') as payment_method,
  sum(case when entry::jsonb->>'a' in ('sale','cashin') then (entry::jsonb->>'total')::numeric else 0 end)::text as inflow_cents,
  sum(case when entry::jsonb->>'a'='expense' then (entry::jsonb->>'total')::numeric else 0 end)::text as outflow_cents,
  count(*)::int as entries
  from ledger where shop=${id} and entry::jsonb->>'a' in ('sale','cashin','expense')
  group by 1,2,3 order by 2 desc,1,3`
  const expenseanalysis=s.staff?[]:await sql`select
  (entry::jsonb->>'site')::int as site,
  to_char(to_timestamp((entry::jsonb->>'date')::double precision/1000) at time zone 'Africa/Kinshasa','YYYY-MM') as month,
  coalesce(nullif(entry::jsonb->>'category',''),'Non classée') as category,
  coalesce(nullif(entry::jsonb->>'note',''),'Non précisé') as payment_method,
  sum((entry::jsonb->>'total')::numeric)::text as amount_cents,
  count(*)::int as entries
  from ledger where shop=${id} and entry::jsonb->>'a'='expense'
  group by 1,2,3,4 order by 2 desc,1,3`
  const payrollanalysis=s.staff?[]:await sql`select month,currency,
  sum(amount)::text as amount_cents,count(*)::int as payments
  from bm_payroll where shop=${id}
  group by month,currency order by month desc,currency`
  const partners=s.staff?[]:await sql`select id,kind,name,phone,email,address,tax_ref from bm_partners where shop=${id} order by kind,name`
  const documents=s.staff?[]:await sql`select d.id,d.partner_id,p.kind as partner_kind,p.name as partner_name,d.kind,d.number,
   to_char(d.issue_date,'YYYY-MM-DD') as issue_date,to_char(d.due_date,'YYYY-MM-DD') as due_date,
   d.currency,d.amount::text as amount_cents,d.note,
   coalesce(sum(pay.amount),0)::text as paid_cents,
   (d.amount-coalesce(sum(pay.amount),0))::text as balance_cents,
   case when d.amount<=coalesce(sum(pay.amount),0) then 'Soldée'
    when d.due_date<current_date then 'En retard' else 'En cours' end as status
   from bm_documents d join bm_partners p on p.id=d.partner_id and p.shop=d.shop
   left join bm_document_payments pay on pay.shop=d.shop and pay.document_id=d.id
   where d.shop=${id} group by d.id,p.name,p.kind order by d.created desc`
  const documentpayments=s.staff?[]:await sql`select pay.id,pay.document_id,pay.amount::text as amount_cents,pay.method,pay.note,
   to_char(pay.paid_at at time zone 'Africa/Kinshasa','DD/MM/YYYY HH24:MI') as paid_at,d.number,p.name as partner_name
   from bm_document_payments pay join bm_documents d on d.id=pay.document_id and d.shop=pay.shop
   join bm_partners p on p.id=d.partner_id and p.shop=d.shop
   where pay.shop=${id} order by pay.paid_at desc limit 300`
  const cashaccounts=s.staff?[]:await sql`select
  o.seq as opening_seq,
  (o.entry::jsonb->>'site')::int as site,
  o.entry::jsonb->>'note' as payment_method,
  (o.entry::jsonb->>'total')::text as opening_cents,
  coalesce(sum(case
    when m.entry::jsonb->>'a' in ('sale','cashin') then (m.entry::jsonb->>'total')::numeric
    when m.entry::jsonb->>'a'='expense' then -(m.entry::jsonb->>'total')::numeric
    else 0 end),0)::text as movements_cents,
  ((o.entry::jsonb->>'total')::numeric+coalesce(sum(case
    when m.entry::jsonb->>'a' in ('sale','cashin') then (m.entry::jsonb->>'total')::numeric
    when m.entry::jsonb->>'a'='expense' then -(m.entry::jsonb->>'total')::numeric
    else 0 end),0))::text as balance_cents,
  r.actual_cents,r.expected_cents,r.difference_cents,r.reconciled_at
  from ledger o
  left join ledger m on m.shop=o.shop and m.seq>o.seq
    and (m.entry::jsonb->>'site')::int=(o.entry::jsonb->>'site')::int
    and m.entry::jsonb->>'note'=o.entry::jsonb->>'note'
    and m.entry::jsonb->>'a' in ('sale','cashin','expense')
  left join lateral (
    select (entry::jsonb->>'total')::text as actual_cents,
      entry::jsonb->>'expected' as expected_cents,
      entry::jsonb->>'difference' as difference_cents,
      to_char(to_timestamp((entry::jsonb->>'date')::double precision/1000) at time zone 'Africa/Kinshasa','DD/MM/YYYY HH24:MI') as reconciled_at
    from ledger r where r.shop=o.shop and r.seq>o.seq
      and r.entry::jsonb->>'a'='cashreconcile'
      and (r.entry::jsonb->>'site')::int=(o.entry::jsonb->>'site')::int
      and r.entry::jsonb->>'note'=o.entry::jsonb->>'note'
    order by r.seq desc limit 1
  ) r on true
  where o.shop=${id} and o.entry::jsonb->>'a'='cashopening'
  group by o.shop,o.seq,o.entry,r.actual_cents,r.expected_cents,r.difference_cents,r.reconciled_at
  order by 2,3`
  const jobs=await sql`select id,site,subject,party,due,phase,detail from (
    select *,row_number() over(partition by site,phase order by updated desc,id desc) as pos from bm_jobs where shop=${id}
    ) ranked where phase<2 or pos<=30 order by due,id`
  const data=JSON.parse(row.data)
  if(s.staff){
   const {name,activity,logo,sites,tone,custom,tracking=true}=data
   const [profile]=await sql`select id,shop as shop_id,login,full_name,role_name,can_track,permissions,photo from bm_staff where shop=${id} and id=${s.staff}`
   const payments=await sql`select month,amount::float8 as amount,currency,note,base_amount::float8 as base_amount,bonus::float8 as bonus,advance::float8 as advance,deduction::float8 as deduction from bm_payroll where shop=${id} and staff=${s.staff} order by month desc`
   const leaves=await sql`select id,start_day::text as start_day,end_day::text as end_day,reason,status from bm_leave where shop=${id} and staff=${s.staff} order by id desc`
   const contracts=await sql`select id,kind,start_day::text as start_day,end_day::text as end_day,salary::float8 as salary,currency from bm_contract where shop=${id} and staff=${s.staff} order by start_day desc`
   return reply({name,activity,logo,sites,tone,custom,tracking:tracking&&profile.can_track,profile,payments,leaves,contracts,staff:true,jobs:tracking&&profile.can_track?jobs:[],history:[]})
  }
  const team=await sql`select m.id,m.login,m.full_name,m.role_name,m.can_track,m.permissions,m.enabled,m.photo,exists(select 1 from sessions v where v.staff=m.id and v.shop=m.shop and v.expiry>now() and v.last_seen>now()-interval '2 minutes') as online from bm_staff m where m.shop=${id} order by m.login`
  const payments=await sql`select staff,month,amount::float8 as amount,currency,note,base_amount::float8 as base_amount,bonus::float8 as bonus,advance::float8 as advance,deduction::float8 as deduction from bm_payroll where shop=${id} order by month desc`
  const attendance=await sql`select staff,day::text as day,to_char(arrival at time zone 'Africa/Kinshasa','HH24:MI') as arrival,to_char(departure at time zone 'Africa/Kinshasa','HH24:MI') as departure from bm_attendance where shop=${id} and day>=current_date-31 order by day desc`
  const leaves=await sql`select id,staff,start_day::text as start_day,end_day::text as end_day,reason,status from bm_leave where shop=${id} order by id desc`
  const contracts=await sql`select id,staff,kind,start_day::text as start_day,end_day::text as end_day,salary::float8 as salary,currency from bm_contract where shop=${id} order by start_day desc`
  for(const m of team){m.contracts=contracts.filter(p=>p.staff===m.id);m.leaves=leaves.filter(p=>p.staff===m.id);m.payments=payments.filter(p=>p.staff===m.id);m.attendance=attendance.filter(p=>p.staff===m.id)}
  return reply({tracking:true,...data,team,admin,shopId:id,jobs,totals,finance,cashflow,expenseanalysis,payrollanalysis,cashaccounts,partners,documents,documentpayments,email:row.email,history:history.map(x=>({...JSON.parse(x.entry),seq:x.seq}))})
 }
 return sql.begin(async q=>{
  const [row]=await q`select data from shops where id=${id} for update`
  if(s.staff)check((await q`select id from bm_staff where id=${s.staff} and shop=${id} for share`).length)
  const d=JSON.parse(row.data),site=num(b.site)
  check(d.sites[site])
  let seq=null
  if(a==='cashopening'||a==='cashreconcile'){
   check(!s.staff,'Accès réservé au responsable.')
   const method=str(b.note)
   check(['Espèces','Mobile Money','Carte','Virement'].includes(method),'Mode de paiement invalide.')
   const ref=str(b.ref)
   const [previous]=await q`select seq from ledger where shop=${id} and ref=${ref}`
   if(previous)return reply({ok:true,seq:previous.seq})
   let e={a,site,date:Date.now(),lines:[],total:0,margin:0,note:method,cash_register:String(site+1).padStart(3,'0'),operator_id:null,operator_name:d.identity?.manager||'Responsable de l’entreprise'}
   if(a==='cashopening'){
    const amount=num(b.amount,0)
    const [existing]=await q`select seq from ledger where shop=${id} and entry::jsonb->>'a'='cashopening' and (entry::jsonb->>'site')::int=${site} and entry::jsonb->>'note'=${method} limit 1`
    check(!existing,'Le solde initial de ce mode de paiement est déjà défini.')
    e.total=amount;e.lines.push({name:'Solde initial',qty:1,price:amount})
   }else{
    const [opening]=await q`select seq,(entry::jsonb->>'total')::text as opening_cents from ledger where shop=${id} and entry::jsonb->>'a'='cashopening' and (entry::jsonb->>'site')::int=${site} and entry::jsonb->>'note'=${method} order by seq limit 1`
    check(opening,'Définissez d’abord le solde initial de ce mode de paiement.')
    const [movement]=await q`select coalesce(sum(case when entry::jsonb->>'a' in ('sale','cashin') then (entry::jsonb->>'total')::numeric when entry::jsonb->>'a'='expense' then -(entry::jsonb->>'total')::numeric else 0 end),0)::text as amount from ledger where shop=${id} and seq>${opening.seq} and (entry::jsonb->>'site')::int=${site} and entry::jsonb->>'note'=${method} and entry::jsonb->>'a' in ('sale','cashin','expense')`
    const expected=BigInt(opening.opening_cents)+BigInt(movement.amount)
    const actual=BigInt(num(b.amount,0))
    e.total=Number(actual);e.expected=expected.toString();e.difference=(actual-expected).toString()
    e.lines.push({name:'Solde physique compté',qty:1,price:Number(actual)})
   }
   seq=(await q`insert into ledger(shop,ref,entry) values(${id},${ref},${JSON.stringify(e)}) returning seq`)[0].seq
   return reply({ok:true,seq})
  }
  if(a==='job'||a==='phase'){
   check(d.tracking!==false)
   if(a==='job'){
    const due=str(b.due)
    check(/^\d{4}-\d{2}-\d{2}$/.test(due)&&Number.isFinite(Date.parse(due))&&new Date(due).toISOString().slice(0,10)===due,'Échéance invalide')
    await q`insert into bm_jobs(shop,site,ref,subject,party,due,detail) values(${id},${site},${str(b.ref)},${str(b.subject)},${str(b.party)},${due},${d.custom&&b.extra?.trim()?d.custom+" · "+str(b.extra):null}) on conflict(shop,ref) do nothing`
   }else{
    const from=num(b.phase),to=num(b.target)
    check(from<=2&&to<=2&&Math.abs(from-to)===1)
    const [changed]=await q`update bm_jobs set phase=${to},updated=now() where shop=${id} and site=${site} and id=${num(b.id,1)} and phase=${from} returning id`
    check(changed,'Fiche modifiée ou introuvable. Actualisez la page.')
   }
   return reply({ok:true})
  }
  if(a==='site'){
   const name=str(b.name)
   check(!d.sites.includes(name),"Ce site existe déjà.")
   d.sites.push(name)
  }else if(a==='settings'){
   if(b.tone!==undefined){
    check(['Indigo','Océan','Émeraude','Prune','Terre'].includes(b.tone))
    check(typeof b.logo==='string'&&b.logo.length<=48000&&(!b.logo||/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+=*$/.test(b.logo)))
    check(typeof b.custom==='string'&&b.custom.length<=40)
    d.logo=b.logo;d.tone=b.tone;d.custom=b.custom.trim();const identity={...(d.identity||{})};for(const k of ["address","phone","official_email","rccm","national_id","tax_id","manager","manager_role","extra"]){const v=b['identity_'+k];if(v!==undefined){check(typeof v==='string'&&v.length<=160);identity[k]=v.trim()}}for(const k of ['signature','stamp']){const v=b['identity_'+k];if(v!==undefined){check(typeof v==='string'&&v.length<=48000&&(!v||/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+=*$/.test(v)));identity[k]=v}}d.identity=identity
   }
   if(typeof b.tracking==='boolean')d.tracking=b.tracking
   d.name=str(b.name);d.reports=!!b.reports;d.alerts=!!b.alerts
  }else{
   const ref=str(b.ref)
   const [previous]=await q`select seq from ledger where shop=${id} and ref=${ref}`
   if(previous)return reply({ok:true,seq:previous.seq})
   const [operator]=s.staff?await q`select id,full_name,login from bm_staff where shop=${id} and id=${s.staff}`:[];let e={a,site,date:Date.now(),lines:[],total:0,margin:0,cash_register:String(site+1).padStart(3,'0'),operator_id:operator?.id||null,operator_name:operator?(operator.full_name||operator.login):(d.identity?.manager||'Responsable de l’entreprise')}
   if(a==='product'){
    const p=product(b,site)
    check(!d.products.some(x=>x.name.toLowerCase()===p.name.toLowerCase()),"Produit déjà enregistré.")
    d.products.push(p);e.lines.push({name:p.name,qty:b.qty})
   }else if(a==='expense'||a==='cashin'){
    const amount=num(b.amount,1),category=str(b.category),method=str(b.note)
    check(Number.isSafeInteger(amount)&&amount>0&&amount<=9000000000000000,'Montant invalide.')
    check(category.length>0&&category.length<=80&&method.length>0&&method.length<=40,'Catégorie et mode de paiement obligatoires.')
    e.total=amount;e.margin=0;e.category=category;e.note=method;e.description=typeof b.description==='string'?b.description.trim().slice(0,240):''
    e.lines.push({name:category,qty:1,price:amount})
   }else{
    check(['sale','in','transfer','count'].includes(a)&&Array.isArray(b.lines)&&b.lines.length>0&&b.lines.length<=100)
    e.note=str(b.note)
    for(const line of b.lines){
     const p=d.products[num(line.i)],n=num(line.qty,a==='count'?0:1)
     check(p&&p.price===line.price,"Actualisez la liste des articles.")
     const old=p.stock[site]||0
     if(a==='count')check(old===line.old,"Le stock a changé. Recommencez le comptage.")
     const qty=a==='count'?n:a==='in'?old+n:old-n
     check(qty>=0,"Stock insuffisant. Actualisez votre caisse.")
     p.stock[site]=num(qty)
     if(a==='transfer'){
      e.to=num(b.to);check(d.sites[e.to]&&e.to!==site,"Choisissez un autre site.")
      p.stock[e.to]=num((p.stock[e.to]||0)+n)
     }
     e.lines.push({name:p.name,qty:n,price:p.price,old})
     if(a==='sale'){e.total+=p.price*n;e.margin+=(p.price-p.cost)*n}
    }
   }
   check(Number.isSafeInteger(e.total)&&Number.isSafeInteger(e.margin))
   seq=(await q`insert into ledger(shop,ref,entry) values(${id},${ref},${JSON.stringify(e)}) returning seq`)[0].seq
  }
  await q`update shops set data=${JSON.stringify(d)} where id=${id}`
  return reply({ok:true,seq})
 })
}
Bun.serve({port:Number(Bun.env.PORT||8080),maxRequestBodySize:262144,async fetch(req){
 try{
  const u=new URL(req.url)
  if(u.pathname==='/health'){await sql`select 1`;return reply({ok:true})}
  if(u.pathname==='/api'&&req.method==='POST'&&req.headers.get('content-type')==='application/json'&&req.headers.get('origin')==='https://'+req.headers.get('host'))return await api(req)
  if(req.method==='GET'&&['/','/app.js'].includes(u.pathname))return new Response(u.pathname==='/'?html:js,{headers:{...headers,'Content-Type':(u.pathname==='/'?'text/html':'application/javascript')+'; charset=utf-8'}})
  return new Response(null,{status:404})
 }catch(e){if(e.cause===400)return reply({error:e.message},400);console.error(e.code||e.name);return reply({error:"Opération interrompue. Vérifiez le journal avant de recommencer."},500)}
}})
