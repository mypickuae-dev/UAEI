(()=>{
  const serviceTiles=[
    ['property','property-v1.png','Property Discovery','اكتشاف العقارات','Search, compare and explore properties','ابحث وقارن واستكشف العقارات'],
    ['verify','verify-v1.png','Verify Property','تحقق من العقار','Check title, ownership and project status','تحقق من الملكية وحالة المشروع'],
    ['rates','finance-v1.png','Finance & Escrow','التمويل والضمان','Finance readiness and escrow visibility','الجاهزية للتمويل ووضوح الضمان'],
    ['buy','contracts-v1.png','Contracts & Ownership','العقود والملكية','Digital contracts and ownership transfer','العقود الرقمية ونقل الملكية'],
    ['market','market-v1.png','Market Intelligence','ذكاء السوق','Prices, trends and investment analysis','الأسعار والاتجاهات والتحليل'],
    ['handover','management-v1.png','Property Management','إدارة العقار','Post-handover services and maintenance','خدمات ما بعد التسليم والصيانة']
  ];
  replicaHome=function(){
    const apps=S.records.length||12;
    return `<div class="adpi-reference-home">
      <section class="adpi-reference-hero">
        <div class="adpi-reference-copy"><span class="eyeline">${tr('Abu Dhabi Property Intelligence','أبوظبي للذكاء العقاري')}</span><h1>${tr('One Click. One Journey. One Vision.','نقرة واحدة. رحلة واحدة. رؤية واحدة.')}</h1><h2>${tr('Every property journey, connected with confidence.','كل رحلة عقارية مترابطة بثقة.')}</h2><div class="gold-rule"></div><p>${tr('Discover, verify, finance, transact and manage Abu Dhabi real estate through one clear, trusted and accountable experience.','اكتشف وتحقق وموّل وأنجز وأدر عقارات أبوظبي عبر تجربة واحدة واضحة وموثوقة ومسؤولة.')}</p><div class="adpi-reference-actions"><button class="primary" data-fn="start">${tr('Start Your Property Journey','ابدأ رحلتك العقارية')}</button><button class="secondary" data-route="services">${tr('Explore All Services','استكشف جميع الخدمات')}</button></div></div>
        <div class="adpi-hero-trust"><button data-route="property"><b>⌕</b><span><strong>${tr('Discover','اكتشف')}</strong><small>${tr('Trusted property choices','خيارات عقارية موثوقة')}</small></span></button><button data-route="verify"><b>◇</b><span><strong>${tr('Verify','تحقق')}</strong><small>${tr('Project and ownership signals','مؤشرات المشروع والملكية')}</small></span></button><button data-route="rates"><b>▥</b><span><strong>${tr('Finance','موّل')}</strong><small>${tr('Readiness and escrow','الجاهزية والضمان')}</small></span></button><button data-route="buy"><b>◆</b><span><strong>${tr('Transact','أنجز')}</strong><small>${tr('Contract and ownership','العقد والملكية')}</small></span></button></div>
      </section>
      <aside class="adpi-reference-side"><section class="adpi-access-card"><header>${tr('I am a…','أنا…')}</header><div><button onclick="accessModal('property')"><b>◉</b><span><strong>${tr('Resident Buyer','مشتري مقيم')}</strong><small>${tr('Personal property journey','رحلة عقارية شخصية')}</small></span><i>›</i></button><button onclick="accessModal('investors')"><b>◎</b><span><strong>${tr('International Investor','مستثمر دولي')}</strong><small>${tr('Remote investor guidance','إرشاد استثماري عن بُعد')}</small></span><i>›</i></button><button onclick="accessModal('register')"><b>◇</b><span><strong>${tr('Broker or Partner','وسيط أو شريك')}</strong><small>${tr('Mandates and partner services','التفويضات وخدمات الشركاء')}</small></span><i>›</i></button></div></section><section class="adpi-live-card"><header>${tr('Live System Status','حالة النظام المباشرة')}</header>${[[tr('DMT / ADREC Integration','تكامل دائرة البلديات وADREC'),'Online'],[tr('Bank & Finance Connectivity','اتصال البنوك والتمويل'),'Online'],[tr('Escrow & Payments','الضمان والمدفوعات'),'Online'],[tr('Data Security & Audit Log','أمن البيانات وسجل التدقيق'),'Active']].map(x=>`<div><b>✓</b><span>${x[0]}</span><em>${tr(x[1],x[1]==='Active'?'نشط':'متصل')}</em></div>`).join('')}</section></aside>
      <section class="adpi-reference-services"><header><h2>${tr('Explore Property Services','استكشف خدمات العقارات')}</h2><button data-route="services">${tr('View All Services','عرض جميع الخدمات')}</button></header><div>${serviceTiles.map(s=>`<button data-route="${s[0]}"><img src="../../assets/portal-icons/${s[1]}" alt=""><strong>${tr(s[2],s[3])}</strong><small>${tr(s[4],s[5])}</small><i>›</i></button>`).join('')}</div></section>
      <section class="adpi-reference-journey"><div class="adpi-journey-panel"><header>${tr('Your Property Journey','رحلتك العقارية')} <small>· ${tr('A to Z Process','من البداية للنهاية')}</small></header><div class="adpi-journey-steps">${[['register','◉','Register & Verify','التسجيل والتحقق'],['property','⌕','Search & Compare','البحث والمقارنة'],['verify','◇','Verify & Validate','التحقق والتدقيق'],['rates','▥','Finance & Escrow','التمويل والضمان'],['buy','▤','Contract & Register','العقد والتسجيل'],['handover','◆','Handover & Manage','التسليم والإدارة']].map((j,i)=>`<button data-route="${j[0]}"><b>${j[1]}</b><span>${i+1}. ${tr(j[2],j[3])}</span></button>`).join('')}</div></div><div class="adpi-kpi-panel"><header>${tr('My ADPI Dashboard','لوحة تحكم ADPI')}</header><div>${[[apps,tr('Active Journeys','رحلات نشطة')],[8,tr('Verified Projects','مشاريع موثقة')],[5,tr('Pending Actions','إجراءات معلقة')],['96%',tr('Pilot Readiness','جاهزية التجربة')]].map(k=>`<span><strong>${k[0]}</strong><small>${k[1]}</small></span>`).join('')}</div></div></section>
    </div>`;
  };
  function decorateReference(){
    const top=document.getElementById('topbar');
    if(top&&!top.querySelector('.adpi-primary-nav')){
      const nav=document.createElement('nav');nav.className='adpi-primary-nav';
      nav.innerHTML=[["home","Home","الرئيسية"],["services","Services","الخدمات"],["investors","Invest & AI","الاستثمار والذكاء"],["rates","Finance","التمويل"],["ai","Support","الدعم"]].map(x=>`<button class="${S.route===x[0]?'active':''}" data-route="${x[0]}">${tr(x[1],x[2])}</button>`).join('');
      top.appendChild(nav);
    }
    document.querySelectorAll('.portal-screen-kicker').forEach(x=>x.textContent=tr('ABU DHABI PROPERTY INTELLIGENCE','أبوظبي للذكاء العقاري'));
  }
  const renderReferenceBase=render;
  render=function(){renderReferenceBase();decorateReference()};
  render();
})();
