(() => {
 const box=document.getElementById('reader-finder');
 const form=box.querySelector('form'), status=box.querySelector('[role=status]');
 const list=box.querySelector('#findings'), more=box.querySelector('button[type=button]');
 const {topic,first,second}=form.elements;
 const {extra,third,evidence}=form.elements;
 const topics=[topic,extra,third];
 for(const select of [extra,third]){
   select.add(new Option('None',''));
   for(const opt of [...topic.options].slice(1)) select.add(opt.cloneNode(true));
 }
 const locator=r=>/\b(pp?\.|pages?|table|fig(?:ure)?\.?)\s*\d/i.test(r.source||'');
 const field=r=>/\bfield experience\b/i.test(r.source||'');
 const maker=r=>r.topic.includes(' / Manufacturer documentation');
 const filters={locator,field,maker,missing:r=>!r.source};
 const name=r=>r.topic.substring(r.topic.indexOf(' / ')+3).split(' / Manufacturer ')[0];
 let rows, matches=[], shown=0, pairs=0;
 function element(tag,text) {
   const el=document.createElement(tag);
   el.textContent=text;
   return el;
 }
 function render(){
   const start=shown;
   for(const row of matches.slice(start,start+6)){
     const card=document.createElement('div');
     const link=element('a',row.reader_a+' vs '+row.reader_b);
     link.href=row.url;
     const cite=!row.source?'No citation in row':locator(row)?'Page, table or figure cited':'Source listed';
     card.append(element('small',row.topic+' · '+cite+(field(row)?' · Field experience mentioned':'')),link,element('p',row.finding+(row.detail_a==='Not confirmed.' && row.detail_b==='Not confirmed.'?' Both entries say “Not confirmed.”':'')));
     if(row.source){
       const details=document.createElement('details');
       details.append(element('summary','Source'),element('p',row.source));
       card.append(details);
     }
     list.append(card);
     shown++;
   }
   more.hidden=shown>=matches.length;
   status.textContent=shown?'Showing '+shown+' of '+matches.length+' rows across '+pairs+(pairs===1?' pair.':' pairs.')+' Open a reader pair for the full row.':'No published comparison covers this combination with the selected filters. Try a broader search. A missing row tells you nothing about instrument capability.';
   if(shown>start) list.children[start].querySelector('a').focus({preventScroll:true});
 }
 function reset(){
   list.replaceChildren();more.hidden=true;shown=0;status.textContent='';
   for(const select of topics)for(const opt of select.options)opt.disabled=!!opt.value&&topics.some(t=>t!==select&&t.value===opt.value);
   for(const select of [first,second]){
     for(const option of select.options)option.disabled=!!option.value && option.value===(select===first?second:first).value;
   }
 }
 form.addEventListener('change',reset);
 form.addEventListener('reset',()=>setTimeout(reset,0));
 more.addEventListener('click',render);
 form.addEventListener('submit',async e=>{
   e.preventDefault(); reset();
   try{
     if(!rows){
       status.textContent='Loading comparisons…';
       form.querySelector('button').disabled=true;
       const res=await fetch('/data/reader-comparisons.jsonl');
       if(!res.ok)throw Error();
       rows=(await res.text()).trim().split(/\r?\n/).map(line=>JSON.parse(line));
     }
     const selected=topics.map(t=>t.value).filter(Boolean);
     const groups=new Map();
     for(const r of rows){
       if(selected.length && !selected.includes(name(r)))continue;
       if(evidence.value && !filters[evidence.value](r))continue;
       if(![first.value,second.value].every(v=>!v||v===r.reader_a||v===r.reader_b))continue;
       if(!groups.has(r.article))groups.set(r.article,[]);
       groups.get(r.article).push(r);
     }
     const complete=[...groups.values()].filter(g=>selected.every(t=>g.some(r=>name(r)===t)));
     pairs=complete.length;
     matches=complete.flat();
     render();
   }catch{
     status.textContent='The finder could not load. Browse the comparisons below or try again.';
   }finally{form.querySelector('button').disabled=false}
 });
 form.hidden=false;
})();


