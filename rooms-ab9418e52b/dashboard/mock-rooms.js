/* preview only: a fake server with sample requests. Any password works. Nothing is saved or emailed. */
(function(){
  try{localStorage.removeItem('tbrKey');localStorage.removeItem('tbrRoom')}catch(e){}
  var t=new Date(Date.now()-6*3600e3), ymd=function(n){var d=new Date(t);d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
  var now=Math.floor(Date.now()/1000), id=0;
  var mk=function(room,rn,n,g,name,email,st,agoH,time){return {id:++id,received:now-agoH*3600,room:room,roomName:rn,date:ymd(n),dateText:'',guests:g,name:name,email:email,phone:'',status:st,by:st==='new'?'':'8 Dec, 10:12am',time:time||''}};
  var DB=[mk('san-pedro','San Pedro',0,2,'Maria Lopez','maria@example.com','confirmed',30,'3:00pm'),
    mk('san-pedro','San Pedro',1,4,'Jake Thompson','jake@example.com','new',2),
    mk('placencia','Placencia Village',2,2,'Ana Reyes','ana@example.com','new',20),
    mk('caye-caulker','Caye Caulker',3,3,'Liam Chen','liam@example.com','confirmed',50),
    mk('san-ignacio','San Ignacio',5,6,'The Carter family','carter@example.com','new',1),
    mk('san-pedro','San Pedro',12,2,'Sofia Ruiz','sofia@example.com','confirmed',70,'11:00am'),
    mk('placencia','Placencia Village',40,8,'Priya Shah','priya@example.com','new',5),
    mk('san-pedro','San Pedro',-4,2,'Noah Williams','noah@example.com','confirmed',140,'2:00pm'),
    mk('caye-caulker','Caye Caulker',-9,5,'Emma Davis','emma@example.com','confirmed',300)];
  DB.push(mk('placencia','Placencia Village',0,3,'Grace Martin','grace@example.com','new',3)); DB[DB.length-1].date='2026-12-25';
  var CL={'san-pedro':{}}; CL['san-pedro'][ymd(9)]='Private event';
  var OP={};
  var HOL={"2026-12-25":"Christmas Day","2026-12-26":"Boxing Day","2027-01-01":"New Year's Day","2027-01-15":"George Price Day","2027-03-09":"National Heroes and Benefactors Day","2027-03-26":"Good Friday","2027-03-27":"Holy Saturday","2027-03-29":"Easter Monday","2027-05-01":"Labour Day","2027-08-01":"Emancipation Day","2027-09-10":"St. George's Caye Day","2027-09-21":"Independence Day","2027-10-12":"Indigenous Peoples' Resistance Day","2027-11-19":"Garifuna Settlement Day","2027-12-25":"Christmas Day","2027-12-26":"Boxing Day"};
  var S=['10am','5pm'],w=function(o){return [o,'8pm']};
  var HRS={'san-pedro':[S,w('9am'),w('9am'),w('9am'),w('9am'),w('9am'),w('9am')],'placencia':[S,w('9am'),w('9am'),w('9am'),w('9am'),w('9am'),w('9am')],'caye-caulker':[S,null,w('10am'),w('10am'),w('10am'),w('10am'),w('10am')],'san-ignacio':[S,w('10am'),w('10am'),w('10am'),w('10am'),w('10am'),w('10am')]};
  var LI={added:[{email:'dana.k@example.com',name:'Dana Kerr',room:'san-pedro',added:now-26*3600}],off:[]};
  var J=function(o,s){return Promise.resolve(new Response(JSON.stringify(o),{status:s||200}))};
  var real=window.fetch;
  window.fetch=function(u,o){o=o||{};u=String(u);var b=o.body?JSON.parse(o.body):{};
    if(u.indexOf('/mock-api/rooms-login')===0) return J({ok:true,key:'k'});
    if(u.indexOf('/mock-api/rooms-data')===0) return J({ok:true,today:ymd(0),now:Math.floor(Date.now()/1000),requests:DB,closed:CL,holidays:HOL,opened:OP,hours:HRS,list:LI});
    if(u.indexOf('/mock-api/rooms-status')===0){var x=DB.filter(function(y){return y.id===b.id})[0];if(b.status!=='keep'){x.status=b.status;x.by=b.status==='new'?'':'just now';}if(b.time!==undefined)x.time=b.time;var m=null;if(b.send){m={ok:true,error:''};x.mailed='just now';}return new Promise(function(res){setTimeout(function(){res(new Response(JSON.stringify({ok:true,request:x,mail:m})))},b.send?700:0)});}
    if(u.indexOf('/mock-api/rooms-list')===0){var em=String(b.email||'').trim().toLowerCase();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em))return J({ok:false,message:"That email doesn't look right. Check it and try again."},400);if(b.do==='remove'){if(LI.off.indexOf(em)<0)LI.off.push(em);LI.added=LI.added.filter(function(a){return a.email!==em});}else{LI.added=LI.added.filter(function(a){return !(a.email===em&&a.room===b.room)});LI.added.push({email:em,name:b.name||'',room:b.room,added:Math.floor(Date.now()/1000)});LI.off=LI.off.filter(function(e){return e!==em});}return J({ok:true,list:LI});}
    if(u.indexOf('/mock-api/rooms-close')===0){CL[b.room]=CL[b.room]||{};OP[b.room]=OP[b.room]||{};if(HOL[b.date]){if(b.closed)delete OP[b.room][b.date];else{OP[b.room][b.date]=1;delete CL[b.room][b.date];}}else if(b.closed)CL[b.room][b.date]=b.reason||'';else delete CL[b.room][b.date];return J({ok:true,closed:CL,opened:OP});}
    return real(u,o);};
  setTimeout(function(){DB.push(mk('san-pedro','San Pedro',2,2,'Olivia Brown','olivia@example.com','new',0));},45000);
})();
