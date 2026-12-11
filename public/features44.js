(()=>{
 const box=document.querySelector('#requirements'),form=box.querySelector('form'),status=box.querySelector('[role=status]'),list=box.querySelector('#feature-results');
 const node=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n};
 let data,version=0;
 function clear(){version++;list.replaceChildren();status.textContent=''}
 form.onchange=form.onreset=clear;
 form.onsubmit=async e=>{
  e.preventDefault();clear();
  const request=version,chosen=[...form.querySelectorAll(':checked')].map(n=>n.value);
  if(!chosen.length){status.textContent='Select at least one feature.';return}
  try{
   if(!data){
    status.textContent='Loading the scorecard…';
    const response=await fetch('/data/reader-features.json');
    if(!response.ok)throw Error();
    data=await response.json();
   }
   if(request!==version)return;
   const groups=new Map();
   for(const r of data){
    if(!chosen.includes(r.feature))continue;
    if(!groups.has(r.reader))groups.set(r.reader,[]);
    groups.get(r.reader).push(r);
   }
   if(groups.size!==9||[...groups.values()].some(rows=>rows.length!==chosen.length))throw Error();
   let yes=0;
   for(const [reader,rows] of [...groups].sort(([a],[b])=>a.localeCompare(b))){
    const card=document.createElement('section');
    const all=rows.every(r=>r.status==='Yes');
    if(all)yes++;
    card.append(node('h3',reader));
    if(all)card.append(node('strong','“Yes” for every selected feature'));
    for(const row of rows){
     card.append(node('h4',row.feature),node('p',row.answer));
    }
    for(const [key,text] of [['profile','Full profile'],['sources','Profile sources']]){
     const a=node('a',text);a.href=rows[0][key];card.append(a);
    }
    list.append(card);
   }
   status.textContent=yes+' of 9 entries say “Yes” for every selection. Read the qualifications below. “Not published” and “Not confirmed” leave the question open.';
   status.tabIndex=-1;status.focus();
  }catch{if(request===version)status.textContent='The feature list is unavailable. Use the full scorecard above.'}
 };
 form.hidden=false;
})();
