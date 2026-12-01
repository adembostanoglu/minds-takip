// V1.16.8 — Firma tamamlanma durumu paket kotasına göre hesaplanır; fazla/gelecek ay içeriği kartı sarıya çevirmez.
(function bootFirmPackageCompletionV168(){
  if(window.__mindsFirmPackageCompletionV168)return;
  if(typeof firmMetrics!=='function'||typeof activeFirms!=='function'){
    setTimeout(bootFirmPackageCompletionV168,120);return;
  }
  window.__mindsFirmPackageCompletionV168=true;
  function installCompletionStyles(){
    if(document.getElementById('firmCompletionColorsStyleV168'))return;
    document.getElementById('firmCompletionColorsStyleV117')?.remove();
    const st=document.createElement('style');
    st.id='firmCompletionColorsStyleV168';
    st.textContent=`
      #firmCards .firm-card{position:relative;transition:border-color .22s ease,box-shadow .22s ease,background .22s ease}
      #firmCards .firm-card.firm-done-v115{border-color:#178b34!important;background:linear-gradient(145deg,#0f1b13,#10161a)!important;box-shadow:inset 0 0 38px rgba(31,180,68,.085),0 0 0 1px rgba(70,225,102,.055)!important}
      #firmCards .firm-card.firm-waiting-v115{border-color:#9b8210!important;background:linear-gradient(145deg,#19180d,#11161a)!important;box-shadow:inset 0 0 34px rgba(223,190,28,.065)!important}
      #firmCards .firm-card.firm-progress-v115{border-color:#38444d!important;background:linear-gradient(145deg,#11171c,#0f1418)!important;box-shadow:none!important}
      #firmCards .firm-card.firm-done-v115 .firm-order{color:#68e17b!important}
      #firmCards .firm-card.firm-waiting-v115 .firm-order{color:#f0d52a!important}
    `;
    document.head.appendChild(st);
  }


  function statusFor(m){
    const pq=Number(m?.pq||0),vq=Number(m?.vq||0);
    const hasPackage=(pq+vq)>0;
    if(!hasPackage)return 'progress';
    const productionDone=Number(m?.post||0)>=pq&&Number(m?.video||0)>=vq;
    const requiredSharesDone=Number(m?.sharedPost||0)>=pq&&Number(m?.sharedVideo||0)>=vq;
    if(productionDone&&requiredSharesDone)return 'done';
    if(productionDone)return 'waiting';
    return 'progress';
  }

  function firmForCard(card,i){
    const firms=typeof state!=='undefined'?(state.firms||[]):[];
    const id=String(card?.dataset?.firmId||'');
    if(id){
      const byId=firms.find(f=>String(f.id)===id);
      if(byId)return byId;
    }
    const name=String(card?.querySelector('.firm-card-head h3')?.textContent||'').trim();
    if(name){
      const byName=firms.find(f=>String(f.name||'').trim()===name);
      if(byName)return byName;
    }
    return activeFirms()[i]||null;
  }

  function apply(){
    document.querySelectorAll('#firmCards .firm-card').forEach((card,i)=>{
      if(card.classList.contains('passive-card'))return;
      const f=firmForCard(card,i);if(!f)return;
      const status=statusFor(firmMetrics(f.id));
      card.classList.remove('status-done','status-waiting','status-progress','firm-done-v115','firm-waiting-v115','firm-progress-v115');
      card.classList.add(`status-${status}`,status==='done'?'firm-done-v115':status==='waiting'?'firm-waiting-v115':'firm-progress-v115');
      const badge=card.querySelector('.firm-state-badge-v112');
      if(badge){
        badge.className=`firm-state-badge-v112 state-${status}`;
        badge.textContent=status==='done'?'✓ Tamamlandı':status==='waiting'?'◷ Paylaşım Bekliyor':'◷ Devam Ediyor';
      }
    });
  }

  installCompletionStyles();

  const previous=window.renderFirms;
  if(typeof previous==='function'){
    window.renderFirms=function(){const r=previous.apply(this,arguments);apply();return r;};
    try{renderFirms=window.renderFirms;}catch(_e){}
  }

  document.addEventListener('click',e=>{if(e.target.closest('[data-view="firms"]'))setTimeout(apply,80);});
  setTimeout(apply,150);
  setTimeout(apply,700);
  window.applyFirmPackageCompletionV168=apply;
})();
