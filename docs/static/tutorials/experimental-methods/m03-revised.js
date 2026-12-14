/* Ideal linear-elastic DCB. Force is per arm, opening is relative. N and mm, G and R in J/m². */
(() => {
  'use strict';
  const $ = name => document.getElementById('M03-' + name);
  if (!$('panel')) return;
  const zh = document.documentElement.lang.startsWith('zh');
  const t = (cn,en) => zh ? cn : en;
  const B = 20, E = 70000, h = 2, a0 = 30, R = 300;
  const C = a => 8*a**3/(E*B*h**3);
  const G = (p,a) => 1000*12*p**2*a**2/(E*B**2*h**3);
  const p0 = Math.sqrt((R/1000)*E*B**2*h**3/(12*a0**2));
  const d0 = p0*C(a0);
  const relation = r => Math.abs(r-1) < 1e-11 ?
    t('当前驱动力等于阻力','Driving force equals resistance') : r>1 ?
    t('当前驱动力高于阻力','Driving force exceeds resistance') :
    t('当前驱动力低于阻力','Driving force is below resistance');
  const load = 'var(--hold)', opening = 'var(--fixed)', ink = 'var(--ink)', green = 'var(--accent)';
  const num = (v,n) => +v.toFixed(n);
  function readout(key, value, unit, n) {
    const label = num(value,n)+' '+unit;
    $(key+'-value').textContent = label;
    $(key).setAttribute('aria-valuetext',label);
  }
  function stroke(d,c,w=2,style='') {
    return '<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+
      '" stroke-linecap="round" stroke-linejoin="round" fill="none" '+style+'/>';
  }
  function label(x,y,name,anchor='middle',color=ink,size=15) {
    return '<text text-anchor="'+anchor+'" x="'+x+'" y="'+y+'" fill="'+color+'" font-size="'+size+'">'+name+'</text>';
  }
  function dot(x,y,color,r=5) {
    return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'" stroke="var(--paper)" stroke-width="1.4"/>';
  }
  function beam(key,a,p,d) {
    // Both arms use the same free-end displacement scale and cubic bending profile.
    const span = 4.5*a, tip = 29+span, dev = 15*d/d0, force = 22*p/p0, height = 11;
    let s = stroke('M29 78H'+tip,'var(--muted)',1.6,'stroke-dasharray="4 5"');
    for (const sign of [-1,1]) {
      const sy = 78+sign*dev, dy = sign*height;
      const profile = 'M29 '+sy+' C'+(29+span/3)+' '+(78+sign*dev/2)+' '+(tip-span/3)+' 78 '+tip+' 78 H280 v'+dy+
        ' H'+tip+' C'+(tip-span/3)+' '+(78+dy)+' '+(29+span/3)+' '+(78+dy+sign*dev/2)+' 29 '+(sy+dy)+'Z';
      s += '<path d="'+profile+'" fill="#85cdc1" stroke="#285969" stroke-width="2"/>';
      const top = sy+dy+3*sign, end = top+sign*force;
      const head = Math.min(7,force*.6);
      s += stroke('M29 '+top+'V'+end+'m-4 '+(-sign*head)+'L29 '+end+'l4 '+(-sign*head),'currentColor',3);
    }
    s += stroke('M'+tip+' 78H280','#203f50',3)+dot(tip,78,'currentColor',5.7);
    $(key+'-beam').innerHTML = s;
  }
  function plot(svg,left,right,top,ticks,curves,a,marks,initial) {
    const x=v=>43+312*(v-left)/(right-left), y=r=>181-152*r/top;
    let s = label(9,17,'G/R','start')+label(358,216,'a / mm','end',ink,14);
    for (const val of [0,top]) {
      s += stroke('M43 '+y(val)+'H355','var(--line)',1.1);
      s += label(35,y(val)+5,num(val,1),'end');
    }
    s += stroke('M43 29V181H355',ink,1.4);
    for (const val of ticks) {
      s += stroke('M'+x(val)+' 181v4',ink,1.2)+label(x(val),200,val,'middle',ink,14);
    }
    s += stroke('M43 '+y(1)+'H355',green,2,'stroke-dasharray="6 5"');
    if(top<7) s+=label(35,y(1)+5,'1','end',green);
    s += label(352,15,'G = R','end',green,14)+stroke('M263 10h36',green,2,'stroke-dasharray="6 5"');
    if (!initial) {
      for (const [fn,color] of curves) {
        const path = [];
        for(let i=0;i<=140;i++){
          const v=left+(right-left)*i/140;
          path.push(num(x(v),2)+' '+num(y(fn(v)),2));
        }
        s += stroke('M'+path.join(' L'),color,3);
      }
      s += stroke('M'+x(a)+' 29V181','var(--muted)',1.3,'stroke-dasharray="3 4"');
    }
    for (const [v,c] of marks) s+=dot(x(a),y(v),c,5.5);
    svg.innerHTML=s;
  }
  let shown=false, pair=null, baseline;
  function compare(){
    const a = +$('advance').value;
    if(a>a0) shown=true;
    const left=r=>(r/a0)**2, right=r=>(a0/r)**4;
    const p=d0/C(a), d=p0*C(a);
    pair={crack:a,shown,load:{force:p0,opening:d,ratio:left(a)},opening:{force:p,opening:d0,ratio:right(a)}};
    readout('advance',a,'mm',1);
    beam('force',a,p0,d);
    beam('fixed',a,p,d0);
    for(const [key,side,state,trend] of [
      ['force','left',pair.load,t('微小扩展使驱动力增大','A small extension increases the driving force')],
      ['fixed','right',pair.opening,t('微小扩展使驱动力减小','A small extension decreases the driving force')]
    ]) {
      $(key+'-text').innerHTML=relation(state.ratio)+(shown?'<span>'+trend+'</span>':'');
      for(const [val,amount,precision] of [['force',state.force,3],['opening',state.opening,4],['release',state.ratio*R,2],['ratio',state.ratio,4]]) {
        $(side+'-'+val).textContent=amount.toFixed(precision);
      }
    }
    plot($('plot'),a0,40,2,[30,32,34,36,38,40],[[left,load],[right,opening]],a,
      a===a0 ? [[1,ink]] : [[left(a),load],[right(a),opening]],!shown);
    $('hint').hidden=shown;
  }
  const initialState = () => ({crack:30,mode:'load',load:60,opening:60*C(30)});
  function sweep(){
    const {crack:a,mode}=baseline;
    const held=mode==='load';
    const force=held ? baseline.load : baseline.opening/C(a);
    const actualOpening=held ? C(a)*force : baseline.opening;
    const releaseRate=G(force,a), ratio=releaseRate/R, strain=actualOpening/(2*a);
    const outside=strain>.05+1e-12;
    Object.assign(baseline,{load:force,opening:actualOpening,force,actualOpening,releaseRate,ratio,outside});
    $('mode').value=mode;
    for (const [key,unit,n] of [['crack','mm',1],['load','N',2],['opening','mm',4]]) {
      const active=key==='crack'||key===mode;
      $(key+'-control').hidden=!active;
      if(active) {
        $(key).value=baseline[key];
        readout(key,baseline[key],unit,n);
      }
    }
    const calc=v=>G(held?force:actualOpening/C(v),v)/R;
    const top=Math.max(2,Math.ceil(1.07*Math.max(calc(25),calc(60))));
    plot($('scan-plot'),25,60,top,[25,30,35,40,45,50,55,60],[[calc,held?load:opening]],a,[[ratio,held?load:opening]],false);
    $('warning').hidden=!outside;
    $('values').innerHTML='P = '+num(force,3)+' N · δ = '+num(actualOpening,4)+' mm<br>G = '+
      num(releaseRate,2)+' J/m² · G/R = '+num(ratio,4)+'<br>δ/(2a) = '+num(100*strain,3)+'%'+
      (outside?'':'<strong>'+relation(ratio)+'</strong>');
    return {...baseline};
  }
  function allowed(key,v) {
    return Number.isFinite(v) && v>=+$(key).min && v<=+$(key).max;
  }
  function set(changes={}){
    const mode=changes.mode??baseline.mode;
    if(!['load','opening'].includes(mode))return {...baseline};
    const a=Number(changes.crack??baseline.crack);
    const v=Number(changes[mode]??baseline[mode]);
    // A linked control may be outside its slider domain. Keep the original state in that case.
    if(!allowed(mode,v)||!allowed('crack',a)){
      $('range-note').hidden=false;
      $('mode').value=baseline.mode;
      return {...baseline};
    }
    $('range-note').hidden=true;
    baseline={...baseline,crack:a,mode,[mode]:v};
    return sweep();
  }
  function resetComparison(){
    shown=false;
    $('advance').value=a0;
    $('panel').querySelectorAll('input[name="M03-prediction"]').forEach(opt=>opt.checked=false);
    $('calculation').open=false;
    compare();
  }
  function reset(){
    resetComparison();
    $('sweep').open=false;
    $('answer').open=false;
    $('range-note').hidden=true;
    baseline=initialState();
    return sweep();
  }
  $('advance').addEventListener('input',compare);
  $('reset').addEventListener('click',resetComparison);
  $('mode').addEventListener('change',evt=>set({mode:evt.target.value}));
  for (const key of ['crack','load','opening']){
    $(key).addEventListener('input',evt=>set({[key]:+evt.target.value}));
  }
  for(const action of $('panel').querySelectorAll('[data-point]')){
    action.addEventListener('click',()=>set({mode:'load',crack:+action.dataset.point,load:60}));
  }
  window.CourseLab={set,reset,state:()=>({...baseline}),comparison:()=>({crack:pair.crack,shown,load:{...pair.load},opening:{...pair.opening}})};
  reset();
})();