'use strict';
const nav=document.querySelector('#nav');
const menu=document.querySelector('.menu-button');
function setMenu(open){menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');nav.classList.toggle('open',open)}
menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menu.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('.nav-shell'))setMenu(false)});
const navLinks=[...nav.querySelectorAll('a')];
const sections=navLinks.map(a=>document.querySelector(a.getAttribute('href')));
let scheduled=false;
function updateNav(){scheduled=false;let active=sections[0];const offset=window.innerHeight*.32;for(const section of sections){if(section.getBoundingClientRect().top<=offset)active=section}if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-10)active=sections.at(-1);navLinks.forEach(a=>{if(a.hash==='#'+active.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(updateNav)}},{passive:true});window.addEventListener('resize',updateNav);updateNav();
const filters=[...document.querySelectorAll('[data-filter]')];
const projects=[...document.querySelectorAll('.project')];
filters.forEach(button=>button.addEventListener('click',()=>{const filter=button.dataset.filter;filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));let count=0;projects.forEach(p=>{p.hidden=filter!=='all'&&filter!==p.dataset.category;if(!p.hidden)count++});document.querySelector('#filter-status').textContent=`Showing ${count} project${count===1?'':'s'}.`}));
let opener;
document.querySelectorAll('[data-dialog]').forEach(button=>button.addEventListener('click',()=>{const dialog=document.getElementById('dialog-'+button.dataset.dialog);opener=button;dialog.showModal();document.body.classList.add('no-scroll')}));
document.querySelectorAll('dialog').forEach(dialog=>{dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close()}});dialog.addEventListener('close',()=>{document.body.classList.remove('no-scroll');opener?.focus()})});
const copy=document.querySelector('.copy-button');
copy.addEventListener('click',async()=>{const status=document.querySelector('.copy-status');try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(copy.dataset.copy)}else{const field=document.createElement('textarea');field.value=copy.dataset.copy;field.style.position='fixed';field.style.opacity='0';document.body.append(field);field.select();const ok=document.execCommand('copy');field.remove();copy.focus();if(!ok)throw Error('copy unavailable')}status.textContent='Email copied to clipboard.'}catch{status.textContent='Copy unavailable. Select the email address above.'}});
