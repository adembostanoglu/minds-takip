// V1.23.6 — Mesai onayı sonrası hakediş ve onaylı mesai tutarını payroll_preview'dan anında yeniler.
(function bootAttendancePayrollRefreshV236(){
  if(window.__mindsAttendancePayrollRefreshV236)return;
  if(typeof sb==='undefined'||typeof profile==='undefined'||!profile){setTimeout(bootAttendancePayrollRefreshV236,140);return;}
  window.__mindsAttendancePayrollRefreshV236=true;

  const admin=()=>typeof isAdmin==='function'&&isAdmin();
  const money=v=>new Intl.NumberFormat('tr-TR',{style:'currency',currency:'TRY',minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(v||0));
  const minsText=v=>{const n=Math.max(0,Math.round(Number(v||0))),h=Math.floor(n/60),m=n%60;return h?(m?`${h} sa ${m} dk`:`${h} sa`):`${m} dk`;};
  const monthStart=()=>String(typeof selectedMonth!=='undefined'?selectedMonth:'').slice(0,7)+'-01';

  function selectedPersonId(){
    const drawer=document.getElementById('attDetailDrawerV166');
    const ds=drawer?.querySelector('[data-original-id="attPersonSelectV160"]');
    if(ds?.value)return ds.value;
    const real=[...document.querySelectorAll('#attPersonSelectV160')].find(x=>!x.closest('#attDetailDrawerV166'));
    return real?.value||'';
  }

  function patchSummary(root,p){
    root?.querySelectorAll('.att-detail-item-v160').forEach(card=>{
      const label=card.querySelector('small')?.textContent?.trim();
      const value=card.querySelector('b');if(!value)return;
      if(label==='Maaş')value.textContent=money(p.monthly_salary);
      else if(label==='Saatlik')value.textContent=money(p.hourly_rate);
      else if(label==='Geç Kalma Kesintisi')value.textContent='-'+money(p.late_deduction);
      else if(label==='Onaylı Mesai')value.textContent='+'+money(p.overtime_amount);
      else if(label==='Ücretsiz İzin')value.textContent='-'+money(p.unpaid_leave_deduction);
      else if(label==='Hakediş')value.textContent=money(p.payable_amount);
    });
  }

  function patchPayrollRow(pid,p){
    const btn=document.querySelector(`#attendance [data-att-detail="${CSS.escape(pid)}"]`);const tr=btn?.closest('tr'),table=tr?.closest('table');if(!tr||!table)return;
    const heads=[...table.querySelectorAll('thead th')].map(x=>x.textContent.trim().toLocaleLowerCase('tr-TR'));
    const fm=heads.indexOf('fm onaylı'),hak=heads.indexOf('hakediş');
    if(fm>=0&&tr.children[fm])tr.children[fm].textContent=minsText(p.overtime_minutes_approved);
    if(hak>=0&&tr.children[hak])tr.children[hak].textContent=money(p.payable_amount);
  }

  async function refreshPayroll(){
    if(!admin())return;
    const pid=selectedPersonId();if(!pid)return;
    try{
      const {data,error}=await sb.rpc('payroll_preview',{p_month:monthStart(),p_person_id:pid});
      if(error)throw error;const p=Array.isArray(data)?data[0]:data;if(!p)return;
      patchSummary(document.getElementById('attDetailDrawerV166'),p);
      const native=document.getElementById('attendance');if(native)patchSummary(native,p);
      patchPayrollRow(pid,p);
    }catch(e){console.warn('Hakediş anlık yenileme',e);}
  }

  function installMonthLockStyles(){
    if(document.getElementById('attendanceMonthLockV236Style'))return;
    const s=document.createElement('style');s.id='attendanceMonthLockV236Style';s.textContent=`
      .att-month-lock-v236{display:flex;align-items:center;gap:7px;flex-wrap:wrap}
      .att-month-lock-v236 .state{font-size:9px;font-weight:850;padding:7px 9px;border-radius:9px;border:1px solid #3b464c;background:#11181c;color:#a9b4b9}
      .att-month-lock-v236 .state.locked{border-color:#6b3b38;background:#241617;color:#ef9b94}
      .att-month-lock-v236 button{min-height:36px}
    `;document.head.appendChild(s);
  }

  async function refreshMonthLock(){
    if(!admin())return;
    installMonthLockStyles();
    const section=document.getElementById('attendance');if(!section)return;
    const actions=section.querySelector('.att-head-actions-v160')||section.querySelector('.section-actions');
    if(!actions)return;
    let box=document.getElementById('attendanceMonthLockV236');
    if(!box){box=document.createElement('div');box.id='attendanceMonthLockV236';box.className='att-month-lock-v236';actions.appendChild(box);}
    try{
      const month=monthStart();
      const {data,error}=await sb.from('attendance_month_locks').select('locked,locked_at,unlocked_at,reason').eq('month',month).maybeSingle();
      if(error)throw error;
      const locked=!!data?.locked;
      box.dataset.locked=locked?'1':'0';
      box.innerHTML=`<span class="state ${locked?'locked':''}">${locked?'🔒 Ay Kapalı':'○ Ay Açık'}</span><button type="button" class="${locked?'ghost':'primary'}" data-att-month-lock-v236="1">${locked?'Kilidi Aç':'Ayı Kapat'}</button>`;
    }catch(e){console.warn('Ay kilidi durumu alınamadı',e);box.innerHTML='<span class="state">Kilit durumu alınamadı</span>';}
  }

  async function toggleMonthLock(){
    if(!admin())return;
    const box=document.getElementById('attendanceMonthLockV236'),locked=box?.dataset.locked==='1';
    const label=locked?'kilidi açma':'ayı kapatma';
    const reason=prompt(`${locked?'Kilidi açma':'Ayı kapatma'} nedeni:`,locked?'Düzeltme için yeniden açıldı':'Puantaj ve maaş kontrolü tamamlandı');
    if(reason===null)return;
    if(String(reason).trim().length<3){if(typeof toast==='function')toast('En az 3 karakterlik açıklama yazmalısın.',true);return;}
    try{
      const rpc=locked?'attendance_unlock_month':'attendance_lock_month';
      const {error}=await sb.rpc(rpc,{p_month:monthStart(),p_reason:String(reason).trim()});
      if(error)throw error;
      if(typeof toast==='function')toast(locked?'Ay kilidi açıldı.':'Ay kapatıldı; puantaj değişiklikleri kilitlendi.');
      await refreshMonthLock();
    }catch(e){console.error('Ay kilidi işlemi',e);if(typeof toast==='function')toast(e?.message||(`${label} işlemi başarısız.`),true);}
  }

  function scheduleMonthLock(){[80,260,700].forEach(ms=>setTimeout(refreshMonthLock,ms));}

  function schedule(){[180,420,850,1400].forEach(ms=>setTimeout(refreshPayroll,ms));}
  document.addEventListener('click',e=>{
    if(e.target.closest('[data-manual-approve-v181],[data-manual-day-v249],[data-safe-ot-date],#attDetailDrawerV166 [data-v235-normal],#attDetailDrawerV166 [data-v235-manual-id],#attDetailDrawerV166 [data-v235-manual-date]'))schedule();
  },true);
  document.addEventListener('minds:attendance-payroll-refresh',()=>schedule());
  document.addEventListener('click',e=>{
    if(e.target.closest('[data-att-month-lock-v236]')){e.preventDefault();toggleMonthLock();return;}
    if(e.target.closest('.nav-item[data-view="attendance"]'))scheduleMonthLock();
  },true);
  document.addEventListener('change',e=>{if(e.target?.id==='monthPicker')scheduleMonthLock();},true);
  window.addEventListener('pageshow',scheduleMonthLock);
  scheduleMonthLock();
})();
