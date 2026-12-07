/* ReuseHub local database
   Replaces the Claude-hosted database with the browser's localStorage,
   so the site runs from VS Code / any static host.
   Same API the app uses: collection().add/orderBy().onSnapshot, doc().get/set/update/delete */
class LocalDB{
  constructor(){this.k="reusehub_db_v1";this.subs=[];
    addEventListener("storage",e=>{if(e.key===this.k)this.emit()})}
  load(){try{return JSON.parse(localStorage.getItem(this.k))||{}}catch(e){return{}}}
  save(d){localStorage.setItem(this.k,JSON.stringify(d))}
  emit(){this.subs.forEach(f=>f())}
  uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,8)}
  collection(name){
    const db=this;
    const snap=(order)=>{const c=db.load()[name]||{};let ids=Object.keys(c);
      if(order)ids.sort((a,b)=>{const x=c[a][order.f],y=c[b][order.f];return(x>y?1:x<y?-1:0)*(order.d==="desc"?-1:1)});
      return{docs:ids.map(id=>({id,data:()=>c[id],ref:db.doc(name+"/"+id)}))}};
    const q=order=>({
      orderBy:(f,d)=>q({f,d}),
      onSnapshot(ok){const run=()=>ok(snap(order));db.subs.push(run);setTimeout(run,0);return()=>{db.subs=db.subs.filter(x=>x!==run)}},
      get:()=>Promise.resolve(snap(order))});
    return Object.assign(q(null),{
      add(obj){const id=db.uid();const all=db.load();(all[name]=all[name]||{})[id]=obj;db.save(all);db.emit();
        return Promise.resolve({id,update:o=>db.doc(name+"/"+id).update(o)})}})}
  doc(path){
    const db=this,[col,id]=[path.slice(0,path.indexOf("/")),path.slice(path.indexOf("/")+1)];
    return{id,
      get:()=>Promise.resolve({id,data:()=>{const c=db.load()[col];return c&&c[id]?c[id]:undefined}}),
      set(o){const all=db.load();(all[col]=all[col]||{})[id]=o;db.save(all);db.emit();return Promise.resolve()},
      update(o){const all=db.load();const c=(all[col]=all[col]||{});c[id]=Object.assign({},c[id],o);db.save(all);db.emit();return Promise.resolve()},
      delete(){const all=db.load();if(all[col])delete all[col][id];db.save(all);db.emit();return Promise.resolve()}}}
}