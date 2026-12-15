const asset = id => `assets/figma/scene-${id}.webp`;
const textileScenes = {"0":[32,43],"1":[31,42],"2":[30,41],"5":[29,40],"6":[28,39],"7":[27,38],"8":[26,37],"9":[25,36],"10":[24,35],"11":[23,34],"12":[22,33],"46":[10,21],"47":[9,20],"48":[8,19],"49":[7,18],"50":[6,17],"51":[5,16],"52":[4,15],"53":[3,14],"54":[2,13],"55":[1,12],"56":[0,11]};
const option = (label, art, detail) => ({label, art, detail});
const question = (title, help, options, initial = 0) => ({title, help, options, initial});
const data = {
 m:{
  title:'Подбор матраса', action:'Подобрать матрас', noun:'Матрасы', products:[[0,'Base Plus','39 990 ₽','39 990 ₽','Поддержка спины'],[1,'Home Lite','39 990 ₽','39 990 ₽','Поддержка спины'],[2,'Mental Relief','39 990 ₽','39 990 ₽','Поддержка спины'],[0,'Base Plus','39 990 ₽','39 990 ₽','Поддержка спины']],
  steps:[
   question('Какая высота матраса вам подходит?','Выберите диапазон, если важно, чтобы матрас сочетался с кроватью по высоте. Если ограничений нет, укажите «Не важно».',[option('До 25 см',0),option('25 см и выше',1),option('Не важно',2)]),
   question('Сколько человек будет спать на матрасе?','',[option('Один человек',3),option('Два человека',4)]),
   question('Какой вес учитывать при подборе матраса?','Вес помогает подобрать матрас с подходящей допустимой нагрузкой. Если на матрасе будут спать двое, ориентируйтесь на больший из двух значений.',[option('До 110 кг',5),option('Более 110 кг',6),option('Не знаю / не хочу указывать',7)]),
   question('Какая жёсткость матраса для вас комфортна?','Вспомните, на какой поверхности вам обычно удобнее спать. Если сомневаетесь, выберите «Не знаю» — учтём остальные ответы.',[option('Мягкая, с заметным погружением',8),option('Средняя, сбалансированная',9),option('Жёсткая, плотная и упругая',10),option('Разная жёсткость сторон',11),option('Не знаю',12)],1),
   question('В какой позе вы чаще всего спите?','Вспомните, на какой поверхности вам обычно удобнее спать. Если сомневаетесь, выберите «Не знаю» — учтём остальные ответы.',[option('На спине',13),option('На боку',14),option('На животе',15),option('Часто меняю положение во сне',16),option('Не учитывать позу сна',null)],1),
   {...question('Что для вас важно при выборе матраса?','Можно выбрать до двух вариантов.',[
    option('Инновации',17,'Уникальные технологии beyosa для комфортной поддержки и особых ощущений во время сна.'),
    option('Проверенные решения',18,'Классические пружинные блоки и привычная упругая поддержка.'),
    option('Ортопедический эффект',19,'Матрасы, рекомендуемые для особой поддержки спины.'),
    option('Премиальность и эксклюзивность',20,'Ручная работа, роскошные материалы и внимание к каждой детали создают ощущение невероятного комфорта.'),
    option('Особых пожеланий нет',null)
   ],null),multi:true}
  ]
 },
 p:{
  title:'Подбор подушки',action:'Подобрать подушку',noun:'Подушки',products:[[0,'Подушка Soft Dream','1 350 ₽','1 690 ₽','Для беременных'],[1,'Подушка Adaptive','7 900 ₽','9 900 ₽','Против храпа'],[2,'Подушка Soft Dream','1 350 ₽','1 690 ₽','Для беременных'],[0,'Подушка Soft Dream','1 350 ₽','1 690 ₽','Для беременных']],
  steps:[
   question('В какой позе вы чаще спите?','',[option('На боку',42),option('На спине',43),option('На животе',44),option('Часто меняю позу',45)]),
   question('Какая высота вам удобна?','',[option('Низкая',46),option('Средняя',47),option('Высокая',48),option('Не знаю',49)],1),
   question('Какую мягкость предпочитаете?','',[option('Мягкая',50),option('Средняя',51),option('Упругая',52),option('Не знаю',53)],1),
   question('Какой размер подушки нужен?','',[option('40 × 60 см',54),option('50 × 70 см',55),option('Без разницы',56)])
  ]
 }
};
const pairArt = {'0,1':21,'0,2':22,'0,3':23,'1,2':24,'1,3':25,'2,3':26};
const month = 30 * 24 * 60 * 60 * 1000;
const main = document.querySelector('#main');
const dialog = document.querySelector('#dialog');
let kind = new URLSearchParams(location.search).get('quiz') === 'pillow' ? 'p' : 'm';
let state, view = 'hero', basket = [], showFreshHero = false;

function read(){
 try {
  const saved = JSON.parse(localStorage.getItem('beyosa-quiz-v2-'+kind));
  if(saved && Date.now()-saved.at < month && saved.step >= 0 && saved.step < data[kind].steps.length && Array.isArray(saved.answers)) return saved;
 }catch {}
 return null;
}
function save(){
 state.at = Date.now();
 try {localStorage.setItem('beyosa-quiz-v2-'+kind,JSON.stringify(state));}catch {}
}
function fresh(){
 showFreshHero = true; renderPage();
 state = {step:0,answers:data[kind].steps.map(s=>s.multi?[]:s.initial),complete:false};
 save(); showQuestion();
}
function demoSwitch(){
 const items=[['m','Матрасы'],['p','Подушки']];
 return `<nav class="demo-switch" aria-label="Переключить демо">${items.map(([id,label])=>`<button type="button" data-kind="${id}" aria-pressed="${kind===id}">${label}</button>`).join('')}</nav>`;
}
function showModal(markup){
 dialog.innerHTML = '<button type="button" class="close" aria-label="Закрыть" data-act="close"><img src="assets/figma/Close.svg" alt=""></button>'+markup+demoSwitch();
 if(!dialog.open) dialog.showModal();
 dialog.scrollTop = 0;
 dialog.querySelector('#modal-title')?.focus({preventScroll:true});
}
function panel(title,body){
 showModal(`<section class="summary"><h2 id="modal-title" tabindex="-1">${title}</h2>${body}</section>`);
}
function renderPage(){
 const d=data[kind],pillows=kind==='p';
 document.querySelector('#demo-switch').innerHTML=demoSwitch();
 document.querySelectorAll('.tab').forEach(t=>t.setAttribute('aria-current',t.dataset.kind===kind));
 const crumb=`<div class="crumb"><span>Главная</span><img src="assets/figma/ArrowDown.svg" alt="" style="transform:rotate(-90deg)"><span>${d.title}</span></div>`;
 if(view==='results'){
  const products=ranked();
  main.innerHTML=crumb+`<section class="results"><h1>Собрали подборку для вас</h1><p>Размеры уже выбраны. Проверьте их перед добавлением в корзину.</p><button class="primary" data-act="restart">Пройти заново</button><div class="products">${products.map(([art,name,price,oldPrice,tag],i)=>`<article class="product"><div class="product-visual ${pillows?'pillow':''}"><img src="assets/figma/product-${kind}${art}.webp" alt=""><div class="product-actions" aria-hidden="true"><span><img src="assets/figma/Heart.svg" alt=""></span><span><img src="assets/figma/Scales.svg" alt=""></span></div></div><div class="product-copy"><div class="price"><strong>${price}</strong><del>${oldPrice}</del><span>-20%</span></div><h2>${name}</h2><span class="product-tag">${tag}</span><p class="meta">${size()}</p><button class="primary" data-add="${i}">В корзину</button></div></article>`).join('')}</div><p class="demo-note">Демонстрационная подборка</p></section>`;
  return;
 }
 const saved=showFreshHero?null:read();
 const heading=saved?(saved.complete?'У вас есть подборка':'Продолжим подбор?'):d.title;
 const description=saved?(saved.complete?'Мы сохранили вашу подборку на 30 дней.':'Ваши ответы сохранены. Вы можете вернуться к последнему вопросу в течение 30 дней.'):(pillows?'Ответьте на несколько вопросов о том, как вы спите. Подберём три подушки Beyosa.':'Ответьте на несколько вопросов о себе и своих предпочтениях. Подберём три матраса Beyosa.');
 const actions=saved?`<button class="primary" data-act="start">${saved.complete?'Посмотреть прошлый результат':'Продолжить опрос'}</button><button class="secondary" data-act="restart">Пройти заново</button>`:`<button class="primary" data-act="start">${d.action}</button>`;
 main.innerHTML=crumb+`<section class="hero"><div class="hero-copy"><h1>${heading}</h1><p>${description}</p>${actions}</div><div class="hero-visual"><img class="hero-art ${pillows?'pillow':''}" src="assets/figma/hero-${kind}.webp" alt=""></div></section>`;
}
function begin(){
 state=read();
 if(!state){fresh();return;}
 showFreshHero=true;renderPage();
 if(state.complete){view='results';renderPage();return;}
 showQuestion();
}
function showQuestion(){
 const d=data[kind],q=d.steps[state.step];
 const progress=d.steps.map((_,i)=>`<span class="${i<=state.step?'active':''}"></span>`).join('');
 showModal(`<h2 class="modal-title" id="modal-title" tabindex="-1">${d.title}</h2><div class="question"><div class="question-copy"><p class="counter">Вопрос ${state.step+1} из ${d.steps.length}</p><div class="progress" aria-hidden="true">${progress}</div><h3 id="question-title">${q.title}</h3><p class="description">${q.help}</p><div class="answers ${q.multi?'multi':''}" role="group" aria-labelledby="question-title"></div>${q.multi?'<p class="remaining" aria-live="polite"></p>':''}<div class="controls">${state.step?'<button class="secondary" data-act="back">Предыдущий шаг</button>':''}<button class="primary" data-act="next">${state.step===d.steps.length-1?'Показать подборку':'Далее'}</button></div></div><div class="scene" aria-live="polite"></div></div>`);
 updateQuestion();
}
function updateQuestion(focus){
 const q=data[kind].steps[state.step],chosen=state.answers[state.step];
 const list=dialog.querySelector('.answers'),offset=list.scrollTop;
 list.innerHTML=q.options.map((o,i)=>{
  const checked=q.multi?chosen.includes(i):chosen===i;
  const disabled=q.multi&&chosen.length===2&&!checked&&i!==4;
  return `<button type="button" class="answer" data-option="${i}" aria-pressed="${checked}" ${disabled?'disabled':''}><span class="answer-copy">${o.label}${o.detail?`<small>${o.detail}</small>`:''}</span><span class="answer-mark" aria-hidden="true"><span class="tick">${checked?'<svg viewBox="0 0 12 12" fill="none"><path d="M2 6.25 4.75 9 10 3.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>':''}</span></span></button>`;
 }).join('');
 list.scrollTop=offset;
 if(focus!==undefined) list.querySelector(`[data-option="${focus}"]`)?.focus({preventScroll:true});
 if(q.multi) dialog.querySelector('.remaining').textContent=`Выбрано ${chosen.length} из 2`;
 const art=q.multi?(chosen.length===2?pairArt[chosen.join(',')]:q.options[chosen[0]]?.art):q.options[chosen]?.art;
 const scene=dialog.querySelector('.scene');
 const old=scene.querySelector('img:not(.image-out)');
 scene.querySelector('.scene-note')?.remove();
 if(art==null){
  scene.replaceChildren();
  const note=document.createElement('span');
  note.className='scene-note';
  note.textContent=q.multi&&!chosen.length?'Иллюстрация появится после выбора':'Учтём остальные ответы';
  scene.append(note); return;
 }
 if(old?.dataset.art===String(art))return;
 if(old){old.className='image-out';const outgoing=old.closest('picture')||old;setTimeout(()=>outgoing.remove(),230);}
 const img=new Image();
 img.alt='';img.src=asset(art);img.dataset.art=art;
 img.className=(art>=5&&art<=12)||(art>=50&&art<=53)?'load-in':'image-in';
 const textile=textileScenes[art];
 if(!textile){scene.append(img);return;}
 const picture=document.createElement('picture');
 const mobile=document.createElement('source');
 mobile.media='(max-width:780px)';
 mobile.srcset=`assets/figma/v6-${textile[0]}.webp`;
 img.src=`assets/figma/v6-${textile[1]}.webp`;
 picture.append(mobile,img);scene.append(picture);
}
function select(i){
 const q=data[kind].steps[state.step],old=state.answers[state.step];
 if(!q.multi) state.answers[state.step]=i;
 else if(old.includes(i)) state.answers[state.step]=old.filter(x=>x!==i);
 else if(i===4) state.answers[state.step]=[i];
 else if(old.length<2) state.answers[state.step]=[...old.filter(x=>x!==4),i].sort((a,b)=>a-b);
 save();updateQuestion(i);
}
function size(){return kind==='m'?'160 × 200 см':state?.answers[3]===1?'50 × 70 см':'40 × 60 см';}
function ranked(){return data[kind].products;}
function finishQuiz(){
 state.complete=true;save();
 dialog.close();view='results';renderPage();window.scrollTo(0,0);
}
function renderBasket(){
 panel('Корзина',basket.length?`<ul class="basket-list">${basket.map((item,i)=>`<li><div><strong>${item.name}</strong><p>${item.size} · ${item.count} шт.</p></div><button class="secondary" data-remove="${i}">Убрать</button></li>`).join('')}</ul><p>Демонстрационная корзина</p>`:'<p>Пока здесь пусто.</p>');
}
function countBasket(){const count=basket.reduce((n,x)=>n+x.count,0),badge=document.querySelector('#cart-count');badge.textContent=count;badge.hidden=!count;document.querySelector('#basket').setAttribute('aria-label',count?'Корзина '+count:'Корзина');}
document.addEventListener('click',e=>{
 const button=e.target.closest('button');
 if(!button||button.disabled)return;
 if(button.dataset.kind){
  if(button.closest('.demo-switch')&&button.dataset.kind===kind)return;
  const fromModal=dialog.open;
  if(fromModal)dialog.close();
  kind=button.dataset.kind;view='hero';state=null;showFreshHero=false;
  const url=new URL(location.href);if(kind==='p')url.searchParams.set('quiz','pillow');else url.searchParams.delete('quiz');
  history.replaceState(null,'',url);renderPage();window.scrollTo(0,0);
  if(fromModal||button.closest('.demo-switch'))document.querySelector('#demo-switch [aria-pressed=true]').focus({preventScroll:true});
  return;
 }
 if(button.dataset.option!==undefined){select(Number(button.dataset.option));return;}
 if(button.dataset.add!==undefined){
  const [,name]=ranked()[Number(button.dataset.add)],chosenSize=size();
  const existing=basket.find(item=>item.name===name&&item.size===chosenSize);
  if(existing)existing.count++;else basket.push({name,size:chosenSize,count:1});
  countBasket();button.textContent='В корзине';
  document.querySelector('#status').textContent=`${name} добавлен в корзину`;return;
 }
 if(button.dataset.remove!==undefined){basket.splice(Number(button.dataset.remove),1);countBasket();renderBasket();return;}
 if(button.id==='basket'){renderBasket();return;}
 switch(button.dataset.act){
  case 'start':begin();break;
  case 'restart':view='hero';fresh();break;
  case 'close':dialog.close();break;
  case 'back':state.step--;save();showQuestion();break;
  case 'next':
   if(state.step===data[kind].steps.length-1){finishQuiz();break;}
   state.step++;save();showQuestion();break;
 }
});
dialog.addEventListener('close',()=>{if(view==='hero'&&showFreshHero){showFreshHero=false;renderPage();}});
renderPage();
