(function(){
function hit(cls,label,action){return '<button type="button" class="ref-hit '+cls+'" aria-label="'+label+'" onclick="'+action+'">'+label+'</button>'}
function canvas(image,kind,hits){return '<div class="adpi-reference-canvas-shell"><main class="adpi-reference-canvas '+kind+'"><img src="assets/'+image+'" alt="ADPI '+kind+' reference interface">'+hits.join('')+'</main></div>'}
replicaHome=function(){return canvas('adpi-reference-home-v2.jpg','home-reference',[
hit('ref-home','Home',"route('home')"),hit('ref-services','Services',"route('services')"),hit('ref-invest','Invest and joint ventures',"route('property')"),hit('ref-finance','Finance',"route('rates')"),hit('ref-support','Support',"route('ai')"),hit('ref-back-uaei','Back to UAEI',"location.href='../../index.html'"),hit('ref-login','Log in',"S.adpiRegistrationStep=0;route('register')"),hit('ref-register','Register',"S.adpiRegistrationStep=0;route('register')"),hit('ref-search','Search properties and services',"route('property')"),hit('ref-service-grid','Explore ADPI services',"route('services')"),hit('ref-citizen','Emirati Citizen',"S.role='citizen';S.adpiRegistrationStep=0;route('register')"),hit('ref-resident','UAE Resident',"S.role='buyer';S.adpiRegistrationStep=0;route('register')"),hit('ref-investor','Overseas Investor or Visitor',"S.role='investor';S.adpiRegistrationStep=0;route('register')"),hit('ref-create','Create my ADPI ID',"S.adpiRegistrationStep=0;route('register')"),hit('ref-guest','Browse as guest',"guestDemo('property')"),hit('ref-ask','Ask ADPI',"route('ai')")]);}
function exactIdentityReference(){return canvas('adpi-reference-identity-v2.jpg','identity-reference',[
hit('ref-id-citizen','Continue as Emirati Citizen',"S.role='citizen';S.adpiRegistrationStep=1;render()"),hit('ref-id-resident','Continue as UAE Resident',"S.role='buyer';S.adpiRegistrationStep=1;render()"),hit('ref-id-investor','Register as Overseas Investor or Visitor',"S.role='investor';S.adpiRegistrationStep=1;render()"),hit('ref-id-guest','Browse as guest',"guestDemo('property')"),hit('ref-id-profile','Continue to profile',"S.adpiRegistrationStep=1;render()"),hit('ref-id-back','Back to services',"route('home')")]);}
const priorExactIdentity=exactIdentity;
exactIdentity=function(){return S.adpiRegistrationStep===1?profileContinuation():exactIdentityReference()};
const exactRenderBase=render;
render=function(){exactRenderBase();document.body.classList.toggle('adpi-exact-canvas',S.route==='home'||(S.route==='register'&&S.adpiRegistrationStep!==1));};
render();
})();
