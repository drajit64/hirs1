// SMART Medical Library & HRIS — zero-dependency server (Node >= 22.5): HTTP + SQLite + scrypt auth
const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const {DatabaseSync}=require('node:sqlite');
const PORT=process.env.PORT||3000, PUB=path.join(__dirname,'public');
const DATA=process.env.DATA_DIR||path.join(__dirname,'data');
fs.mkdirSync(DATA,{recursive:true});
const db=new DatabaseSync(path.join(DATA,'hris.db'));
db.exec(`PRAGMA journal_mode=WAL;
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY,name TEXT,email TEXT UNIQUE,hash TEXT,salt TEXT,org TEXT,role TEXT,created TEXT);
CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,user_id INTEGER,exp INTEGER);
CREATE TABLE IF NOT EXISTS proposals(id INTEGER PRIMARY KEY,ref TEXT UNIQUE,title TEXT,type TEXT,org TEXT,owner INTEGER,pi TEXT,status TEXT,next TEXT,events TEXT,created TEXT);
CREATE TABLE IF NOT EXISTS tickets(id INTEGER PRIMARY KEY,ref TEXT UNIQUE,owner INTEGER,kind TEXT,priority TEXT,service TEXT,details TEXT,status TEXT,created TEXT);
CREATE TABLE IF NOT EXISTS events(id INTEGER PRIMARY KEY,title TEXT,type TEXT,org TEXT,start TEXT,end TEXT,venue TEXT,capacity INTEGER,description TEXT,owner INTEGER);
CREATE TABLE IF NOT EXISTS regs(id INTEGER PRIMARY KEY,event_id INTEGER,user_id INTEGER,token TEXT UNIQUE,attended INTEGER DEFAULT 0,created TEXT,UNIQUE(event_id,user_id));
CREATE TABLE IF NOT EXISTS abstracts(id INTEGER PRIMARY KEY,event_id INTEGER,user_id INTEGER,title TEXT,author TEXT,keywords TEXT,body TEXT,status TEXT DEFAULT 'Received',created TEXT);
CREATE TABLE IF NOT EXISTS institutions(id INTEGER PRIMARY KEY,name TEXT,type TEXT,officer TEXT,email TEXT,workspace TEXT,purpose TEXT,status TEXT DEFAULT 'Pending verification',created TEXT);
CREATE TABLE IF NOT EXISTS audit(id INTEGER PRIMARY KEY,at TEXT,user_id INTEGER,action TEXT,detail TEXT);`);
try{db.exec('ALTER TABLE users ADD COLUMN profile TEXT')}catch(e){}
const now=()=>new Date().toISOString(), rid=p=>p+'-'+crypto.randomBytes(3).toString('hex').toUpperCase();
const STAFF=['institution','governance','funding','monitoring','ethics','admin'];
const SELF_ROLES=['library','researcher','institution','funding','monitoring','ethics','clinical','infrastructure','data','partner','cmrems'];
const hashPw=(pw,salt)=>crypto.scryptSync(pw,salt,64).toString('hex');
const audit=(u,a,d='')=>db.prepare('INSERT INTO audit(at,user_id,action,detail) VALUES(?,?,?,?)').run(now(),u?.id||null,a,String(d).slice(0,300));
// seed demo data once
if(!db.prepare('SELECT 1 FROM proposals').get()){
 const ins=db.prepare('INSERT INTO proposals(ref,title,type,org,owner,pi,status,next,events,created) VALUES(?,?,?,?,?,?,?,?,?,?)');
 [['Biomedical literature access and research capacity mapping','Institutional research project','Institutional review'],['Evidence synthesis support for public health research','Evidence synthesis','Ethics review'],['Institutional repository and research output discovery pilot','Digital library project','Funding review']].forEach((p,i)=>ins.run('HRIS-PR-'+(1001+i),p[0],p[1],'Sample Medical College',null,'Sample Researcher',p[2],'Assigned officer to complete next review step',JSON.stringify([[now().slice(0,10),'Sample record created','System']]),now()));
}
const json=(res,code,obj,extra={})=>{res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store',...extra});res.end(JSON.stringify(obj));};
const body=req=>new Promise((ok,no)=>{let b='';req.on('data',c=>{b+=c;if(b.length>2e5){no(new Error('too large'));req.destroy();}});req.on('end',()=>{try{ok(b?JSON.parse(b):{})}catch(e){no(e)}});});
const cookie=req=>Object.fromEntries((req.headers.cookie||'').split(';').filter(Boolean).map(c=>{const i=c.indexOf('=');return[c.slice(0,i).trim(),decodeURIComponent(c.slice(i+1))]}));
const user=req=>{const t=cookie(req).sid;if(!t)return null;const s=db.prepare('SELECT * FROM sessions WHERE token=? AND exp>?').get(t,Date.now());return s?db.prepare('SELECT id,name,email,org,role FROM users WHERE id=?').get(s.user_id):null;};
const startSession=(res,u)=>{const t=crypto.randomBytes(32).toString('hex'),exp=Date.now()+7*864e5;db.prepare('INSERT INTO sessions VALUES(?,?,?)').run(t,u.id,exp);return {'Set-Cookie':`sid=${t}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${7*86400}${process.env.NODE_ENV==='production'?'; Secure':''}`};};
const tries=new Map(); // naive login rate limit
const limited=ip=>{const a=(tries.get(ip)||[]).filter(t=>Date.now()-t<9e5);tries.set(ip,a);return a.length>=10;};
const str=(v,n=200)=>String(v??'').trim().slice(0,n);
const parseP=r=>({...r,events:JSON.parse(r.events||'[]')});

const api={
 'POST /api/register':async(req,res)=>{const b=await body(req);const name=str(b.name,100),email=str(b.email,120).toLowerCase(),org=str(b.org,150),pw=String(b.password||'');
  let role=str(b.role,30);
  if(!name||!org||!/^\S+@\S+\.\S+$/.test(email))return json(res,400,{error:'Name, organisation and a valid email are required.'});
  if(pw.length<8)return json(res,400,{error:'Password must be at least 8 characters.'});
  if(db.prepare('SELECT 1 FROM users WHERE email=?').get(email))return json(res,409,{error:'An account with this email already exists.'});
  const first=!db.prepare('SELECT 1 FROM users').get(); // first account becomes system administrator
  if(first)role='admin'; else if(!SELF_ROLES.includes(role))role='researcher';
  const salt=crypto.randomBytes(16).toString('hex');
  const r=db.prepare('INSERT INTO users(name,email,hash,salt,org,role,created) VALUES(?,?,?,?,?,?,?)').run(name,email,hashPw(pw,salt),salt,org,role,now());
  const u={id:Number(r.lastInsertRowid),name,email,org,role};audit(u,'register',role);
  json(res,201,{user:u},startSession(res,u));},
 'POST /api/login':async(req,res)=>{const ip=req.socket.remoteAddress;if(limited(ip))return json(res,429,{error:'Too many attempts. Try again later.'});
  const b=await body(req),row=db.prepare('SELECT * FROM users WHERE email=?').get(str(b.email,120).toLowerCase());
  const ok=row&&crypto.timingSafeEqual(Buffer.from(hashPw(String(b.password||''),row.salt),'hex'),Buffer.from(row.hash,'hex'));
  if(!ok){tries.get(ip).push(Date.now());return json(res,401,{error:'Incorrect email or password.'});}
  const u={id:row.id,name:row.name,email:row.email,org:row.org,role:row.role};audit(u,'login');json(res,200,{user:u},startSession(res,u));},
 'POST /api/logout':async(req,res)=>{const t=cookie(req).sid;if(t)db.prepare('DELETE FROM sessions WHERE token=?').run(t);json(res,200,{ok:true},{'Set-Cookie':'sid=; Max-Age=0; Path=/'});},
 'GET /api/me':async(req,res)=>json(res,200,{user:user(req)}),
 'GET /api/stats':async(req,res)=>{const c=(t,w='')=>db.prepare(`SELECT COUNT(*) n FROM ${t} ${w}`).get().n;
  const by=db.prepare('SELECT status k,COUNT(*) n FROM proposals GROUP BY status').all();
  json(res,200,{users:c('users'),proposals:c('proposals'),tickets:c('tickets'),events:c('events'),institutions:c('institutions'),regs:c('regs'),abstracts:c('abstracts'),proposalsByStatus:by,ticketsByStatus:db.prepare('SELECT status k,COUNT(*) n FROM tickets GROUP BY status').all()});},
 'GET /api/proposals':async(req,res,u)=>{if(!u)return json(res,401,{error:'Sign in required.'});
  const rows=STAFF.includes(u.role)?db.prepare('SELECT * FROM proposals ORDER BY id DESC').all():db.prepare('SELECT * FROM proposals WHERE owner=? ORDER BY id DESC').all(u.id);json(res,200,{items:rows.map(parseP)});},
 'POST /api/proposals':async(req,res,u)=>{if(!u)return json(res,401,{error:'Sign in required.'});const b=await body(req);
  if(!str(b.title))return json(res,400,{error:'Title is required.'});
  const ref=rid('HRIS-PR'),ev=[[now().slice(0,10),'Proposal record created',u.name]];
  db.prepare('INSERT INTO proposals(ref,title,type,org,owner,pi,status,next,events,created) VALUES(?,?,?,?,?,?,?,?,?,?)').run(ref,str(b.title,200),str(b.type,80)||'Research proposal',u.org,u.id,u.name,'Draft','Researcher to complete and submit for institutional review',JSON.stringify(ev),now());
  audit(u,'proposal.create',ref);json(res,201,{ref});},
 'POST /api/proposals/status':async(req,res,u)=>{if(!u)return json(res,401,{error:'Sign in required.'});const b=await body(req);
  const p=db.prepare('SELECT * FROM proposals WHERE ref=?').get(str(b.ref));if(!p)return json(res,404,{error:'Not found.'});
  const own=p.owner===u.id;const allowed={Draft:['Submitted'],Submitted:['Institutional review'],'Institutional review':['Ethics review','Revision requested'],'Ethics review':['Funding review','Revision requested'],'Funding review':['Approved','Revision requested'],'Revision requested':['Submitted']};
  const next=str(b.status);if(!(allowed[p.status]||[]).includes(next))return json(res,400,{error:`Cannot move from "${p.status}" to "${next}".`});
  const roleFor={Submitted:own,'Institutional review':own||u.role==='institution','Ethics review':u.role==='institution'||u.role==='admin','Funding review':u.role==='ethics'||u.role==='admin','Approved':u.role==='funding'||u.role==='admin','Revision requested':['institution','ethics','funding','admin'].includes(u.role)};
  if(!roleFor[next]&&u.role!=='admin')return json(res,403,{error:'Your role cannot perform this step.'});
  const ev=JSON.parse(p.events);ev.push([now().slice(0,10),`Status changed to ${next}`+(b.note?` — ${str(b.note,200)}`:''),u.name]);
  db.prepare('UPDATE proposals SET status=?,events=?,next=? WHERE id=?').run(next,JSON.stringify(ev),`Awaiting action after "${next}"`,p.id);audit(u,'proposal.status',p.ref+'→'+next);json(res,200,{ok:true});},
 'GET /api/track':async(req,res,u,url)=>{const ref=str(url.searchParams.get('ref')).toUpperCase();
  const p=db.prepare('SELECT * FROM proposals WHERE ref=?').get(ref);if(p)return json(res,200,{proposal:parseP(p)});
  const t=db.prepare('SELECT * FROM tickets WHERE ref=?').get(ref);
  if(t&&u&&(t.owner===u.id||STAFF.includes(u.role)||u.role==='library'))return json(res,200,{ticket:t});json(res,404,{error:'No record found for that reference.'});},
 'GET /api/tickets':async(req,res,u)=>{if(!u)return json(res,401,{error:'Sign in required.'});
  const all=['library','admin'].includes(u.role);json(res,200,{items:all?db.prepare('SELECT t.*,u.name requester,u.org org FROM tickets t LEFT JOIN users u ON u.id=t.owner ORDER BY t.id DESC').all():db.prepare('SELECT * FROM tickets WHERE owner=? ORDER BY id DESC').all(u.id)});},
 'POST /api/tickets':async(req,res,u)=>{if(!u)return json(res,401,{error:'Sign in required.'});const b=await body(req);
  if(!str(b.details)||!str(b.service))return json(res,400,{error:'Service and details are required.'});
  const ref=rid('HRIS-SR');db.prepare('INSERT INTO tickets(ref,owner,kind,priority,service,details,status,created) VALUES(?,?,?,?,?,?,?,?)').run(ref,u.id,str(b.kind,40),str(b.priority,20)||'Normal',str(b.service,150),str(b.details,2000),'Received',now());
  audit(u,'ticket.create',ref);json(res,201,{ref});},
 'POST /api/tickets/status':async(req,res,u)=>{if(!u||!['library','admin'].includes(u.role))return json(res,403,{error:'Service desk roles only.'});const b=await body(req);
  if(!['Received','In progress','Awaiting requester','Resolved'].includes(b.status))return json(res,400,{error:'Invalid status.'});
  db.prepare('UPDATE tickets SET status=? WHERE ref=?').run(b.status,str(b.ref));audit(u,'ticket.status',b.ref+'→'+b.status);json(res,200,{ok:true});},
 'GET /api/events':async(req,res)=>json(res,200,{items:db.prepare('SELECT e.*,(SELECT COUNT(*) FROM regs r WHERE r.event_id=e.id) registered FROM events e ORDER BY start').all()}),
 'POST /api/events':async(req,res,u)=>{if(!u||!['cmrems','institution','admin'].includes(u.role))return json(res,403,{error:'Only CMREMS, institution or admin roles can create events.'});
  const b=await body(req);if(!str(b.title)||!b.start||!b.end)return json(res,400,{error:'Title, start and end are required.'});
  db.prepare('INSERT INTO events(title,type,org,start,end,venue,capacity,description,owner) VALUES(?,?,?,?,?,?,?,?,?)').run(str(b.title),str(b.type,60),str(b.institution,150)||u.org,str(b.start,30),str(b.end,30),str(b.venue,150),Number(b.capacity)||null,str(b.description,1500),u.id);audit(u,'event.create',b.title);json(res,201,{ok:true});},
 'POST /api/events/register':async(req,res,u)=>{if(!u)return json(res,401,{error:'Sign in to register.'});const b=await body(req);
  const e=db.prepare('SELECT * FROM events WHERE id=?').get(Number(b.eventId));if(!e)return json(res,404,{error:'Event not found.'});
  const n=db.prepare('SELECT COUNT(*) n FROM regs WHERE event_id=?').get(e.id).n;if(e.capacity&&n>=e.capacity)return json(res,409,{error:'Event is full.'});
  const ex=db.prepare('SELECT token FROM regs WHERE event_id=? AND user_id=?').get(e.id,u.id);if(ex)return json(res,200,{token:ex.token,already:true});
  const token='TK-'+crypto.randomBytes(5).toString('hex').toUpperCase();db.prepare('INSERT INTO regs(event_id,user_id,token,created) VALUES(?,?,?,?)').run(e.id,u.id,token,now());json(res,201,{token});},
 'GET /api/my/registrations':async(req,res,u)=>{if(!u)return json(res,401,{error:'Sign in required.'});json(res,200,{items:db.prepare('SELECT r.token,r.attended,e.title,e.start,e.venue FROM regs r JOIN events e ON e.id=r.event_id WHERE r.user_id=? ORDER BY r.id DESC').all(u.id)});},
 'POST /api/events/attend':async(req,res,u)=>{if(!u||!['cmrems','institution','admin'].includes(u.role))return json(res,403,{error:'Event staff only.'});const b=await body(req);
  const r=db.prepare('SELECT r.*,u.name,e.title FROM regs r JOIN users u ON u.id=r.user_id JOIN events e ON e.id=r.event_id WHERE r.token=?').get(str(b.token).toUpperCase());
  if(!r)return json(res,404,{error:'Token not recognised.'});db.prepare('UPDATE regs SET attended=1 WHERE id=?').run(r.id);audit(u,'event.attend',r.token);json(res,200,{name:r.name,event:r.title});},
 'GET /api/abstracts':async(req,res,u)=>{if(!u)return json(res,401,{error:'Sign in required.'});const staff=['cmrems','admin'].includes(u.role);
  json(res,200,{items:staff?db.prepare('SELECT a.*,e.title event FROM abstracts a JOIN events e ON e.id=a.event_id ORDER BY a.id DESC').all():db.prepare('SELECT a.*,e.title event FROM abstracts a JOIN events e ON e.id=a.event_id WHERE a.user_id=? ORDER BY a.id DESC').all(u.id)});},
 'POST /api/abstracts':async(req,res,u)=>{if(!u)return json(res,401,{error:'Sign in required.'});const b=await body(req);
  if(!str(b.title)||!str(b.abstract,5000)||!b.eventId)return json(res,400,{error:'Event, title and abstract are required.'});
  db.prepare('INSERT INTO abstracts(event_id,user_id,title,author,keywords,body,created) VALUES(?,?,?,?,?,?,?)').run(Number(b.eventId),u.id,str(b.title),str(b.author,120)||u.name,str(b.keywords,200),str(b.abstract,5000),now());json(res,201,{ok:true});},
 'POST /api/join':async(req,res)=>{const b=await body(req);if(!str(b.institution)||!/^\S+@\S+\.\S+$/.test(str(b.email)))return json(res,400,{error:'Institution name and a valid official email are required.'});
  const r=db.prepare('INSERT INTO institutions(name,type,officer,email,workspace,purpose,created) VALUES(?,?,?,?,?,?,?)').run(str(b.institution),str(b.type,60),str(b.officer,100),str(b.email,120),str(b.workspace,80),str(b.purpose,1000),now());json(res,201,{ref:'HRIS-ON-'+(1000+Number(r.lastInsertRowid))});},
 'GET /api/institutions':async(req,res,u)=>{if(!u||!['admin','governance'].includes(u.role))return json(res,403,{error:'Admin or governance only.'});json(res,200,{items:db.prepare('SELECT * FROM institutions ORDER BY id DESC').all()});},
 'POST /api/institutions/status':async(req,res,u)=>{if(!u||!['admin','governance'].includes(u.role))return json(res,403,{error:'Admin or governance only.'});const b=await body(req);
  if(!['Pending verification','Verified','Approved','Declined'].includes(b.status))return json(res,400,{error:'Invalid status.'});db.prepare('UPDATE institutions SET status=? WHERE id=?').run(b.status,Number(b.id));audit(u,'institution.status',b.id+'→'+b.status);json(res,200,{ok:true});},
 'GET /api/profile':async(req,res,u)=>{if(!u)return json(res,401,{error:'Sign in required.'});const r=db.prepare('SELECT name,email,org,role,created,profile FROM users WHERE id=?').get(u.id);json(res,200,{user:{...r,profile:JSON.parse(r.profile||'{}')}});},
 'POST /api/profile':async(req,res,u)=>{if(!u)return json(res,401,{error:'Sign in required.'});const b=await body(req);const name=str(b.name,100),org=str(b.org,150);
  if(!name||!org)return json(res,400,{error:'Name and organisation are required.'});
  const p={designation:str(b.designation,100),department:str(b.department,100),orcid:str(b.orcid,40),vidwan:str(b.vidwan,60),interests:str(b.interests,300),bio:str(b.bio,800),public:b.public?1:0};
  db.prepare('UPDATE users SET name=?,org=?,profile=? WHERE id=?').run(name,org,JSON.stringify(p),u.id);audit(u,'profile.update');json(res,200,{ok:true});},
 'POST /api/password':async(req,res,u)=>{if(!u)return json(res,401,{error:'Sign in required.'});const b=await body(req),row=db.prepare('SELECT * FROM users WHERE id=?').get(u.id);
  if(String(b.next||'').length<8)return json(res,400,{error:'New password must be at least 8 characters.'});
  if(!crypto.timingSafeEqual(Buffer.from(hashPw(String(b.current||''),row.salt),'hex'),Buffer.from(row.hash,'hex')))return json(res,401,{error:'Current password is incorrect.'});
  const salt=crypto.randomBytes(16).toString('hex');db.prepare('UPDATE users SET hash=?,salt=? WHERE id=?').run(hashPw(b.next,salt),salt,u.id);audit(u,'password.change');json(res,200,{ok:true});},
 'GET /api/researchers':async(req,res,u,url)=>{const q=str(url.searchParams.get('q')).toLowerCase();
  const rows=db.prepare('SELECT name,org,role,profile FROM users WHERE profile IS NOT NULL').all().map(r=>({name:r.name,org:r.org,role:r.role,...JSON.parse(r.profile)})).filter(r=>r.public&&(!q||JSON.stringify(r).toLowerCase().includes(q)));
  json(res,200,{items:rows.map(({public:_,...r})=>r)});},
 'GET /api/admin/export':async(req,res,u)=>{if(!u||u.role!=='admin')return json(res,403,{error:'Admin only.'});audit(u,'admin.export');
  const t=n=>db.prepare(`SELECT * FROM ${n}`).all();const users=t('users').map(({hash,salt,...r})=>r);
  json(res,200,{exported:now(),users,proposals:t('proposals'),tickets:t('tickets'),events:t('events'),regs:t('regs'),abstracts:t('abstracts'),institutions:t('institutions'),audit:t('audit')},{'Content-Disposition':'attachment; filename="hris-backup.json"'});},
 'GET /api/users':async(req,res,u)=>{if(!u||u.role!=='admin')return json(res,403,{error:'Admin only.'});json(res,200,{items:db.prepare('SELECT id,name,email,org,role,created FROM users ORDER BY id').all(),audit:db.prepare('SELECT * FROM audit ORDER BY id DESC LIMIT 25').all()});},
 'POST /api/users/role':async(req,res,u)=>{if(!u||u.role!=='admin')return json(res,403,{error:'Admin only.'});const b=await body(req);
  if(!SELF_ROLES.concat(['admin','governance']).includes(b.role))return json(res,400,{error:'Unknown role.'});db.prepare('UPDATE users SET role=? WHERE id=?').run(b.role,Number(b.id));audit(u,'user.role',b.id+'→'+b.role);json(res,200,{ok:true});}
};
const MIME={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.png':'image/png','.ico':'image/x-icon','.txt':'text/plain'};
const SEC={'X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','X-Frame-Options':'DENY','Content-Security-Policy':"default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self'; object-src 'none'; frame-ancestors 'none'"};
http.createServer(async(req,res)=>{
 const url=new URL(req.url,'http://x');Object.entries(SEC).forEach(([k,v])=>res.setHeader(k,v));
 try{
  const h=api[`${req.method} ${url.pathname}`];
  if(h){const u=user(req);if(req.method==='POST'&&req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host)return json(res,403,{error:'Bad origin.'});return await h(req,res,u,url);}
  if(url.pathname.startsWith('/api/'))return json(res,404,{error:'Unknown endpoint.'});
  let f=path.normalize(path.join(PUB,url.pathname==='/'?'index.html':url.pathname));
  if(!f.startsWith(PUB)||!fs.existsSync(f)||fs.statSync(f).isDirectory())f=path.join(PUB,'index.html');
  res.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res);
 }catch(e){console.error(e);json(res,500,{error:'Server error.'});}
}).listen(PORT,()=>console.log(`SMART HRIS running → http://localhost:${PORT}`));
