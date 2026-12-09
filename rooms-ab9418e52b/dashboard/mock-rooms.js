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
  var CL={'san-pedro':{}}; CL['san-pedro'][ymd(9)]='Private event';
  var J=function(o,s){return Promise.resolve(new Response(JSON.stringify(o),{status:s||200}))};
  var real=window.fetch;
  window.fetch=function(u,o){o=o||{};u=String(u);var b=o.body?JSON.parse(o.body):{};
    if(u.indexOf('/mock-api/rooms-login')===0) return J({ok:true,key:'k'});
    if(u.indexOf('/mock-api/rooms-data')===0) return J({ok:true,today:ymd(0),now:Math.floor(Date.now()/1000),requests:DB,closed:CL});
    if(u.indexOf('/mock-api/rooms-status')===0){var x=DB.filter(function(y){return y.id===b.id})[0];x.status=b.status;x.by=b.status==='new'?'':'just now';if(b.time!==undefined)x.time=b.time;return J({ok:true,request:x});}
    if(u.indexOf('/mock-api/rooms-close')===0){CL[b.room]=CL[b.room]||{};if(b.closed)CL[b.room][b.date]=b.reason||'';else delete CL[b.room][b.date];return J({ok:true,closed:CL});}
    return real(u,o);};
  setTimeout(function(){DB.push(mk('san-pedro','San Pedro',2,2,'Olivia Brown','olivia@example.com','new',0));},45000);
})();
