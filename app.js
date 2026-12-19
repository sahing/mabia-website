const nav=document.getElementById('nav'), mobile=document.querySelector('.mobile');
mobile.addEventListener('click',()=>{const open=nav.classList.toggle('open');mobile.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');mobile.setAttribute('aria-expanded','false');}));
const filters=document.querySelectorAll('.filter');
filters.forEach(button=>{button.setAttribute('aria-pressed',String(button.classList.contains('active')));button.addEventListener('click',()=>{filters.forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});document.querySelectorAll('.project').forEach(p=>p.hidden=button.dataset.filter!=='all'&&p.dataset.category!==button.dataset.filter);});});
document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{document.getElementById('service').value=a.dataset.service;}));
document.getElementById('enquiry').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.currentTarget), message='Hi Mabia.in! I would like to discuss a project.\n\nName: '+d.get('name')+'\nBusiness: '+d.get('business')+'\nService: '+d.get('service')+'\nRequirements: '+(d.get('message')||'To be discussed');window.open('https://wa.me/917003089031?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');});
document.getElementById('year').textContent=new Date().getFullYear();
