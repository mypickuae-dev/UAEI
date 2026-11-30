'use strict';
const UAEI_MODE=location.pathname.includes('abu-dhabi')?'abu-dhabi':'dubai';
const ABU_PROPERTIES=[['ADPI-P001','Saadiyat Cultural Residence','Saadiyat Island','Apartment',2,2850000,5.1],['ADPI-P002','Yas Waterfront Home','Yas Island','Apartment',1,1720000,5.7],['ADPI-P003','Al Reem Skyline Residence','Al Reem Island','Apartment',2,1950000,6.0],['ADPI-P004','Al Maryah Business Centre','Al Maryah Island','Office',0,4200000,5.9],['ADPI-P005','Khalifa City Garden Villa','Khalifa City','Villa',4,6100000,4.6],['ADPI-P006','Corniche Sea View Home','Abu Dhabi Corniche','Apartment',3,3450000,5.3],['ADPI-P007','Al Raha Beach Villa','Al Raha Beach','Villa',4,7800000,4.5],['ADPI-P008','Masdar Innovation Workspace','Masdar City','Office',0,2100000,6.4],['ADPI-P009','Hudayriyat Beach Residence','Al Hudayriyat Island','Apartment',3,3600000,5.2],['ADPI-P010','Al Bateen Garden Villa','Al Bateen','Villa',5,8900000,4.4],['ADPI-P011','Zayed City Business Hub','Zayed City','Office',0,2750000,6.1]];
const ADPI_AR={
  'Property Discovery':'اكتشاف العقارات','Verify Property':'التحقق من العقار','Finance & Escrow':'التمويل والضمان','Contracts & Ownership':'العقود والملكية','Project Verification':'التحقق من المشروع','Property Management':'إدارة العقار','Market Intelligence':'ذكاء السوق','Investors':'المستثمرون','Brokers & Developers':'الوسطاء والمطورون','AI Assistance':'مساعدة الذكاء الاصطناعي','Governance':'الحوكمة',
  'Start a Service':'ابدأ خدمة','Watch ADPI Overview':'شاهد نظرة ADPI','Explore Property Services':'استكشف خدمات العقارات','My ADPI Dashboard':'لوحة تحكم ADPI','Live System Status':'حالة النظام المباشرة','Your Property Journey':'رحلتك العقارية','A to Z Process':'من البداية إلى النهاية','Key Performance (Pilot)':'مؤشرات الأداء (تجريبي)',
  'Project Verification & Trust Signals':'التحقق من المشروع ومؤشرات الثقة','View Project Details':'عرض تفاصيل المشروع','Project verification details':'تفاصيل التحقق من المشروع','Verified Project':'مشروع موثق','Verified sample project':'مشروع تجريبي موثق','Trust & Verification Signals':'مؤشرات الثقة والتحقق','Developer Status':'حالة المطور','Project ID':'معرّف المشروع','Area':'المنطقة','Status':'الحالة','Active & Verified sample':'نشط وموثق تجريبياً','Continue with this property':'المتابعة بهذا العقار','Verify identity with UAE PASS demo':'التحقق من الهوية عبر نموذج UAE PASS',
  'Register & Create Profile':'التسجيل وإنشاء الملف','Create or update your ADPI profile':'إنشاء أو تحديث ملف ADPI','Identity, Consent & Data Protection':'الهوية والموافقة وحماية البيانات','Identity Verification':'التحقق من الهوية','Consent Controls':'ضوابط الموافقة','Privacy & Security':'الخصوصية والأمان','Audit Trail':'سجل التدقيق','Manage My Consents':'إدارة موافقاتي','View Audit Trail':'عرض سجل التدقيق',
  'Complete your journey for':'أكمل رحلتك إلى','Identity & consent':'الهوية والموافقة','Property request':'طلب العقار','Verify & route':'التحقق والتوجيه','Receipt & review':'الإيصال والمراجعة','Official follow-up':'المتابعة الرسمية','Journey purpose':'غرض الرحلة','Preferred viewing date':'تاريخ المعاينة المفضل','Payment route':'طريقة الدفع','Proposed offer / budget (AED)':'العرض المقترح / الميزانية (درهم)','Residency / investor status':'حالة الإقامة / المستثمر','Finance readiness':'الجاهزية للتمويل','Additional instructions':'تعليمات إضافية','Supporting documents':'المستندات الداعمة','Confirm this demonstration request':'تأكيد هذا الطلب التجريبي','Save dummy request & continue to verification':'حفظ الطلب التجريبي والمتابعة للتحقق','Previous':'السابق','Continue':'متابعة','Track application':'تتبع الطلب',
  'Saadiyat Cultural Residence':'سكن السعديات الثقافي','Saadiyat Island':'جزيرة السعديات','Yas Waterfront Home':'منزل واجهة ياس البحرية','Yas Island':'جزيرة ياس','Al Reem Skyline Residence':'سكن أفق الريم','Al Reem Island':'جزيرة الريم','Al Maryah Business Centre':'مركز أعمال المارية','Al Maryah Island':'جزيرة المارية','Khalifa City Garden Villa':'فيلا حدائق مدينة خليفة','Khalifa City':'مدينة خليفة','Corniche Sea View Home':'منزل بإطلالة بحرية على الكورنيش','Abu Dhabi Corniche':'كورنيش أبوظبي','Al Raha Beach Villa':'فيلا شاطئ الراحة','Al Raha Beach':'شاطئ الراحة','Masdar Innovation Workspace':'مساحة عمل مصدر للابتكار','Masdar City':'مدينة مصدر','Apartment':'شقة','Villa':'فيلا','Office':'مكتب','bedrooms':'غرف نوم'
};
ADPI_AR['Back to UAEI']='العودة إلى UAEI';
if(UAEI_MODE==='abu-dhabi'){
  demoProperties.splice(0,demoProperties.length,...ABU_PROPERTIES.map(x=>({id:x[0],name:x[1],area:x[2],type:x[3],beds:x[4],price:x[5],yield:x[6],status:'Verified sample'})));
}
function uaeiBrandText(value){
  if(UAEI_MODE!=='abu-dhabi'||!value)return value;
  let output=value
    .replace(/DLD\s*\/\s*RERA/g,'DMT / ADREC')
    .replace(/Dubai Property Intelligence/g,'Abu Dhabi Property Intelligence')
    .replace(/Dubai property/g,'Abu Dhabi property')
    .replace(/Dubai Market/g,'Abu Dhabi Market')
    .replace(/Dubai real estate/g,'Abu Dhabi real estate')
    .replace(/\bDubai\b/g,'Abu Dhabi')
    .replace(/\bDPI\b/g,'ADPI');
  if(typeof S!=='undefined'&&S.lang==='ar'){
    output=output.replace(/دبي/g,'أبوظبي');
    Object.entries(ADPI_AR).sort((a,b)=>b[0].length-a[0].length).forEach(([en,ar])=>{output=output.split(en).join(ar)});
  }
  return output;
}
function uaeiBrand(root){
  if(!root)return;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  const nodes=[];
  let node;
  while(node=walker.nextNode())nodes.push(node);
  nodes.forEach(textNode=>{
    if(textNode.parentElement?.closest('script,style'))return;
    const branded=uaeiBrandText(textNode.nodeValue);
    if(branded!==textNode.nodeValue)textNode.nodeValue=branded;
  });
  const elements=root.nodeType===Node.ELEMENT_NODE?[root,...root.querySelectorAll('*')]:[];
  elements.forEach(element=>{
    ['placeholder','aria-label','title','alt'].forEach(attribute=>{
      if(!element.hasAttribute(attribute))return;
      const current=element.getAttribute(attribute);
      const branded=uaeiBrandText(current);
      if(branded!==current)element.setAttribute(attribute,branded);
    });
  });
  document.title=UAEI_MODE==='abu-dhabi'?'ADPI — Abu Dhabi Property Intelligence':'DPI — Dubai Property Intelligence';
  if(!document.querySelector('.uaei-back')){
    const button=document.createElement('button');
    button.className='uaei-back';
    button.innerHTML='‹ <b>Back to UAEI</b>';
    button.onclick=()=>location.href='../../';
    const actions=document.querySelector('.portal-head-actions');
    actions?actions.prepend(button):document.body.appendChild(button);
  }
}
let baseRender=render;
render=function(){baseRender();uaeiBrand(document.getElementById('app'))};
const brandObserver=new MutationObserver(mutations=>{
  mutations.forEach(mutation=>{
    if(mutation.type==='characterData'&&mutation.target.parentElement)uaeiBrand(mutation.target.parentElement);
    mutation.addedNodes.forEach(added=>{
      if(added.nodeType===Node.ELEMENT_NODE)uaeiBrand(added);
      if(added.nodeType===Node.TEXT_NODE&&added.parentElement)uaeiBrand(added.parentElement);
    });
  });
});
brandObserver.observe(document.body,{childList:true,subtree:true,characterData:true});
let style=document.createElement('style');
style.textContent=`.uaei-back{position:static!important;z-index:auto;border:1px solid #d8b45d;background:#092942;color:#fff;border-radius:9px;padding:10px 13px;box-shadow:none;font:700 13px Segoe UI;cursor:pointer;white-space:nowrap}.uaei-back b{color:#e8c36c}${UAEI_MODE==='abu-dhabi'?`.replica-hero{background-image:linear-gradient(90deg,#fff 0%,#ffffffec 34%,#fff0 66%),url('assets/adpi-skyline-photo.jpg')!important}.booking-header{background-image:linear-gradient(90deg,#fff 0%,#ffffffd8 44%,#fff0),url('assets/adpi-skyline-photo.jpg')!important}.replica-services>div>button:nth-child(1){background-image:linear-gradient(#ffffffe0,#ffffffe0),url('assets/adpi-service-1.jpg')!important}.replica-services>div>button:nth-child(2){background-image:linear-gradient(#ffffffe0,#ffffffe0),url('assets/adpi-service-2.jpg')!important}.replica-services>div>button:nth-child(3){background-image:linear-gradient(#ffffffe0,#ffffffe0),url('assets/adpi-service-3.jpg')!important}.replica-services>div>button:nth-child(4){background-image:linear-gradient(#ffffffe0,#ffffffe0),url('assets/adpi-service-4.jpg')!important}.replica-services>div>button:nth-child(5){background-image:linear-gradient(#ffffffe0,#ffffffe0),url('assets/adpi-service-5.jpg')!important}.replica-services>div>button:nth-child(6){background-image:linear-gradient(#ffffffe0,#ffffffe0),url('assets/adpi-service-6.jpg')!important}`:''}`;
document.head.appendChild(style);
render();
