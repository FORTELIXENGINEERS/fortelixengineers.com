const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.navlinks');if(toggle){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'Close':'Menu'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='Menu'}))}
const filters=document.querySelectorAll('.filter');filters.forEach(f=>f.addEventListener('click',()=>{filters.forEach(b=>{b.classList.toggle('selected',b===f);b.setAttribute('aria-pressed',String(b===f))});document.querySelectorAll('.sector-grid .card').forEach(c=>{c.hidden=f.dataset.filter!=='all'&&c.dataset.category!==f.dataset.filter})}));
const form=document.querySelector('#enquiry');if(form){const query=new URLSearchParams(location.search).get('service');if(query){const sel=document.getElementById('service');if([...sel.options].some(o=>o.value===query))sel.value=query}
const message=()=>{const f=new FormData(form);return 'Name: '+f.get('name')+'\nEmail: '+f.get('email')+'\nPhone: '+(f.get('phone')||'Not provided')+'\nService: '+f.get('service')+'\n\nProject details:\n'+f.get('details')};form.addEventListener('submit',e=>{e.preventDefault();const subject='Structural engineering enquiry: '+document.getElementById('service').value;location.href='mailto:info@fortelixengineers.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(message());document.querySelector('.feedback').textContent='Your email draft is ready to open in your email app. Please review and send it.'});document.querySelector('#whatsapp-enquiry')?.addEventListener('click',()=>{if(!form.reportValidity())return;const text='Hello Fortelix Engineers, I would like to discuss a project.\n\n'+message();window.open('https://wa.me/919344900723?text='+encodeURIComponent(text),'_blank','noopener,noreferrer');document.querySelector('.feedback').textContent='Review your enquiry in WhatsApp and send it when ready.'});document.querySelector('#copy-enquiry').addEventListener('click',()=>{if(!form.reportValidity())return;const panel=document.getElementById('draft-panel');const draft=document.getElementById('draft');const feedback=document.querySelector('.feedback');panel.hidden=false;draft.value=message();draft.focus();draft.select();draft.setSelectionRange(0,draft.value.length);let copied=false;try{copied=document.execCommand('copy')}catch{}if(copied){feedback.textContent='Enquiry copied. Paste it into an email to info@fortelixengineers.com.'}else{feedback.textContent='Your enquiry is ready below. Copy the selected text using Ctrl+C or your device’s Copy command.';if(navigator.clipboard?.writeText){navigator.clipboard.writeText(draft.value).then(()=>{feedback.textContent='Enquiry copied. Paste it into an email to info@fortelixengineers.com.'}).catch(()=>{})}}})}

// Keep the sticky header compact when reading, and restore the brand at the top.
(() => {
  const header = document.querySelector('header');
  if (!header) return;
  let compact = false;
  let queued = false;
  const updateHeader = () => {
    const y = Math.max(0, window.scrollY);
    // Separate thresholds prevent flicker as the sticky header changes height.
    const next = compact ? y > 12 : y >= 90;
    if (next !== compact) {
      compact = next;
      header.classList.toggle('is-compact', compact);
    }
    queued = false;
  };
  const scheduleUpdate = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(updateHeader);
    }
  };
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('pageshow', scheduleUpdate);
  updateHeader();
})();
