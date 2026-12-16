// Keep the FAQ to one expanded item, including answers not expanded in the design.
document.addEventListener('click', function(event) {
 const target=event.target instanceof Element?event.target:null;
 const item=target?.closest('[data-name="Accordion Item"]');
 if(!item)return;
 event.preventDefault();event.stopPropagation();
 let answer=item.querySelector('[data-name="text content"],.faq-answer');
 const wasOpen=item.getAttribute('aria-expanded')==='true'&&answer&&!answer.hidden;
 const list=item.parentElement;
 list?.querySelectorAll('[data-name="Accordion Item"]').forEach(other=>{
  const body=other.querySelector('[data-name="text content"],.faq-answer');
  if(body)body.hidden=true;
  other.setAttribute('aria-expanded','false');
  other.style.height='auto';
 });
 if(wasOpen)return;
 if(!answer){answer=document.createElement('div');answer.className='faq-answer';answer.dataset.name='text content';answer.textContent='Оставьте заявку — менеджер уточнит вашу задачу, актуальное наличие и индивидуальные условия сотрудничества.';item.append(answer);}
 answer.hidden=false;item.style.height='auto';item.setAttribute('aria-expanded','true');
},true);
