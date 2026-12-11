document.addEventListener('DOMContentLoaded',()=>{document.querySelectorAll('[data-demo-form]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const note=form.querySelector('[data-form-message]');if(note)note.textContent='Demo only: connect an authentication or hosting backend to enable this action.';}));document.querySelectorAll('[data-demo-action]').forEach(btn=>btn.addEventListener('click',()=>{const target=document.querySelector('#demo-message');if(target)target.textContent='Demo interface only — this control is not connected to a live Minecraft server yet.';}));});
document.addEventListener('DOMContentLoaded',()=>{
 document.querySelectorAll('[data-google-demo]').forEach(button=>button.addEventListener('click',()=>{
  const note=document.querySelector('[data-form-message]');
  if(note) note.textContent='Google sign-in UI is ready. To activate it, connect Google OAuth credentials in the authentication backend.';
 }));
});

/* Demo-only access: no account is created or password stored. */
document.addEventListener('DOMContentLoaded',()=>{
 const demoLogin=document.querySelector('[data-demo-login]');
 if(demoLogin){
  demoLogin.addEventListener('submit',event=>{
   event.preventDefault();
   if(!demoLogin.reportValidity()) return;
   const button=demoLogin.querySelector('button[type="submit"]');
   if(button){button.disabled=true;button.textContent='Opening demo…';}
   window.location.href='dashboard.html?demo=1';
  });
 }
 document.querySelectorAll('[data-google-demo]').forEach(button=>{
  button.addEventListener('click',()=>{
   const form=button.closest('form');
   if(form && form.hasAttribute('data-demo-login')){
    window.location.href='dashboard.html?demo=1';
   }else{
    const note=form?.querySelector('[data-form-message]');
    if(note) note.textContent='Google sign-in is not connected yet. Use the email form to enter demo mode.';
   }
  });
 });
});
