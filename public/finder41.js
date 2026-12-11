(() => {
 const box=document.getElementById('reader-finder');
 const form=box.querySelector('form'), status=box.querySelector('[role=status]');
 const list=box.querySelector('#findings'), more=box.querySelector('button[type=button]');
 const {topic,first,second}=form.elements;
 let rows, matches=[], shown=0;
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
     const cite=!row.source?'No citation in row':/\b(pp?\.|pages?|table|fig(?:ure)?\.?)\s*\d/i.test(row.source)?'Page, table or figure cited':'Source listed';
     card.append(element('small',row.topic+' · '+cite),link,element('p',row.finding));
     if(row.source){
       const details=document.createElement('details');
       details.append(element('summary','Source'),element('p',row.source));
       card.append(details);
     }
     list.append(card);
     shown++;
   }
   more.hidden=shown>=matches.length;
   status.textContent=shown?'Showing '+shown+' of '+matches.length+' findings. Open a reader pair for the full row.':'No published row matches this selection. Try a broader search. A missing row tells you nothing about instrument capability.';
   if(shown>start) list.children[start].querySelector('a').focus({preventScroll:true});
 }
 function reset(){
   list.replaceChildren();more.hidden=true;shown=0;status.textContent='';
   for(const select of [first,second]){
     for(const option of select.options)option.disabled=!!option.value && option.value===(select===first?second:first).value;
   }
 }
 form.addEventListener('change',reset);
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
     matches=rows.filter(r=>(!topic.value || r.topic.substring(r.topic.indexOf(' / ')+3).split(' / Manufacturer ')[0]===topic.value)
        && [first.value,second.value].every(v=>!v||v===r.reader_a||v===r.reader_b));
     render();
   }catch{
     status.textContent='The finder could not load. Browse the comparisons below or try again.';
   }finally{form.querySelector('button').disabled=false}
 });
 form.hidden=false;
})();
