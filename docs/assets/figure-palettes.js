/* White-paper previews: illustrative coordinates and series only, no measurement data. */
(() => {
  'use strict';
  const root = document.documentElement;
  const lab = document.getElementById('figure-palettes');
  if (!lab) return;
  const cn = root.lang.startsWith('zh');
  const tr = (a, b) => cn ? a : b;
  const notes = {
  "fig-original": [
    "蛋白用深、中、浅三阶蓝。口袋浅蓝取自白底合成效果，面板底色和图例沿用原始色值。",
    "Three blues for the protein. Pocket fill is sampled on white; the legend and panel use the original colors."
  ],
  "fig-frost": [
    "冰蓝和杏橙突出两组差异，浅灰留给背景或未确定的状态。",
    "Cool blue and apricot separate two groups; soft grey recedes behind them."
  ],
  "fig-tide": [
    "深青与靛蓝压低背景，琥珀色突出干预组或关键步骤。",
    "Deep teal and indigo anchor a figure, with amber for the intervention or key step."
  ],
  "fig-grove": [
    "以松绿标记基线，莓红标记处理组，适合多条件对照图。",
    "Pine for a control and berry for a treatment, with two supporting series."
  ],
  "fig-lilac": [
    "紫色与青绿区分两条路径，橘色只强调变化位置。",
    "Violet and jade separate pathways; tangerine marks the change."
  ],
  "fig-print": [
    "深蓝与朱橙适合小尺寸图。折线另用点形和线型区分，方便灰度阅读。",
    "Navy and vermilion add tonal separation. Line styles and markers also distinguish series in grayscale."
  ]
};
  const fields = ['fixed','mutable','masked','bond','note','tint','blue','mid','pale','pocket'];
  const roles = cn ? ['固定部分','可变部分','遮蔽部分','显露的键','蓝灰注释','面板底色','蛋白深蓝','蛋白中蓝','蛋白浅蓝','口袋浅蓝'] :
    ['Fixed','Mutable','Masked','Revealed bond','Annotation','Panel fill','Protein · deep','Protein · mid','Protein · pale','Pocket fill'];
  const order = [6,7,8,9,5,0,1,2,3,4];
  const views = [tr('分子示意','Molecule'),tr('折线图','Lines'),tr('柱状图','Bars')];
  const icon = path => '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="none" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.7">' + path + '</svg>';
  const tick = icon('<path d="m4 12 5 5L20 6"/>');
  const copy = icon('<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1"/>');
  const download = icon('<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>');
  const ring = icon('<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor"/>');

  // The same static, self-contained SVG is shown on screen and saved to disk.
  function draw(view, inks, name) {
    name=name.replaceAll('&','&amp;');
    const [fixed, mutable, masked, bond, note, tint, blue, mid, pale, pocket] = inks;
    const series = [blue, fixed, mutable, masked, bond];
    const txt = (x,y,s,anchor='middle',size=15) =>
      '<text x="'+x+'" y="'+y+'" fill="'+note+'" font-family="Arial, sans-serif" font-size="'+size+'" text-anchor="'+anchor+'">'+s+'</text>';
    const line = (x,y,a,b,color,width=1,more='') =>
      '<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+color+'" stroke-width="'+width+'" '+more+'/>';
    const dot = (x,y,c,r=5.6) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="white" stroke-width="1.4"/>';
    const marker = (k,x,y) => {
      const a = '<g transform="translate('+x+' '+y+')" stroke="white" stroke-width="1.4" fill="'+series[k]+'">';
      return a + ['<circle r="6"/>','<rect x="-5.7" y="-5.7" width="11.4" height="11.4" rx="1"/>',
        '<path d="M0-7 7 0 0 7-7 0Z"/>','<path d="M0-7 7 6H-7Z"/>','<path d="M-6-2H-2V-6H2V-2H6V2H2V6H-2V2H-6Z"/>'][k]+'</g>';
    };
    function proteinSketch() {
      // A hand-drawn ribbon schematic, not a projection of a protein structure.
      let s='<defs><linearGradient id="protein-ramp" x1="0" x2="1" y1="0" y2=".18">'+
        '<stop offset="0" stop-color="'+blue+'"/><stop offset=".54" stop-color="'+mid+'"/>'+
        '<stop offset="1" stop-color="'+pale+'"/></linearGradient></defs>';
      s+='<g transform="translate(103 95)" fill="none" stroke-linecap="round" stroke-linejoin="round">';
      const trace='M-75-8C-76-49-47-45-59-22S-91 5-74 30S-22 64-25 44S-59 17-42-2S-63-57-16-62S27-20 42-29S76-52 76-17S37 23 59 44S-27 82-15 43S36 58 18 32';
      s+='<path d="'+trace+'" stroke="'+note+'" stroke-width="3.3"/><path d="'+trace+'" stroke="url(#protein-ramp)" stroke-width="2.35" stroke-linecap="round"/>';
      [[-72,-11,-29,.94],[-51,28,13,.83],[-11,-44,16,.86]].forEach(([x,y,r,k],i)=>{
        const base=i===0?blue:mid;
        s+='<g transform="translate('+x+' '+y+') rotate('+r+') scale('+k+')" stroke="'+note+'" stroke-width=".8">';
        for(let j=0;j<3;j++){
          s+='<path transform="translate('+(j*18)+' 0)" d="M-1-13Q7-18 14-6L20 12Q13 18 6 7Z" fill="'+blue+'"/>';
          s+='<path transform="translate('+(j*18)+' 0)" d="M-4 9Q1-16 12-15L22-12Q10-10 6 13Z" fill="'+base+'"/>';
        }
        s+='</g>';
      });
      for(let j=0;j<3;j++) {
        const y=-2+j*17;
        s+='<path transform="translate('+(j===1?72:17)+' '+y+') scale('+(j===1?-1:1)+' 1) rotate(-13)" d="M0-4H39V-8L57 0 39 8V4H0Z" fill="'+[mid,pale,pale][j]+'" stroke="'+note+'" stroke-width="1.1"/>';
      }
      s+='<circle cx="-11" cy="2" r="22" fill="#fff" fill-opacity=".77" stroke="'+note+'" stroke-width="1.4"/>';
      for (const [x,y,a,b,c] of [[-27,8,-18,-6,fixed],[-18,-6,-5,1,bond],[-5,1,2,-8,mutable],[-5,1,-9,14,mutable]]) {
        s+=line(x,y,a,b,c,3)+dot(x,y,c,3.3)+dot(a,b,c,3.3);
      }
      return s+'</g>'+txt(103,198,'Protein','middle',16);
    }
    function molecule(stage) {
      // Unpublished molecular coordinates never enter this abstract drawing.
      const outline='M-81 -2C-84 -35 -56 -32 -45 -57S-7 -75 16 -62S58 -74 68 -41S98 4 76 26S72 67 36 62S-2 82 -32 64S-87 45 -78 17Z';
      const core=[[-72,17],[-47,3],[-47,-23],[-24,-36],[-1,-23],[-1,3],[-24,16]];
      const site=[[-24,42],[0,56],[23,42],[23,16],[46,3],[68,16],[46,-23],[68,-36]];
      const active=stage===0?0:site.length;
      let s='<g transform="translate('+(103+207*(stage===0?1:2))+' 95)" stroke-linecap="round" stroke-linejoin="round">';
      s+='<path d="'+outline+'" fill="'+pocket+'"/><path transform="scale(.88)" d="'+outline+'" fill="white" fill-opacity=".6" stroke="'+note+'" stroke-opacity=".19" stroke-width="1.25"/>';
      for(const [a,b] of [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,1]]) s+=line(...core[a],...core[b],fixed,4.3);
      const endpoints=site.concat(core);
      for (const [a,b] of [[0,14],[0,1],[1,2],[2,3],[3,13],[3,4],[4,5],[4,6],[6,7]]) {
        const shown=(a>=8||a<active)&&(b>=8||b<active);
        if(shown) s+=line(...endpoints[a],...endpoints[b],bond,4);
        else if(stage===0) s+=line(...endpoints[a],...endpoints[b],masked,1.7,'stroke-dasharray="3 5"');
      }
      core.forEach(([x,y])=>{s+=dot(x,y,fixed)});
      site.forEach(([x,y],i)=>{s+=i<active ? dot(x,y,mutable,6.2) : '<circle cx="'+x+'" cy="'+y+'" r="4.5" fill="white" stroke="'+masked+'" stroke-width="2.7"/>'});
      return s+'</g>'+txt(103+207*(stage===0?1:2),198,stage===0?'Masked':'Revealed','middle',16);
    }
    const lines = [
      [58,46,32,47,35,31,51],
      [140,105,104,78,57,42,29],[158,142,122,124,95,75,62],
      [77,91,98,138,119,145,151],[122,113,72,56,83,104,98]
    ];
    function chart() {
      let s='<rect x="62" y="17" width="522" height="164" fill="'+tint+'" fill-opacity=".42"/>';
      for(let i=0;i<5;i++) {
        const y=17+41*i;
        s+=line(62,y,584,y,note,1,'stroke-opacity=".17"')+txt(49,y+5,(1-i*.25).toFixed(2),'end',14);
      }
      s+=line(62,17,62,181,note,1.4)+line(62,181,584,181,note,1.4);
      if(view===1) {
        const x=i=>78+i*82;
        for(let j=0;j<7;j++)s+=txt(x(j),203,j);
        lines.forEach((pts,k)=>{
          s+='<polyline points="'+pts.map((n,j)=>x(j)+','+n).join(' ')+'" fill="none" stroke="'+series[k]+'" stroke-width="3.3" stroke-dasharray="'+['none','9 4','2 5','12 4 3 4','5 4'][k]+'" stroke-linejoin="round" stroke-linecap="round"/>';
          pts.forEach((n,j)=>{s+=marker(k,x(j),n)});
        });
      } else {
        for(let j=0;j<4;j++){
          const x=127+j*130;
          for(let k=0;k<5;k++){
            const y=lines[k][j*2];
            s+='<rect x="'+(x-51+k*21)+'" y="'+y+'" width="18" height="'+(181-y)+'" fill="'+series[k]+'" rx="1.5"/>';
          }
          s+=txt(x,203,'ABCD'[j]);
        }
      }
      return s;
    }
    let art=view===0?proteinSketch()+molecule(0)+molecule(2):chart();
    let legend='';
    const names=view===0?['Protein','Fixed','Mutable','Masked','Revealed bond']:['Series A','Series B','Series C','Series D','Series E'];
    names.forEach((n,i)=>{
      const x=[24,139,238,352,465][i];
      if(view===0) legend+=i===0 ?
        [blue,mid,pale].map((c,j)=>'<rect x="'+(14+8*j)+'" y="237" width="8" height="14" fill="'+c+'"/>').join(''):
        i===4?line(x-11,244,x+11,244,bond,4):i===3?
          '<circle cx="'+x+'" cy="244" r="5" fill="white" stroke="'+masked+'" stroke-width="2.7"/>':dot(x,244,series[i],6.5);
      else if(view===1) legend+=marker(i,x,244);
      else legend+='<rect x="'+(x-6)+'" y="238" width="12" height="12" fill="'+series[i]+'"/>';
      legend+=txt(x+(i===0?21:15),249,n,'start',15);
    });
    return '<svg xmlns="http://www.w3.org/2000/svg" width="930" height="408" viewBox="0 0 620 272" role="img" aria-label="'+name+' · '+views[view]+'">'+
      '<title>'+name+' · '+views[view]+'</title><desc>Illustrative example only. No experimental data.</desc>'+
      '<rect width="620" height="272" fill="#fff"/>'+art+
      line(16,220,604,220,note,1,'stroke-opacity=".16"')+legend+'</svg>';
  }

  function setup({detail:options}) {
    const host=lab.querySelector('.fp-studio');
    const all=options.map(([id,name])=>{
      const swatch=document.querySelector('[data-swatch="'+id+'"]');
      const style=getComputedStyle(swatch);
      const ink=fields.map(s=>style.getPropertyValue('--fig-'+s).trim().toUpperCase());
      return {id,name,ink};
    });
    const strips=a=>'<span class="fp-strip" aria-hidden="true">'+[a[6],...a.slice(0,4)].map(c=>'<i style="background:'+c+'"></i>').join('')+'</span>';
    host.innerHTML=
      '<div class="fp-top"><div class="fp-sets" role="group" aria-label="'+tr('选择配色','Select a palette')+'">'+
        all.map(({name,ink},i)=>'<button type="button" data-set="'+i+'" aria-pressed="false">'+strips(ink)+
          '<span>'+name+'</span>'+tick+'</button>').join('')+'</div>'+
      '<div class="fp-preview"><div class="fp-toolbar">'+
        '<div class="fp-views" role="group" aria-label="'+tr('图表示例','Figure type')+'">'+
        views.map((s,i)=>'<button type="button" data-view="'+i+'" aria-pressed="false">'+s+'</button>').join('')+'</div>'+
        '<span class="fp-demo">'+tr('示意图 · 白底','Demo · White paper')+'</span></div>'+
        '<div class="fp-canvas"></div><p class="fp-description"></p></div></div>'+
      '<div class="fp-chips" role="group" aria-label="'+tr('复制单个色值','Copy one color')+'"></div>'+
      '<div class="fp-tools"><div class="fp-export">'+
        '<select aria-label="'+tr('复制格式','Copy format')+'"><option value="hex">HEX</option><option value="python">Python</option><option value="r">R</option></select>'+
        '<button type="button" class="fp-copy">'+copy+tr('复制整组','Copy set')+'</button></div>'+
        '<a class="fp-save" download>'+download+tr('下载 SVG','Save SVG')+'</a>'+
        '<button type="button" class="fp-use"></button></div>'+
        '<div role="status" class="fp-status" aria-live="polite"></div>'+
        '<textarea class="fp-manual" readonly hidden aria-label="'+tr('手动复制','Copy manually')+'"></textarea>';
    const find=key=>host.querySelector('.fp-'+key);
    let themeId=root.dataset.palette;
    const selected=all.findIndex(p=>p.id===themeId);
    let at=Math.max(0,selected), view=0, timer, action=0, blobUrl;
    const status=find('status'), manual=find('manual'), choices=[...host.querySelectorAll('[data-set]')];
    const chartButtons=[...host.querySelectorAll('[data-view]')], use=find('use'), save=find('save');
    const format=host.querySelector('select');
    const clear=()=>{ action++; clearTimeout(timer); manual.hidden=true;status.textContent=''; };
    const tell=s=>{
      clearTimeout(timer);
      status.textContent=s;
      timer=setTimeout(()=>{status.textContent='';},2700);
    };
    const write=async (value,notice)=>{
      clear();
      const ticket=action;
      try {
        await navigator.clipboard.writeText(value);
        if(ticket===action) tell(notice);
      } catch (_) {
        if(ticket!==action)return;
        manual.hidden=false;
        manual.value=value;
        manual.focus(); manual.select();
        status.textContent=tr('浏览器未允许自动复制，请复制已选中的文本。','Clipboard unavailable. Copy the selected text below.');
      }
    };
    function code() {
      const arr=all[at].ink;
      const entries=ids=>ids.map(k=>'"'+arr[k]+'"').join(', ');
      const ramp=entries([6,7,8]), marks=entries([0,1,2,3]);
      const extras=['pocket','annotation','panel_fill'].map((key,i)=>{
        const sep=format.value==='r'?' <- ':' = ';
        return key+sep+'"'+arr[[9,4,5][i]]+'"';
      });
      const payload=format.value==='python' ?
        ['protein_ramp = ['+ramp+']', '# Fixed, mutable, masked, revealed bond',
          'colors = ['+marks+']', 'series = [protein_ramp[0], *colors]', ...extras] :
        ['protein_ramp <- c('+ramp+')','colors <- c('+fields.slice(0,4).map((k,i)=>k+' = "'+arr[i]+'"').join(', ')+')',
          'series <- c(protein = protein_ramp[1], colors)', ...extras];
      return format.value==='hex' ? order.map(i=>arr[i]).join(', ') : payload.join('\n');
    }
    function paintChart() {
      chartButtons.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===view)));
      const {id,ink,name}=all[at], svg=draw(view,ink,name);
      find('canvas').innerHTML=svg;
      if(blobUrl) URL.revokeObjectURL(blobUrl);
      blobUrl=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));
      save.href=blobUrl;
      save.download=id+'-'+['molecule','lines','bars'][view]+'.svg';
      save.setAttribute('aria-label',tr('下载 SVG','Save SVG')+' · '+name+' · '+views[view]);
    }
    function refreshTheme() {
      const applied=root.dataset.palette===all[at].id;
      use.innerHTML=(applied?tick:ring)+(applied?tr('当前网页配色','Current theme'):tr('用作网页配色','Use as theme'));
      use.disabled=applied;
    }
    function render(){
      clear();
      const {id,ink,name}=all[at];
      choices.forEach((btn,i)=>btn.setAttribute('aria-pressed',String(at===i)));
      find('description').textContent=notes[id][cn?0:1];
      // Role names describe the source legend, not the placeholder data series.
      find('chips').innerHTML=order.map(i=>{
        const c=ink[i];
        const title=tr('复制','Copy')+' '+roles[i]+' '+c;
        return '<button type="button" data-hex="'+c+'" title="'+title+'" aria-label="'+title+'">'+
          '<span class="fp-sample" style="background:'+c+'"></span>'+
          '<span class="fp-role">'+roles[i]+'</span><span class="fp-value">'+c+copy+'</span></button>';
      }).join('');
      paintChart();
      refreshTheme();
    }
    choices.forEach((btn,i)=>btn.addEventListener('click',()=>{at=i;render()}));
    chartButtons.forEach((btn,i)=>btn.addEventListener('click',()=>{view=i;clear();paintChart()}));
    find('chips').addEventListener('click',e=>{
      const chip=e.target.closest('button[data-hex]');
      if(chip)write(chip.dataset.hex,tr('已复制 ','Copied ')+chip.dataset.hex);
    });
    format.addEventListener('change',clear);
    find('copy').addEventListener('click',()=>write(code(),tr('已复制整组颜色 · ','Copied palette · ')+all[at].name+' / '+format.selectedOptions[0].textContent));
    use.addEventListener('click',()=>{
      lab.dispatchEvent(new CustomEvent('apply-figure-palette',{detail:all[at].id}));
      tell(tr('已应用到网页 · ','Site theme · ')+all[at].name);
    });
    window.addEventListener('ly-appearance',()=>{
      if(themeId===root.dataset.palette) return;
      themeId=root.dataset.palette;
      const chosen=all.findIndex(p=>p.id===themeId);
      if(chosen!==-1&&chosen!==at){at=chosen;render();}
      else refreshTheme();
    });
    render();
  }
  lab.addEventListener('figure-options', setup, {once:true});
})();
