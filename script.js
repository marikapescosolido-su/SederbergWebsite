const menuButton=document.querySelector('.menu-toggle');
const menu=document.querySelector('.main-nav');
const searchButton=document.querySelector('.search-toggle');
const searchPanel=document.querySelector('.search-panel');
menuButton?.addEventListener('click',()=>{const open=menu.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
searchButton?.addEventListener('click',()=>{const open=searchPanel.classList.toggle('open');searchButton.setAttribute('aria-expanded',String(open));if(open)searchPanel.querySelector('input').focus();});
searchPanel?.addEventListener('submit',event=>{event.preventDefault();const query=new FormData(searchPanel).get('q')?.toString().trim();if(query){window.find(query);}});
