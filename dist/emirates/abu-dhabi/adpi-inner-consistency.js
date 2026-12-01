(function(){
function unifyInnerHeader(){if(document.body.classList.contains('adpi-exact-canvas'))return;const actions=document.querySelector('.portal-head-actions');if(!actions||actions.querySelector('.uaei-back-inner'))return;const back=document.createElement('button');back.type='button';back.className='uaei-back-inner';back.textContent='‹ Back to UAEI';back.onclick=function(){location.href='../../index.html'};actions.prepend(back)}
const innerRenderBase=render;
render=function(){innerRenderBase();unifyInnerHeader()};
render();
})();
