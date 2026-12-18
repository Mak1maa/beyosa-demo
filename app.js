const option = (label, art, detail) => ({label, art, detail});
const question = (title, help, options, initial = 0) => ({title, help, options, initial});
const data = {
 m:{
  title:'Подбор матраса', action:'Подобрать матрас', noun:'Матрасы', products:[[0,'Base Plus','39 990 ₽','39 990 ₽','Поддержка спины'],[1,'Home Lite','39 990 ₽','39 990 ₽','Поддержка спины'],[2,'Mental Relief','39 990 ₽','39 990 ₽','Поддержка спины'],[0,'Base Plus','39 990 ₽','39 990 ₽','Поддержка спины']],
  steps:[
   question('Какая высота матраса вам подходит?','Выберите диапазон, если важно, чтобы матрас сочетался с кроватью по высоте. Если ограничений нет, укажите «Не важно».',[option('До 25 см',70),option('25 см и выше',0),option('Не важно',1)]),
   question('Сколько человек будет спать на матрасе?','',[option('Один человек',2),option('Два человека',3)]),
   question('Какой вес учитывать при подборе матраса?','Вес помогает подобрать матрас с подходящей допустимой нагрузкой. Если на матрасе будут спать двое, ориентируйтесь на больший из двух значений.',[option('До 110 кг',4),option('Более 110 кг',5),option('Не знаю / не хочу указывать',6)]),
   question('Какая жёсткость матраса для вас комфортна?','Вспомните, на какой поверхности вам обычно удобнее спать. Если сомневаетесь, выберите «Не знаю» — учтём остальные ответы.',[option('Мягкая, с заметным погружением',7),option('Средняя, сбалансированная',8),option('Жёсткая, плотная и упругая',9),option('Разная жёсткость сторон',10),option('Не знаю',11)],1),
   question('В какой позе вы чаще всего спите?','Поза сна помогает нам определить, какая поддержка может быть комфортнее. Мы учтём её вместе с вашим весом и предпочтениями по жёсткости.',[option('На спине',12),option('На боку',13),option('На животе',14),option('Часто меняю положение во сне',15),option('Не учитывать позу сна',16)],1),
   {...question('Что для вас важно при выборе матраса?','Можно выбрать до двух вариантов.',[
    option('Инновации',17,'Уникальные технологии beyosa для комфортной поддержки и особых ощущений во время сна.'),
    option('Проверенные решения',18,'Классические пружинные блоки и привычная упругая поддержка.'),
    option('Ортопедический эффект',19,'Матрасы, рекомендуемые для особой поддержки спины.'),
    option('Премиальность и эксклюзивность',20,'Ручная работа, роскошные материалы и внимание к каждой детали создают ощущение невероятного комфорта.'),
    option('Особых пожеланий нет',28)
   ],null),multi:true,exclusive:4,empty:27,pair:21}
  ]
 },
 p:{
  title:'Подбор подушки',action:'Подобрать подушку',noun:'Подушки',products:[[0,'Подушка Soft Dream','1 350 ₽','2 900 ₽','Для беременных'],[1,'Подушка Adaptive','7 900 ₽','38 676 ₽','Против храпа'],[2,'Подушка Soft Dream','1 350 ₽','2 900 ₽','Для беременных'],[0,'Подушка Soft Dream','1 350 ₽','2 900 ₽','Для беременных']],
  steps:[
   question('Для кого вы выбираете подушку?','',[option('Для себя',29),option('Для близкого человека',30),option('В подарок',31)]),
   question('Для сна в какой позе подбираем подушку?','',[option('На спине',32),option('На боку',33),option('На животе',34),option('Часто меняю положение',35)]),
   question('Какой тип подушки вы рассматриваете?','',[option('Набивная',36),option('С пеной с памятью формы',37),option('Помогите подобрать',38)]),
   question('Какое расстояние от основания шеи до края плеча?','',[option('До 12 см включительно',39),option('От 12,5 до 15 см включительно',40),option('От 15,5 см',41),option('Затрудняюсь ответить',42)]),
   question('Какую мягкость предпочитаете?','',[option('Мягкая',43),option('Упругая',44),option('Затрудняюсь ответить',45)]),
   {...question('Что еще важно при выборе подушки?','Выберите одну или две особенности.',[
    option('Ощущение прохлады',47),option('Две стороны с разным уровнем комфорта',48),option('Натуральные наполнители в составе',49),option('Уникальные разработки beyosa',50),option('Выраженная поддержка шеи',51)
   ]),multi:true,empty:46,pair:52},
   {...question('Что особенно важно при выборе подарка?','Выберите одну или две особенности. Если особых пожеланий нет, отметьте «Без особых предпочтений».',[
    option('Красивая упаковка',63),option('Уникальные разработки beyosa',64),option('Натуральные наполнители в составе',65),option('Без особых предпочтений',66)
   ]),multi:true,exclusive:3,empty:62,pair:67}
  ]
 }
};
function route(a=state.answers){
 if(kind==='m')return [0,1,2,3,4,5];
 if(a[0]===2)return [0,2,6];
 return a[1]===1 && a[2]!==0 ? [0,1,2,3,4,5] : [0,1,2,4,5];
}
function current(){return route()[state.step]}
function illustration(q,a){
 if(!q.multi)return q.options[a].art;
 if(!a.length)return q.empty;
 if(a.length===1)return q.options[a[0]].art;
 const [i,j]=a, count=q.exclusive??q.options.length;
 return q.pair+i*(2*count-i-1)/2+j-i-1;
}
const month = 30 * 24 * 60 * 60 * 1000;
const main = document.querySelector('#main');
const dialog = document.querySelector('#dialog');
let kind = new URLSearchParams(location.search).get('quiz') === 'pillow' ? 'p' : 'm';
let state, view = 'hero', basket = [], showFreshHero = false;

function read(){
 try {
  const saved = JSON.parse(localStorage.getItem('beyosa-quiz-v3-'+kind));
  if(saved && Date.now()-saved.at < month && saved.step >= 0 && saved.step < route(saved.answers).length && Array.isArray(saved.answers)) return saved;
 }catch {}
 return null;
}
function save(){
 state.at = Date.now();
 try {localStorage.setItem('beyosa-quiz-v3-'+kind,JSON.stringify(state));}catch {}
}
function fresh(){
 showFreshHero = true; renderPage();
 state = {step:0,answers:data[kind].steps.map(s=>s.multi?[]:s.initial),complete:false};
 save(); showQuestion();
}
function demoSwitch(){
 const items=[['m','Матрасы'],['p','Подушки']];
 return `<nav class="demo-switch" aria-label="Переключить демо">${items.map(([id,label])=>`<button type="button" data-kind="${id}" aria-pressed="${kind===id}">${label}</button>`).join('')}${view==='results'?'<button class="mobile-cart" data-act="basket">Корзина</button>':''}</nav>`;
}
function showModal(markup){
 dialog.innerHTML = '<div class="modal-scroll"><button type="button" class="close" aria-label="Закрыть" data-act="close"><img src="assets/figma/Close.svg" alt=""></button>'+markup+'</div>'+demoSwitch();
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
  main.innerHTML=crumb+`<section class="results"><h1>Собрали подборку для вас</h1><p>Размеры уже выбраны. Проверьте их перед добавлением в корзину.</p><button class="primary" data-act="restart">Пройти заново</button><div class="products">${products.map(([art,name,price,oldPrice,tag],i)=>`<article class="product"><div class="product-visual ${pillows?'pillow':''}"><img src="assets/figma/product-${kind}${art}.webp" alt=""><div class="product-actions" ><button aria-pressed="false" aria-label="В избранное"><img src="assets/figma/Heart.svg" alt=""></button><button aria-pressed="false" aria-label="Сравнить"><img src="assets/figma/Scales.svg" alt=""></button></div></div><div class="product-copy"><div class="price"><strong>${money(price)}</strong><del>${money(oldPrice)}</del><span>-20%</span></div><h2>${name}</h2><span class="product-tag">${tag}</span><p class="meta">${size()}</p>${pillows?'':'<div class="spec">Уровень жесткости <span>средний / жесткий</span></div><div class="spec">Тип матраса <span>разносторонний</span></div>'}<div class="rating">★ ${pillows?(art===1?'4.7 · 5 отзывов':'5 · 1 отзыв'):'4,5 · 122 отзыва'}</div><button class="primary" data-add="${i}">В корзину</button></div></article>`).join('')}</div><p class="demo-note">Демонстрационная подборка</p></section>`;
  return;
 }
 const saved=showFreshHero?null:read();
 const heading=saved?(saved.complete?'У вас есть подборка':'Продолжим подбор?'):d.title;
 const description=saved?(saved.complete?'Мы сохранили вашу подборку на 30 дней.':'Ваши ответы сохранены. Вы можете вернуться к последнему вопросу в течение 30 дней.'):(pillows?'Ответьте на несколько вопросов о том, как вы спите. Подберём подушки Beyosa.':'Ответьте на несколько вопросов о себе и своих предпочтениях. Подберём матрасы Beyosa.');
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
 const d=data[kind],q=d.steps[current()];
 const unknown=kind==='p' && (state.step===0 || (route().length!==3 && state.step<3));
 const progress=route().map((_,i)=>`<span class="${i<=state.step?'active':''}"></span>`).join('');
 showModal(`<h2 class="modal-title" id="modal-title" tabindex="-1">${d.title}</h2><div class="question"><div class="question-copy"><p class="counter">Вопрос ${state.step+1}${unknown?'':' из '+route().length}</p><div class="progress ${unknown?'unknown':''}" aria-hidden="true">${progress}</div><h3 id="question-title">${q.title}</h3><p class="description">${q.help}</p><div class="answers ${q.multi?'multi':''}" role="group" aria-labelledby="question-title"></div>${q.multi?'<p class="remaining" aria-live="polite"></p>':''}<div class="controls">${state.step?'<button class="secondary" data-act="back">Предыдущий шаг</button>':''}<button class="primary" data-act="next">${state.step===route().length-1?'Показать подборку':'Далее'}</button></div></div><div class="scene" aria-live="polite"></div></div>`);
 updateQuestion();
}
function updateQuestion(focus){
 const q=data[kind].steps[current()],chosen=state.answers[current()];
 const list=dialog.querySelector('.answers'),offset=list.scrollTop;
 list.innerHTML=q.options.map((o,i)=>{
  const checked=q.multi?chosen.includes(i):chosen===i;
  const disabled=q.multi&&chosen.length===2&&!checked&&i!==q.exclusive;
  return `<button type="button" class="answer" data-option="${i}" aria-pressed="${checked}" ${disabled?'disabled':''}><span class="answer-copy">${o.label}${o.detail?`<small>${o.detail}</small>`:''}</span><span class="answer-mark" aria-hidden="true"><span class="tick">${checked?'<svg viewBox="0 0 12 12" fill="none"><path d="M2 6.25 4.75 9 10 3.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>':''}</span></span></button>`;
 }).join('');
 list.scrollTop=offset;
 if(focus!==undefined) list.querySelector(`[data-option="${focus}"]`)?.focus({preventScroll:true});
 if(q.multi) dialog.querySelector('.remaining').textContent=`Выбрано ${chosen.length} из 2`;
 dialog.querySelector('[data-act=next]').disabled=q.multi&&!chosen.length;
 const art=illustration(q,chosen),scene=dialog.querySelector('.scene');
 if(scene.dataset.art===String(art))return;
 scene.dataset.art=art;
 const picture=document.createElement('picture');
 picture.innerHTML=`<source media="(max-width:780px)" srcset="art/s${art}.webp"><img class="image-in" alt="" src="art/d${art}.webp">`;
 const show=()=>{if(scene.dataset.art===String(art)&&picture.parentNode!==scene)scene.replaceChildren(picture)};
 const img=picture.querySelector('img');
 img.onload=show;
 if(img.complete)show();
}
function select(i){
 const q=data[kind].steps[current()],old=state.answers[current()];
 if(!q.multi) state.answers[current()]=i;
 else if(old.includes(i)) state.answers[current()]=old.filter(x=>x!==i);
 else if(i===q.exclusive) state.answers[current()]=[i];
 else if(old.length<2) state.answers[current()]=[...old.filter(x=>x!==q.exclusive),i].sort((a,b)=>a-b);
 save();updateQuestion(i);
}
function size(){return kind==='m'?'160 × 200 см':'50 × 70 см';}
function money(value){
 return value.replace('₽','<svg aria-label="рублей" viewBox="0 0 12 14" width=".7em" height=".74em" style="vertical-align:baseline" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 14V1h4a3.3 3.3 0 0 1 0 6.6H0M0 10.5h8"/></svg>');
}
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
 if(button.closest('.product-actions')){button.setAttribute('aria-pressed',button.getAttribute('aria-pressed')!=='true');return;}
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
 if(button.id==='basket'||button.dataset.act==='basket'){renderBasket();return;}
 switch(button.dataset.act){
  case 'start':begin();break;
  case 'restart':view='hero';fresh();break;
  case 'close':dialog.close();break;
  case 'back':state.step--;save();showQuestion();break;
  case 'next':
   if(state.step===route().length-1){finishQuiz();break;}
   state.step++;save();showQuestion();break;
 }
});
dialog.addEventListener('close',()=>{if(view==='hero'&&showFreshHero){showFreshHero=false;renderPage();}});
renderPage();
