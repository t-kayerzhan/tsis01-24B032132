const Adventure = (() => {
  const $ = id => document.getElementById(id);
  const create = (tag, text, cls) => { const e=document.createElement(tag); if(text) e.textContent=text; if(cls)e.className=cls; return e; };
  const ids=['intro','education','subjects','activities','projects','plans','contact','privacy'];
  const positions=[[12,70],[30,49],[48,23],[68,65],[78,27],[88,82],[29,82],[10,25]];
  const skillDescriptions={
    Java:['Object-oriented application development','Объектно-ориентированная разработка','Объектіге бағытталған әзірлеу'],
    Python:['Automation and data analysis','Автоматизация и анализ данных','Автоматтандыру және деректерді талдау'],
    'C++':['Systems programming','Системное программирование','Жүйелік бағдарламалау'],
    Dart:['Language for Flutter apps','Язык для приложений Flutter','Flutter қосымшаларының тілі'],
    JavaScript:['Interactive web behaviour','Интерактивность сайтов','Веб-интерактивтілік'],
    TypeScript:['Typed JavaScript development','Типизированный JavaScript','Типтелген JavaScript'],
    Flutter:['Cross-platform mobile UI','Кроссплатформенный мобильный интерфейс','Кросс-платформалы мобильді интерфейс'],
    Angular:['Component-based web apps','Компонентные веб-приложения','Компоненттік веб-қосымшалар'],
    React:['Component-based interfaces','Компонентные интерфейсы','Компоненттік интерфейстер'],
    HTML:['Semantic page structure','Семантическая структура страницы','Беттің семантикалық құрылымы'],
    CSS:['Responsive visual styling','Адаптивное оформление','Бейімделгіш дизайн'],
    SQL:['Relational data queries','Запросы к реляционным данным','Реляциялық деректер сұраулары'],
    PostgreSQL:['Relational database system','Реляционная СУБД','Реляциялық деректер қоры'],
    Pandas:['Tabular data analysis','Анализ табличных данных','Кестелік деректерді талдау'],
    NumPy:['Numerical array operations','Численные операции с массивами','Массивтермен сандық операциялар'],
    Matplotlib:['Data visualisation','Визуализация данных','Деректерді визуалдау'],
    'Scikit-learn':['Machine learning tools','Инструменты машинного обучения','Машиналық оқыту құралдары'],
    Git:['Version control','Контроль версий','Нұсқаларды басқару'],
    GitHub:['Repository collaboration','Совместная работа с репозиториями','Репозиторийлермен бірлескен жұмыс'],
    Excel:['Spreadsheet analysis','Анализ электронных таблиц','Электрондық кестелерді талдау'],
    Django:['Python web backend','Веб-бэкенд на Python','Python веб-бэкенді'],
    'Django REST Framework':['REST API development','Разработка REST API','REST API әзірлеу']
  };
  let lang='en', gallery=[], active=0, opener;
  const dialog=$('detail-dialog');
  function button(text,fn,cls='btn'){const b=create('button',text,cls);b.type='button';b.addEventListener('click',fn);return b;}
  function open(title, content, controls=[]){
    if(!dialog.open) opener=document.activeElement;
    $('detail-title').textContent=title;$('detail-content').replaceChildren(content);$('detail-controls').replaceChildren(...controls);
    $('detail-close').textContent=EXTRA[lang].close;
    if(!dialog.open)dialog.showModal();
    $('detail-close').focus();
  }
  $('detail-close').onclick=()=>dialog.close();
  dialog.addEventListener('close',()=>{if(opener?.isConnected)opener.focus();});
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  dialog.addEventListener('keydown',e=>{if(gallery.length>1&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();showPhoto(active+(e.key==='ArrowRight'?1:-1));}});
  function showPhoto(i){active=(i+gallery.length)%gallery.length;const item=gallery[active];const img=create('img');img.src=item.src;img.alt=item.alt;const x=EXTRA[lang];open(item.alt,img,gallery.length>1?[button(x.prev,()=>showPhoto(active-1)),create('span',`${active+1} / ${gallery.length}`),button(x.next,()=>showPhoto(active+1))]:[]);}
  function photo(items,i){gallery=items;showPhoto(i);}
  function render(l){
    lang=l;const x=EXTRA[l], d=T[l].sections;
    const bookshelf=$('bookshelf');bookshelf.replaceChildren();
    d.subjects.subjectsList.forEach((name,i)=>{
      const b=button(name,()=>{gallery=[];const page=create('div',null,'book-page');x.courses[i].forEach((s,j)=>{page.append(create('h3',[x.overview,x.topics,x.practice,x.reflection][j]),create('p',s));});open(name,page);},'book-spine');b.style.setProperty('--book-color',['#536444','#815744','#4b6470','#756341','#624f70'][i%5]);b.prepend(create('span',String(i+1).padStart(2,'0'),'book-number'));bookshelf.append(b);
    });
    const inv=$('inventory');inv.replaceChildren();$('skill-note').textContent=x.skillHint;
    const skills=d.subjects.skills;
    const cat=[['langs',skills.langs],['web',skills.web],['backend',skills.tools.filter(n=>n.startsWith('Django'))],['database',skills.data.filter(n=>['SQL','PostgreSQL'].includes(n))],['data',skills.data.filter(n=>!['SQL','PostgreSQL'].includes(n))],['tools',skills.tools.filter(n=>!n.startsWith('Django'))]];
    cat.forEach(([k,items],i)=>{const group=create('div',null,'inventory-group');group.append(create('h4',d.subjects[k+'Title'] || ({en:{backend:'Backend',database:'Databases'},ru:{backend:'Бэкенд',database:'Базы данных'},kk:{backend:'Бэкенд',database:'Деректер қорлары'}}[l][k])));const slots=create('div',null,'slots');items.forEach((name,j)=>{const b=button(name,()=>inspect(),'skill-slot');const icon=create('span',['⌘','▣','⚒','▤','◈','⚒'][i],'skill-symbol');icon.setAttribute('aria-hidden','true');b.prepend(icon);function inspect(){const desc=skillDescriptions[name]?.[['en','ru','kk'].indexOf(l)] || [['Programming language','Web or mobile development','Data and analytics','Development tool'],['Язык программирования','Веб или мобильная разработка','Данные и аналитика','Инструмент разработки'],['Бағдарламалау тілі','Веб немесе мобильді әзірлеу','Деректер және талдау','Әзірлеу құралы']][['en','ru','kk'].indexOf(l)][Math.min(i,3)];$('skill-note').textContent=name+' — '+desc;}b.addEventListener('focus',inspect);b.addEventListener('mouseenter',inspect);slots.append(b);});group.append(slots);inv.append(group);});
    const journal=$('quest-journal');journal.replaceChildren();x.quests.forEach((q,i)=>{const a=create('article',null,'quest-entry');a.append(create('span',String(i+1).padStart(2,'0'),'quest-stamp'),create('h3',q[0]),create('strong',q[1]),create('p',q[2]));journal.append(a);});
    const memories=$('memory-gallery');memories.replaceChildren();
    const photos=[1,2,3].map(i=>({src:'assets/memories/wt-0'+i+'.jpg',alt:x.memories+' · '+i}));
    photos.forEach((item,i)=>{const b=button('',()=>photo(photos,i),'memory-photo');const im=create('img');im.src=item.src;im.alt=item.alt;im.loading='lazy';b.append(im,create('span',item.alt));memories.append(b);});
    const interests=$('interest-stickers');interests.replaceChildren();x.interests.forEach((s,i)=>interests.append(create('span',['▤','✎','∑','❄','▲','♫','★','▣'][i]+'  '+s)));
    const pins=$('map-pins');pins.replaceChildren();ids.forEach((id,i)=>{const a=create('a',null,'map-pin');a.href='#'+id;a.dataset.location=id;a.style.left=positions[i][0]+'%';a.style.top=positions[i][1]+'%';a.append(create('span',String(i+1),'pin-number'),create('span',d[id].heading,'pin-label'));pins.append(a);});
  }
  function progress(visited){document.querySelectorAll('.map-pin').forEach(a=>{const yes=visited.includes(a.dataset.location);a.classList.toggle('visited',yes);a.querySelector('.pin-number').textContent=yes?'✓':String(ids.indexOf(a.dataset.location)+1);a.setAttribute('aria-label',T[lang].sections[a.dataset.location].heading+' — '+EXTRA[lang][yes?'visited':'unvisited']);});}
  return {render,progress,photo};
})();
