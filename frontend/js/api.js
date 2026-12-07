// Central API client. Backend team: implement docs/API_CONTRACT.md, then set DEMO=false.
// NOTE: app.js does not call these yet. Wire them in at the "TODO(backend)" comments in app.js.
const FM_CONFIG={API_BASE:'http://localhost:5000/api',DEMO:true};
async function fmApi(path,{method='GET',body}={}){
  const token=localStorage.getItem('fm_token');
  const res=await fetch(FM_CONFIG.API_BASE+path,{method,headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:body?JSON.stringify(body):undefined});
  if(!res.ok)throw new Error((await res.json().catch(()=>({}))).message||'Request failed ('+res.status+')');
  return res.json();
}
const FM_API={
  login:b=>fmApi('/auth/login',{method:'POST',body:b}),register:b=>fmApi('/auth/register',{method:'POST',body:b}),
  flats:()=>fmApi('/flats'),createFlat:b=>fmApi('/flats',{method:'POST',body:b}),
  members:id=>fmApi(`/flats/${id}/members`),addMember:(id,b)=>fmApi(`/flats/${id}/members`,{method:'POST',body:b}),
  expenses:id=>fmApi(`/flats/${id}/expenses`),addExpense:(id,b)=>fmApi(`/flats/${id}/expenses`,{method:'POST',body:b}),
  balances:id=>fmApi(`/flats/${id}/balances`),settlements:id=>fmApi(`/flats/${id}/settlements/suggested`),
  notifications:()=>fmApi('/notifications'),markRead:id=>fmApi(`/notifications/${id}/read`,{method:'PATCH'}),
  createPayment:b=>fmApi('/payments',{method:'POST',body:b}),confirmPayment:(id,b)=>fmApi(`/payments/${id}/confirm`,{method:'PATCH',body:b})
};
