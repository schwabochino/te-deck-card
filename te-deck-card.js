/* te-deck-card v2.17 · Home Assistant card in the style of Teenage Engineering.
   Display, round keys with LEDs, faders, numpad, radio/news display, room pads, meters.
   https://github.com/schwabochino/te-deck-card · MIT License · see CHANGELOG.md */
const STYLE=`
:host{display:block}
*{box-sizing:border-box}
.panel{background:#E9E9E5;color:#141414;border:1px solid #cfcfca;border-radius:12px;padding:16px 16px 14px;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;text-transform:lowercase;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.mono{font-family:ui-monospace,"SF Mono",Menlo,Consolas,monospace}
.head{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:12px}
.head .t{font-weight:700;font-size:14px;letter-spacing:.02em}
.head .s{font-size:10px;color:#6b6b66;margin-left:auto}
.head .nav{font-size:10px;color:#141414;margin-left:14px;padding:3px 8px;border:1px solid #141414;border-radius:999px;cursor:pointer}
.warn{display:none;background:#E5392B;color:#fff;border-radius:6px;padding:7px 10px;font-size:12px;letter-spacing:.03em;margin-bottom:10px;line-height:1.4}
.warn.show{display:block}
.lcd{background:#161616;border-radius:6px;padding:10px 12px;color:#FFB000;font-size:13px;line-height:1.55;letter-spacing:.04em;display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:0 20px;box-shadow:inset 0 0 0 1px #000}
.lcd .l{display:flex;justify-content:space-between;gap:10px;white-space:nowrap}
.lcd .l span:first-child{color:#8a6a1a}
.lcd .l.mo span:last-child{color:#FF6A13;animation:teblink 1s steps(2,start) infinite}
@keyframes teblink{to{visibility:hidden}}
.meters{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}
.meter{position:relative;height:62px;background:#F6F6F3;border:1px solid #cfcfca;border-radius:5px;padding:8px 8px}
.meter .v{font-size:15px;font-weight:600;line-height:1;white-space:nowrap}
.meter .lb{position:absolute;left:8px;bottom:6px;font-size:10px;line-height:1.1}
.meter .bar{position:absolute;left:8px;right:8px;bottom:22px;height:3px;background:#dcdcd7;border-radius:2px;overflow:hidden}
.meter .bar i{display:block;height:100%;width:0;background:#141414;transition:width .3s}
.meter.hi{background:#FFE8D6;border-color:#FF6A13}
.meter.hi .bar i{background:#E5392B}
.meter.na{opacity:.4}
.sec{margin-top:14px}
.sec .h{font-size:10px;color:#6b6b66;margin-bottom:8px;display:flex;align-items:center;gap:8px}
.sec .h:after{content:"";flex:1;height:1px;background:#cfcfca}
.keys{display:flex;flex-wrap:wrap;gap:14px 18px;justify-content:space-between}
.key{display:flex;flex-direction:column;align-items:center;gap:6px;width:62px;cursor:pointer}
.key .led{width:6px;height:6px;border-radius:50%;background:#2b2b2b;transition:background .2s,box-shadow .2s}
.key.on .led{background:#ff3b1f;box-shadow:0 0 6px #ff3b1f}
.key .cap{width:52px;height:52px;border-radius:50%;border:1px solid rgba(0,0,0,.25);box-shadow:0 2px 0 rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.35);transition:transform .08s,box-shadow .08s}
.key:active .cap{transform:translateY(2px);box-shadow:0 0 0 rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.35)}
.key .lb{font-size:10px;text-align:center;line-height:1.2}
.faders{display:flex;gap:22px;flex-wrap:wrap}
.fader{display:flex;flex-direction:column;align-items:center;gap:6px;width:62px}
.fader .key{margin-bottom:6px}
.fader .key .lb{display:none}
.fader .v{font-size:11px;min-height:14px}
.fader .track{position:relative;width:8px;height:120px;background:#2b2b2b;border-radius:4px;touch-action:none;cursor:grab}
.fader .track .cap{position:absolute;left:50%;width:30px;height:14px;margin-left:-15px;margin-top:-7px;background:#1a1a1a;border-radius:3px;box-shadow:0 2px 0 rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.2)}
.fader .track .cap:after{content:"";position:absolute;left:4px;right:4px;top:6px;height:2px;background:#fff;opacity:.9}
.fader .lb{font-size:10px;text-align:center}
.mix{display:flex;gap:22px 40px;align-items:stretch;flex-wrap:wrap}
.mix .faders{align-items:stretch}
.mix .fader{height:auto}
.mix .fader .track{flex:1;height:auto;min-height:120px}
.numpad{display:grid;grid-template-columns:repeat(3,64px);gap:8px;margin-left:auto}
.num{position:relative;height:50px;background:#F6F6F3;border:1px solid #cfcfca;border-radius:5px;cursor:pointer;transition:background .15s,transform .08s}
.num:active{transform:scale(.96)}
.num .d{position:absolute;left:8px;top:6px;font-size:17px;font-weight:600;line-height:1}
.num .lb{position:absolute;left:8px;bottom:5px;font-size:9px;color:#6b6b66;white-space:nowrap}
.num.on{background:#00897b;border-color:#00695c;color:#fff}
.num.on .lb{color:#e0f2f1}
.rd{flex:1;min-width:190px;background:#161616;border-radius:6px;padding:10px 12px;color:#FFB000;font-size:12px;line-height:1.5;letter-spacing:.04em;box-shadow:inset 0 0 0 1px #000;display:flex;flex-direction:column;gap:4px;overflow:hidden}
.rd .hd{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;color:#8a6a1a;font-size:10px;white-space:nowrap}
.rd .hd .ck{color:#FFB000;font-size:11px;letter-spacing:.08em}
.rd .hd .rt{text-align:right}
.rd .ctl{display:flex;gap:6px;margin-top:6px}
.rd .ctl span{flex:1;text-align:center;border:1px solid #5a4410;border-radius:4px;padding:4px 0;cursor:pointer;font-size:11px;color:#FFB000;transition:background .15s}
.rd .ctl span:active{background:#3a2c08}
.rd .ctl span.on{background:#FFB000;color:#161616;border-color:#FFB000}
.rd .st{font-size:24px;font-weight:600;line-height:1.15;margin:2px 0 4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rd .r{display:flex;justify-content:space-between;gap:12px;white-space:nowrap}
.rd .r span:first-child{color:#8a6a1a}
.rd .r span:last-child{overflow:hidden;text-overflow:ellipsis}
.rd .sp{flex:1}
.rd .vb{height:4px;background:#3a2c08;border-radius:2px;overflow:hidden}
.rd .vb i{display:block;height:100%;background:#FFB000;transition:width .3s}
.rd .nw{white-space:normal;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;line-height:1.45;font-size:12.5px;margin-top:4px}
.rd .nw i{font-style:normal;color:#8a6a1a;margin-right:6px}
.rd.news{color:#FFB000}
.rd .sep{height:1px;background:#3a2c08;margin:8px 0 3px}
.rd .ft{font-size:12px}
.rd.off{color:#6b5214}
.rd.off .vb i{background:#6b5214}
.rd.on .hd b{color:#FF6A13;animation:teblink 1s steps(2,start) infinite;font-weight:400}
.pads{display:grid;grid-template-columns:repeat(auto-fill,minmax(68px,1fr));gap:8px}
.pad{position:relative;height:52px;background:#F6F6F3;border:1px solid #cfcfca;border-radius:5px;cursor:pointer;transition:background .15s,transform .08s}
.pad:active{transform:scale(.97)}
.pad .lb{position:absolute;left:7px;bottom:6px;font-size:10px;line-height:1.1}
.pad .led{position:absolute;right:7px;top:7px;width:6px;height:6px;border-radius:50%;background:#d8d8d3;transition:background .2s,box-shadow .2s}
.pad.on{background:var(--te-orange);border-color:#c84f08}
.pad.on .led{background:#fff;box-shadow:0 0 4px #fff,0 0 8px rgba(255,255,255,.8)}
.pad .heat{position:absolute;left:7px;top:5px;font-size:12px;line-height:1;color:#E5392B;display:none}
.pad.heat .heat{display:block}
.pad.on .heat{color:#1a1a1a}
.pad .cold{position:absolute;left:6px;top:5px;font-size:11px;line-height:14px;height:14px;padding:0 3px;border-radius:3px;background:#2E6BE6;color:#fff;font-weight:700;display:none}
.pad.cold .cold{display:block}
.pad.cold .heat{display:none}
.pad .wet{position:absolute;left:22px;top:5px;font-size:11px;line-height:14px;height:14px;padding:0 3px;border-radius:3px;background:#2E6BE6;color:#fff;font-weight:700;display:none}
.pad.wet .wet{display:block}
.pad.on .wet{background:#1a1a1a;color:#fff}
.pad.na{opacity:.4}
.pad .deco{position:absolute;right:17px;top:3px;font-size:12px;line-height:1;display:none}
.pad.deco .deco{display:block}
`;
const COLORS={orange:'#FF6A13',red:'#E5392B',yellow:'#F2C200',blue:'#2E6BE6',green:'#2FA84F',grey:'#C9C9C4',white:'#F7F7F5',black:'#1a1a1a'};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dom=e=>e.split('.')[0];
const STR={
  de:{valve_warn:(r,h)=>`⚠ heizkreis ${r}: ventil seit ${h} h voll offen, regelt nicht`,heat:'heizt',cold:'unter 15 °C',wet:'feucht, lüften',deco:'deko an',motion_now:'● jetzt',motion_idle:'ruhe · ',home:'zuhause',away:'unterwegs',on:'an',off:'aus',standby:'standby',title:'titel',by:'von',volume:'lautstärke',news:'nachrichten',radio_off:'radio aus'},
  en:{valve_warn:(r,h)=>`⚠ heating loop ${r}: valve fully open for ${h} h, not regulating`,heat:'heating',cold:'below 15 °C',wet:'humid, ventilate',deco:'decoration on',motion_now:'● now',motion_idle:'idle · ',home:'home',away:'away',on:'on',off:'off',standby:'standby',title:'title',by:'by',volume:'volume',news:'news',radio_off:'radio off'}};
class TeDeckCard extends HTMLElement{
  setConfig(c){this._c=c;this._els=null;this._drag=null;this._ids=null;this._sig=null;if(this._h)this._render();}
  set hass(h){this._h=h;if(!this._els){this._render();return}
    const ids=this._ids||(this._ids=this._collectIds());let sig='';for(const id of ids){const s=h.states[id];sig+=s?s.state+'|'+s.last_updated+';':'-;'}
    if(sig===this._sig)return;this._sig=sig;if(this._raf)return;this._raf=requestAnimationFrame(()=>{this._raf=0;this._update()});}
  _collectIds(){const c=this._c,ids=new Set();const add=e=>{if(Array.isArray(e))e.forEach(add);else if(typeof e==='string')ids.add(e)};
    (c.display||[]).forEach(l=>add(l.entity));(c.keys||[]).forEach(k=>{add(k.led);if(k.led_covers)add(this._keyCovers(k))});(c.numpad||[]).forEach(n=>add(n.led));if(c.radio_display){add(c.radio_display.entity);add(c.radio_display.news);add(c.radio_display.source);(c.radio_display.footer||[]).forEach(x=>add(x.entity))}(c.faders||[]).forEach(f=>{add(f.entity);add(f.entities)});
    (c.pads||[]).forEach(p=>{add(p.lights);add(p.heat);add(p.temp);add(p.humidity);add(p.deco)});(c.meters||[]).forEach(m=>add(m.entity));return [...ids]}
  getCardSize(){return 8}
  _render(){if(!this._els){this._build();this._start()}this._update()}
  connectedCallback(){if(this._els&&this._h)this._start()}
  disconnectedCallback(){this._stop()}
  _start(){this._stop();const c=this._c;
    if(c.radio_display)this._clk=setInterval(()=>{if(this._h&&this._els)this._update()},15000);
    if(this._fit){this._ro=new ResizeObserver(()=>requestAnimationFrame(this._fit));this._ro.observe(this._fitEl);requestAnimationFrame(this._fit)}
    if(c.watch)this._checkValves()}
  _stop(){clearInterval(this._clk);this._clk=0;clearTimeout(this._wto);this._wto=0;clearTimeout(this._holdT);this._holdT=0;if(this._ro){this._ro.disconnect();this._ro=null}if(this._raf){cancelAnimationFrame(this._raf);this._raf=0}}
  _nav(path){history.pushState(null,'',path);window.dispatchEvent(new CustomEvent('location-changed'))}
  async _checkValves(){const w=this._c.watch,h=this._h;if(!w||!h)return;const hours=w.hours||12,minp=w.min_pct==null?98:w.min_pct,share=w.share==null?0.9:w.share;
    const start=new Date(Date.now()-hours*3600e3);const ids=(w.entities||[]).join(',');let stuck=[];
    const res=await h.callApi('GET',`history/period/${start.toISOString()}?filter_entity_id=${encodeURIComponent(ids)}&minimal_response&no_attributes&significant_changes_only=false`).catch(()=>null);
    if(!this.isConnected||!this._els)return;
    if(Array.isArray(res)){const now=Date.now(),t0=start.getTime();
      res.forEach(list=>{if(!list||!list.length)return;const eid=list[0].entity_id;let hot=0,tot=0;
        for(let i=0;i<list.length;i++){const a=Math.max(t0,new Date(list[i].last_changed||list[i].last_updated).getTime());const b=i+1<list.length?new Date(list[i+1].last_changed||list[i+1].last_updated).getTime():now;const d=Math.max(0,b-a);tot+=d;const v=Number(list[i].state);if(!isNaN(v)&&v>=minp)hot+=d;}
        if(tot>0&&hot/tot>=share)stuck.push((w.names&&w.names[eid])||this._name(eid));});}
    const E=this._els;if(stuck.length){E.warn.textContent=this._t('valve_warn')(stuck.join(', '),hours);E.warn.classList.add('show')}else E.warn.classList.remove('show');
    clearTimeout(this._wto);this._wto=setTimeout(()=>this._checkValves(),(w.interval||15)*60000);}
  _build(){
    const c=this._c,root=this.shadowRoot||this.attachShadow({mode:'open'});
    let html=`<style>${STYLE}</style><div class="panel" style="--te-orange:${COLORS.orange}"><div class="head"><span class="t">${esc(c.title||'home deck')}</span><span class="s mono">${esc(c.subtitle||'te-1 · home assistant')}</span>${c.nav?`<a class="nav mono" data-nav="${esc(c.nav)}">${esc(c.nav_label||'→')}</a>`:''}</div><div class="warn mono"></div><div class="lcd mono"${c.display_columns?` style="grid-template-columns:repeat(auto-fill,minmax(max(150px,calc((100% - ${(c.display_columns-1)*20}px) / ${c.display_columns})),1fr))"`:''}></div>`;
    const keyHtml=(k,i)=>`<div class="key" data-k="${i}"><div class="led"></div><div class="cap" style="background:${COLORS[k.color]||k.color||COLORS.grey}"></div><div class="lb">${esc(k.label)}</div></div>`;
    const kIdx=l=>(c.keys||[]).findIndex(k=>k.label===l);const claimed=new Set((c.faders||[]).map(f=>f.key?kIdx(f.key):-1).filter(i=>i>=0));
    if(c.keys&&c.keys.length){html+=`<div class="sec"><div class="h">keys</div><div class="keys">`+c.keys.map((k,i)=>claimed.has(i)?'':keyHtml(k,i)).join('')+`</div></div>`}
    if(c.faders&&c.faders.length){const numHtml=(c.numpad&&c.numpad.length)?`<div class="numpad">`+c.numpad.map((n,i)=>`<div class="num" data-n="${i}"><div class="d mono">${esc(n.key)}</div><div class="lb">${esc(n.label||'')}</div></div>`).join('')+`</div>`:'';
      html+=`<div class="sec"><div class="h">faders</div><div class="mix"><div class="faders">`+c.faders.map((f,i)=>{const ki=f.key?kIdx(f.key):-1;return `<div class="fader" data-f="${i}">${ki>=0?keyHtml(c.keys[ki],ki):''}<div class="v mono"></div><div class="track"><div class="cap"></div></div><div class="lb">${esc(f.label)}</div></div>`}).join('')+`</div>${c.radio_display?'<div class="rd mono"></div>':''}${numHtml}</div></div>`}
    if(c.pads&&c.pads.length){html+=`<div class="sec"><div class="h">rooms</div><div class="pads">`+c.pads.map((p,i)=>`<div class="pad" data-p="${i}"><div class="led"></div><div class="heat" title="${this._t('heat')}">♨</div><div class="cold" title="${this._t('cold')}">❄</div><div class="wet" title="${this._t('wet')}">⊞</div><div class="deco" title="${this._t('deco')}">🎅</div><div class="lb">${esc(p.label)}</div></div>`).join('')+`</div></div>`}
    if(c.meters&&c.meters.length){html+=`<div class="sec"><div class="h">${esc(c.meters_title||'meters')}</div><div class="meters">`+c.meters.map((m,i)=>`<div class="meter" data-m="${i}"><div class="v mono"></div><div class="bar"><i></i></div><div class="lb">${esc(m.label)}</div></div>`).join('')+`</div></div>`}
    html+='</div>';root.innerHTML=html;
    this._els={warn:root.querySelector('.warn'),lcd:root.querySelector('.lcd'),keys:[...root.querySelectorAll('.key')],faders:[...root.querySelectorAll('.fader')],pads:[...root.querySelectorAll('.pad')],meters:[...root.querySelectorAll('.meter')],nums:[...root.querySelectorAll('.num')],rd:root.querySelector('.rd')};
    this._els.nums.forEach(el=>el.addEventListener('click',()=>{const n=c.numpad[+el.dataset.n];if(n.media)this._lastPick=n.label;this._key(n)}));

    const ks=root.querySelector('.keys'),mix=root.querySelector('.mix');this._fit=null;this._fitEl=null;
    if(ks&&mix){this._fitEl=ks;this._fit=()=>{let mx=0;const l=ks.getBoundingClientRect().left;for(const k of ks.children)mx=Math.max(mx,k.getBoundingClientRect().right-l);mix.style.maxWidth=mx>0?mx+'px':'';const pd=root.querySelector('.pads');if(pd)pd.style.maxWidth=mx>0?mx+'px':''}}
    const nv=root.querySelector('[data-nav]');if(nv)nv.addEventListener('click',()=>this._nav(nv.dataset.nav));
    this._els.keys.forEach(el=>el.addEventListener('click',()=>this._key(c.keys[+el.dataset.k])));
    this._els.pads.forEach(el=>{const p=c.pads[+el.dataset.p];let t=0;const clr=()=>{clearTimeout(t);t=0};
      el.addEventListener('pointerdown',ev=>{if(ev.button)return;clr();t=setTimeout(()=>{t=0;this._padHold(p)},500)});
      el.addEventListener('pointerup',()=>{if(t){clr();this._pad(p)}});
      el.addEventListener('pointercancel',clr);el.addEventListener('pointerleave',clr);
      el.addEventListener('contextmenu',ev=>ev.preventDefault())});
    this._els.faders.forEach(el=>{const tr=el.querySelector('.track'),f=c.faders[+el.dataset.f];
      const pos=ev=>{const r=tr.getBoundingClientRect();const t=1-Math.min(1,Math.max(0,(ev.clientY-r.top)/r.height));const mn=f.min==null?0:f.min,mx=f.max==null?100:f.max,st=f.step||1;return Math.round((mn+t*(mx-mn))/st)*st};
      tr.addEventListener('pointerdown',ev=>{tr.setPointerCapture(ev.pointerId);this._drag={i:+el.dataset.f,v:pos(ev)};this._paintFader(el,f,this._drag.v)});
      tr.addEventListener('pointermove',ev=>{if(!this._drag||this._drag.i!==+el.dataset.f)return;this._drag.v=pos(ev);this._paintFader(el,f,this._drag.v)});
      const end=ev=>{if(!this._drag||this._drag.i!==+el.dataset.f)return;const v=this._drag.v;this._drag=null;this._setFader(f,v)};
      tr.addEventListener('pointerup',end);tr.addEventListener('pointercancel',end);});
  }
  _t(k){const L=(this._c&&this._c.lang)||'de';return (STR[L]||STR.de)[k]}
  _st(e){const s=this._h.states[e];return s?s.state:'unavailable'}
  _attr(e,a){const s=this._h.states[e];return s?s.attributes[a]:undefined}
  _num(v,d){return v==null||isNaN(v)?'--':Number(v).toLocaleString('de-DE',{maximumFractionDigits:d==null?1:d,minimumFractionDigits:0})}
  _fmt(l){const e=l.entity,d=dom(e);
    if(l.kind==='time'){const v=l.attribute?this._attr(e,l.attribute):this._st(e);if(!v)return '--';const t=new Date(v);return isNaN(t)?'--':t.toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'})}
    if(l.kind==='motion'){const s=this._h.states[e];if(!s||s.state==='unavailable')return '--';if(s.state==='on')return this._t('motion_now');const t=new Date(s.last_changed);const same=t.toDateString()===new Date().toDateString();return this._t('motion_idle')+(same?'':t.toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit'})+' ')+t.toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'})}
    if(d==='calendar'){const m=this._attr(e,'message'),s=this._attr(e,'start_time');if(!m||!s)return '--';const dt=new Date(s.replace(' ','T'));return (m.replace(/tonne wird abgeholt\.?$/i,'').replace(/ wird abgeholt\.?$/i,'').split('/')[0].trim()+' '+dt.toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit'})).toLowerCase()}
    if(d==='person'){const s=this._st(e);return s==='home'?this._t('home'):s==='not_home'?this._t('away'):s}
    let v=l.attribute?this._attr(e,l.attribute):this._st(e);if(v==null||v==='unavailable'||v==='unknown')return '--';
    if(!isNaN(v))v=this._num(v,l.round);else if(v==='on')v=this._t('on');else if(v==='off')v=this._t('off');
    return (v+(l.unit?' '+l.unit:'')).toLowerCase()}
  _faderVal(f){const e=f.entity||(f.entities||[])[0],k=f.kind||dom(e);
    if(k==='light'){const b=this._attr(e,'brightness');return this._st(e)==='on'&&b!=null?Math.round(b/255*100):0}
    if(k==='cover'){const p=this._attr(e,'current_position');return p!=null?Number(p):(this._st(e)==='closed'?0:100)}
    if(k==='climate'){const t=this._attr(e,'temperature');return t!=null?Number(t):f.min||0}
    if(k==='media_player'){const vl=this._attr(e,'volume_level');return vl!=null?Math.round(vl*100):0}
    const v=Number(this._st(e));return isNaN(v)?0:v}
  _paintFader(el,f,v){const mn=f.min==null?0:f.min,mx=f.max==null?100:f.max;const t=(v-mn)/(mx-mn);el.querySelector('.track .cap').style.top=((1-t)*100)+'%';el.querySelector('.v').textContent=this._num(v,f.step&&f.step<1?1:0)+(f.unit||'')}
  _setFader(f,v){const e=f.entities||f.entity,k=f.kind||dom(Array.isArray(e)?e[0]:e),h=this._h;
    if(k==='light'){v<=0?h.callService('light','turn_off',{entity_id:e}):h.callService('light','turn_on',{entity_id:e,brightness:Math.min(253,Math.round(v*2.55))})}
    else if(k==='cover'){h.callService('cover','set_cover_position',{entity_id:e,position:v})}
    else if(k==='climate'){h.callService('climate','set_temperature',{entity_id:e,temperature:v})}
    else if(k==='number'){h.callService(dom(e),'set_value',{entity_id:e,value:v})}
    else if(k==='media_player'){h.callService('media_player','volume_set',{entity_id:e,volume_level:Math.max(0,Math.min(1,v/100))})}}
  _rdFoot(c){const f=(c.radio_display.footer||[]).map(x=>[x.label,this._st(x.entity)]).filter(x=>x[1]&&!['unknown','unavailable'].includes(x[1]));if(!f.length)return '';return '<div class="sp"></div><div class="sep"></div>'+f.map(x=>`<div class="r ft"><span>${esc(x[0])}</span><span>${esc(x[1])}</span></div>`).join('')}
  _srcName(c){const s=c.radio_display&&c.radio_display.source;if(!s)return '';const v=this._st(s);return v&&!['unknown','unavailable'].includes(v)&&!/^(https?|library):/.test(v)?v:''}
  _keyCovers(k){const a=Array.isArray(k.action)?k.action[0]:k.action;const t=a&&a.target&&a.target.entity_id;return Array.isArray(t)?t:(t?[t]:[])}
  _key(k){const acts=Array.isArray(k.action)?k.action:[k.action];acts.forEach(a=>{if(!a||!a.action)return;const[d,s]=a.action.split('.');this._h.callService(d,s,{...(a.target||{}),...(a.data||{})})})}
  _padHold(p){if(p.nav){this._nav(p.nav);return}const e=p.more_info||p.temp||p.heat||(p.lights||[])[0];if(!e)return;
    this.dispatchEvent(new CustomEvent('hass-more-info',{bubbles:true,composed:true,detail:{entityId:e}}))}
  _pad(p){const on=(p.lights||[]).filter(e=>this._st(e)==='on');const svc=on.length?'turn_off':'turn_on';const byDom={};(p.lights||[]).forEach(e=>{(byDom[dom(e)]=byDom[dom(e)]||[]).push(e)});Object.keys(byDom).forEach(d=>this._h.callService(d==='switch'?'switch':'light',svc,{entity_id:byDom[d]}))}
  _update(){const c=this._c,E=this._els;if(!this._h)return;
    const lcd=(c.display||[]).map(l=>`<div class="l${l.kind==='motion'&&this._st(l.entity)==='on'?' mo':''}"><span>${esc(l.label)}</span><span>${esc(this._fmt(l))}</span></div>`).join('');if(E.lcd.innerHTML!==lcd)E.lcd.innerHTML=lcd;
    (E.meters||[]).forEach(el=>{const m=c.meters[+el.dataset.m];let v=m.attribute?this._attr(m.entity,m.attribute):this._st(m.entity);const n=Number(v);const na=v==null||v==='unavailable'||v==='unknown'||isNaN(n);el.classList.toggle('na',na);el.querySelector('.v').textContent=na?'--':this._num(n,m.round)+(m.unit?' '+m.unit:'');const mx=m.max==null?100:m.max;const t=na?0:Math.min(1,Math.max(0,n/mx));el.querySelector('.bar i').style.width=(t*100)+'%';el.classList.toggle('hi',!na&&m.hi!=null&&n>=m.hi)});
    E.keys.forEach(el=>{const k=c.keys[+el.dataset.k];let on=!!k.led&&['on','playing'].includes(this._st(k.led));
      if(k.led_covers){const cv=this._keyCovers(k).filter(e=>this._st(e)!=='unavailable');const allOpen=cv.length>0&&cv.every(e=>{const p=this._attr(e,'current_position');return p!=null?Number(p)>=100:this._st(e)==='open'});const allClosed=cv.length>0&&cv.every(e=>{const p=this._attr(e,'current_position');return p!=null?Number(p)<=0:this._st(e)==='closed'});on=k.led_covers==='all_open'?allOpen:k.led_covers==='all_closed'?allClosed:(cv.length>0&&!allOpen)}
      el.classList.toggle('on',on)});
    if(E.rd){const clk=new Date().toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'});const e=c.radio_display.entity,s=this._st(e),play0=s==='playing',id=String(this._attr(e,'media_content_id')||'');
      if(play0)this._lastPlay=Date.now();const hold=!play0&&!!this._lastPlay&&Date.now()-this._lastPlay<(c.radio_display.hold||6)*1000;if(hold){clearTimeout(this._holdT);this._holdT=setTimeout(()=>this._update(),(c.radio_display.hold||6)*1000+300)}const play=play0||hold;
      const hit=(c.numpad||[]).find(n=>n.media&&id.endsWith(n.media));const isRadio=/radio\//.test(id);const name=play?(hit?hit.label:(!isRadio&&(this._srcName(c)||this._lastPick)?(this._srcName(c)||this._lastPick):(this._attr(e,'media_channel')||this._attr(e,'app_name')||(isRadio?'radio':'playlist')))):'aus';

      const ti=play?(this._attr(e,'media_title')||''):'',ar=play?(this._attr(e,'media_artist')||''):'';const vl=this._attr(e,'volume_level');const vp=vl==null?0:Math.round(vl*100);
      const rd=`<div class="hd"><span>${esc(c.radio_display.label||'radio')}${hit?' · '+esc(hit.key):''}</span><span class="ck">${clk}</span><span class="rt">${play?'<b>● live</b>':this._t('standby')}</span></div><div class="st">${esc(name)}</div>`+(ti?`<div class="r"><span>${this._t('title')}</span><span>${esc(ti.toLowerCase())}</span></div>`:'')+(ar?`<div class="r"><span>${this._t('by')}</span><span>${esc(ar.toLowerCase())}</span></div>`:'')+`<div class="sp"></div><div class="r"><span>${this._t('volume')}</span><span>${vp} %</span></div><div class="vb"><i style="width:${vp}%"></i></div>`;
      const nws=(c.radio_display.news||[]).map(n=>this._st(n)).filter(v=>v&&!['unknown','unavailable',''].includes(v));let out=rd;
      if(!play&&nws.length){out=`<div class="hd"><span>${esc(c.radio_display.news_title||this._t('news'))}</span><span class="ck">${clk}</span><span class="rt">${this._t('radio_off')}</span></div>`+nws.map(v=>{const k=v.indexOf(' · ');return `<div class="nw">${k>0?`<i>${esc(v.slice(0,k))}</i>${esc(v.slice(k+3))}`:esc(v)}</div>`}).join('')+this._rdFoot(c)}
      if(E.rd.innerHTML!==out)E.rd.innerHTML=out;E.rd.classList.toggle('on',play);E.rd.classList.toggle('news',!play&&nws.length>0);E.rd.classList.toggle('off',!play&&!nws.length)}
    (E.nums||[]).forEach(el=>{const n=c.numpad[+el.dataset.n];const id=n.led&&this._attr(n.led,'media_content_id');el.classList.toggle('on',!!(n.media&&id&&this._st(n.led)==='playing'&&String(id).endsWith(n.media)))});
    E.faders.forEach(el=>{const i=+el.dataset.f;if(this._drag&&this._drag.i===i)return;const f=c.faders[i];this._paintFader(el,f,this._faderVal(f))});
    E.pads.forEach(el=>{const p=c.pads[+el.dataset.p];const ls=p.lights||[];el.classList.toggle('on',ls.some(e=>this._st(e)==='on'));el.classList.toggle('na',ls.length>0&&ls.every(e=>this._st(e)==='unavailable'));
      if(p.heat){const va=this._attr(p.heat,'valve');const v=Number(va!=null?va:this._st(p.heat));el.classList.toggle('heat',!isNaN(v)&&v>(p.heat_min==null?0:p.heat_min))}else el.classList.remove('heat');
      if(p.temp){const ta=this._attr(p.temp,'current_temperature');const t=Number(ta!=null?ta:this._st(p.temp));el.classList.toggle('cold',!isNaN(t)&&t<(p.cold_below==null?15:p.cold_below))}else el.classList.remove('cold');
      if(p.humidity){const hv=Number(this._st(p.humidity));el.classList.toggle('wet',!isNaN(hv)&&hv>(p.wet_above==null?65:p.wet_above))}else el.classList.remove('wet');
      if(p.deco){el.classList.toggle('deco',this._st(p.deco)==='on')}else el.classList.remove('deco')});
  }
}
customElements.define('te-deck-card',TeDeckCard);
window.customCards=window.customCards||[];
window.customCards.push({type:'te-deck-card',name:'TE Deck',description:'Teenage-Engineering-Look: display, keys, faders, pads'});