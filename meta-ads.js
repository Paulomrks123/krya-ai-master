const META_LIBRARY_URL = "https://www.facebook.com/ads/library/";

function metaField(i, label, attr, placeholder, type = "text", full = false) {
  return '<div class="meta-field'+(full?' full':'')+'"><label>'+label+'</label><input type="'+type+'" data-'+attr+'="'+i+'" placeholder="'+placeholder+'"></div>';
}
function openMetaLab() {
  document.getElementById("metaAdsLab")?.remove();
  const overlay = document.createElement("div");
  overlay.id = "metaAdsLab";
  overlay.style.cssText = "position:fixed;inset:0;z-index:300;background:#020711ed;backdrop-filter:blur(9px);display:grid;place-items:center;padding:12px";
  const candidates = Array.from({length:5},(_,i)=>(
    '<article class="meta-candidate"><label class="meta-pick"><input type="checkbox" data-pick="'+i+'" disabled> Oportunidade '+(i+1)+' · incluir na comparação</label>'+
    '<div class="meta-grid">'+
    metaField(i,"PRODUTO / OFERTA","title","Nome do produto","text",true)+
    metaField(i,"LINK DA PESQUISA / ANÚNCIO NA META","url","https://www.facebook.com/ads/library/...","url",true)+
    metaField(i,"ANUNCIANTE / PÁGINA","advertiser","Nome da página")+
    metaField(i,"ANÚNCIOS ATIVOS ENCONTRADOS","count","Mínimo: 20","number")+
    metaField(i,"PREÇO / CONDIÇÃO OBSERVADA","price","Ex.: R$ 27 ou não informado")+
    metaField(i,"ANÚNCIO MAIS ANTIGO (SE VISÍVEL)","date","Data de início")+
    '<div class="meta-field full"><label>LINKS DOS 5 CRIATIVOS DA META (UM POR LINHA)</label><textarea data-creatives="'+i+'" rows="5" placeholder="Cole cinco links dos anúncios/criativos, um por linha."></textarea></div>'+
    '<div class="meta-field full"><label>GANCHO, PROMESSA E OBSERVAÇÕES</label><textarea data-notes="'+i+'" rows="2" placeholder="Registre somente o que foi observado."></textarea></div></div></article>'
  )).join("");
  overlay.innerHTML =
  '<style>'+
  '#metaAdsLab *{box-sizing:border-box}#metaAdsLab .meta-window{width:min(820px,100%);max-height:94dvh;overflow:auto;background:linear-gradient(145deg,#14243a,#080f1c);border:1px solid #d9b87566;border-radius:17px;padding:18px;color:#e8edf6;box-shadow:0 24px 90px #000b}'+
  '#metaAdsLab .meta-head{display:flex;justify-content:space-between;gap:12px;align-items:flex-start}#metaAdsLab h2{font-size:20px;margin:4px 0 8px}#metaAdsLab p{font-size:12px;line-height:1.55;color:#aebbd0}'+
  '#metaAdsLab .meta-candidate{border:1px solid #354a65;border-radius:12px;padding:12px;margin:10px 0;background:#0b1728}#metaAdsLab .meta-pick{display:flex;align-items:center;gap:9px;font-size:12px;font-weight:700;color:#f1e2be}'+
  '#metaAdsLab .meta-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin-top:11px}#metaAdsLab .meta-field{min-width:0;display:flex;flex-direction:column;gap:5px}#metaAdsLab .meta-field.full{grid-column:1/-1}'+
  '#metaAdsLab .meta-field label{font-size:9px;letter-spacing:.6px;color:#b9c6d7}#metaAdsLab input:not([type=checkbox]),#metaAdsLab textarea{width:100%;min-width:0;border:1px solid #354a65;background:#07111f;color:#eef3f9;border-radius:8px;padding:10px;font:12px inherit}'+
  '#metaAdsLab input:focus,#metaAdsLab textarea:focus{outline:2px solid #70d9e8;outline-offset:1px}#metaAdsLab .meta-actions{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:14px}'+
  '#metaAdsLab button{cursor:pointer}#metaAdsLab .meta-actions button,#metaAdsLab .meta-search{border:1px solid #d9b875;border-radius:9px;padding:11px 14px;background:linear-gradient(120deg,#f0dba9,#c39b57);color:#171a22;font-weight:800}#metaAdsLab .meta-close{background:#15263b!important;color:#e8edf6!important;border:1px solid #435b76!important;border-radius:8px;padding:7px 11px}#metaAdsLab .meta-status{font-size:11px;color:#a9e9ef;min-height:16px}#metaAdsLab .meta-search-row{display:grid;grid-template-columns:1fr auto;gap:9px;align-items:end;margin:12px 0}#metaAdsLab .meta-search-row label{display:block;font-size:10px;color:#d9b875;margin-bottom:5px}#metaAdsLab .meta-search-row input{width:100%;border:1px solid #354a65;background:#07111f;color:#eef3f9;border-radius:8px;padding:11px}'+
  '@media(max-width:520px){#metaAdsLab .meta-window{padding:13px}#metaAdsLab .meta-grid{grid-template-columns:1fr}#metaAdsLab .meta-field.full{grid-column:auto}#metaAdsLab h2{font-size:18px}#metaAdsLab .meta-search-row{grid-template-columns:1fr}}'+
  '</style>'+
  '<section class="meta-window" role="dialog" aria-modal="true" aria-labelledby="metaLabTitle">'+
  '<div class="meta-head"><div><div style="font-size:10px;letter-spacing:2px;color:#d9b875">KRYA · PESQUISA ASSISTIDA E DESENVOLVIMENTO</div><h2 id="metaLabTitle">Laboratório de produtos · Meta Ads</h2></div><button type="button" class="meta-close" id="metaLabClose">Fechar</button></div>'+
  '<p>Este é um fluxo de pesquisa assistida: informe um nicho ou produto para direcionar a pesquisa. Se deixar vazio, a Biblioteca abre sem palavra-chave para pesquisa ampla no Brasil. Pesquise somente anúncios ativos.</p>'+
  '<div class="meta-search-row"><div><label for="metaNiche">NICHO OU PALAVRA-CHAVE (OPCIONAL)</label><input id="metaNiche" placeholder="Ex.: receitas low-ticket, emagrecimento, renda extra"></div><button type="button" class="meta-search" id="metaSearch">Pesquisar na Meta ↗</button></div>'+
  '<p style="font-size:11px;color:#f1d99e;border:1px solid #806a3c;padding:10px;border-radius:9px;background:#302713">IMPORTANTE: a contagem de anúncios e os links dos criativos são preenchidos manualmente nesta versão. O KRYA ainda não consulta nem valida automaticamente os anúncios comerciais brasileiros. Não informe números sem conferi-los diretamente na Biblioteca da Meta.</p><p style="font-size:11px;color:#f1d99e">REGRA OBRIGATÓRIA: cada oportunidade precisa ter pelo menos 20 anúncios ativos relacionados ao mesmo produto/oferta. Registre cinco links de criativos reais por oportunidade. O sistema não deve somar anúncios de produtos diferentes.</p>'+
  '<p><a href="'+META_LIBRARY_URL+'" target="_blank" rel="noopener" style="color:#8ce0b4;font-weight:700">Abrir Biblioteca de Anúncios da Meta ↗</a></p>'+
  '<div id="metaCandidateRows">'+candidates+'</div>'+
  '<div class="meta-actions"><span id="metaLabCount" class="meta-status">0 oportunidades válidas · 0/5 selecionadas</span><button type="button" id="metaLabRun" disabled style="opacity:.5">Enviar oportunidades para análise</button></div>'+
  '<p id="metaLabStatus" class="meta-status"></p></section>';
  document.body.append(overlay);
  const $ = selector => overlay.querySelector(selector);
  const read = i => ({
    title:$('[data-title="'+i+'"]').value.trim(),url:$('[data-url="'+i+'"]').value.trim(),
    advertiser:$('[data-advertiser="'+i+'"]').value.trim(),count:Number($('[data-count="'+i+'"]').value||0),
    price:$('[data-price="'+i+'"]').value.trim(),date:$('[data-date="'+i+'"]').value.trim(),
    creatives:$('[data-creatives="'+i+'"]').value.split(/\n/).map(x=>x.trim()).filter(Boolean),
    notes:$('[data-notes="'+i+'"]').value.trim()
  });
  const validUrl = value => /^https?:\/\//i.test(value||"");
  const refresh = () => {
    let valid=0,selected=0;
    for(let i=0;i<5;i++){
      const v=read(i),check=$('[data-pick="'+i+'"]');
      const ready=!!(v.title&&validUrl(v.url)&&v.count>=20&&v.creatives.length>=5&&v.creatives.slice(0,5).every(validUrl));
      check.disabled=!ready;
      if(!ready)check.checked=false;
      else valid++;
      if(check.checked)selected++;
    }
    $("#metaLabCount").textContent=valid+" oportunidades válidas · "+selected+"/5 selecionadas (mínimo 3)";
    $("#metaLabRun").disabled=selected<3||selected>5;
    $("#metaLabRun").style.opacity=selected>=3&&selected<=5?"1":".5";
  };
  $("#metaCandidateRows").addEventListener("input",refresh);
  $("#metaCandidateRows").addEventListener("change",refresh);
  $("#metaLabClose").onclick=()=>overlay.remove();
  overlay.addEventListener("click",e=>{if(e.target===overlay)overlay.remove()});
  $("#metaSearch").onclick=()=>{
    const niche=$("#metaNiche").value.trim();
    const url=new URL(META_LIBRARY_URL);
    url.searchParams.set("active_status","active");
    url.searchParams.set("ad_type","ALL");
    url.searchParams.set("country","BR");
    if(niche)url.searchParams.set("q",niche);
    window.open(url.toString(),"_blank","noopener");
    $("#metaLabStatus").textContent=niche?"Pesquisa direcionada aberta na Meta: "+niche:"Pesquisa ampla aberta na Meta. Escolha oportunidades de diferentes nichos.";
  };
  refresh();
  $("#metaLabRun").onclick=()=>{
    const selected=[];
    for(let i=0;i<5;i++){
      const v=read(i),check=$('[data-pick="'+i+'"]');
      if(check.checked){
        if(!v.title||!validUrl(v.url)||v.count<20||v.creatives.length<5||!v.creatives.slice(0,5).every(validUrl)){
          $("#metaLabStatus").textContent="Cada oportunidade precisa de nome, link, pelo menos 20 anúncios ativos e cinco links de criativos.";return;
        }
        selected.push(v);
      }
    }
    if(selected.length<3||selected.length>5){$("#metaLabStatus").textContent="Selecione de três a cinco oportunidades válidas.";return}
    const evidence=selected.map((x,i)=>[
      "OPORTUNIDADE "+(i+1),"Produto/oferta: "+x.title,"Link da Meta: "+x.url,
      "Anunciante: "+(x.advertiser||"Não informado"),"Quantidade de anúncios ativos informada na pesquisa: "+x.count,
      "Preço: "+(x.price||"Não informado"),"Data de início: "+(x.date||"Não informado"),
      "Cinco criativos de referência:\n"+x.creatives.slice(0,5).map((u,n)=>(n+1)+". "+u).join("\n"),
      "Observações: "+(x.notes||"Não informado")
    ].join("\n")).join("\n\n");
    const niche=$("#metaNiche").value.trim();
    const task = "ETAPA 1 DO FLUXO KRYA · PESQUISA E CURADORIA DE PRODUTOS LOW-TICKET\n\n"+
      "Palavra-chave/nicho informado: "+(niche||"NENHUM. MODO DE PESQUISA AMPLA/AUTOMÁTICA.")+
      "\n\nO usuário pesquisou na Biblioteca de Anúncios da Meta e registrou as oportunidades abaixo. Considere os dados e links como evidências fornecidas pelo usuário, não como verificação automática independente:\n"+evidence+
      "\n\nCRITÉRIOS INEGOCIÁVEIS\n1. Cada oportunidade deve ter no mínimo 20 anúncios ativos relacionados ao MESMO produto/oferta. Não some anúncios de produtos diferentes, nem confunda versões/criativos de um único anúncio com anúncios distintos.\n2. Foram fornecidos cinco links de criativos por oportunidade. Analise cada referência quando estiver acessível. Se algum link não abrir, informe a limitação e não invente o conteúdo.\n3. Não declare que um produto é mais vendido, lucrativo ou validado sem dados verificáveis. A Meta não oferece ranking público de vendas nem métricas de vendas para anúncios comerciais comuns. Quantidade de anúncios ativos é apenas um sinal de atividade publicitária.\n4. Separe fatos observados, inferências e dados ausentes. Não copie textos, marcas, imagens, vídeos, produtos digitais ou materiais protegidos. Extraia princípios de oferta e crie ideias originais somente depois da escolha do usuário.\n\nSUA TAREFA NESTA ETAPA\nA) Conferir consistência dos dados e a regra de 20 anúncios ativos. Marcar como não elegível qualquer oportunidade sem evidência suficiente.\nB) Analisar os cinco criativos de cada oportunidade: formato, gancho, ângulo, promessa, CTA, público provável e padrão visual.\nC) Comparar de três a cinco oportunidades por demanda observável, clareza do problema, força da oferta, diferenciação possível, complexidade de produção e riscos.\nD) Salvar na Biblioteca KRYA um relatório comparativo com os links, cinco criativos, análise, evidências, lacunas e recomendação.\nE) APROVAÇÃO OBRIGATÓRIA: apresentar as oportunidades em cartões numerados e PARAR. Perguntar qual ÚNICO produto o usuário escolhe para desenvolver. NÃO criar produto, copy final, página de vendas, criativos novos, campanha ou materiais finais nesta etapa. Não avance sem a escolha explícita do usuário.";
    const field=document.getElementById("task");
    if(!field){$("#metaLabStatus").textContent="Campo de missão não encontrado. Feche a janela e atualize a página.";return}
    field.value=task;overlay.remove();field.focus();
    document.getElementById("taskForm")?.scrollIntoView({behavior:"smooth",block:"center"});
    const toast=document.getElementById("toast");
    if(toast){toast.textContent="Pesquisa preparada. Revise a missão e toque em Enviar para iniciar a análise.";toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),3500)}
  };
}
document.addEventListener("click",event=>{
  const trigger=event.target.closest("[data-open-meta-flow]");
  if(!trigger)return;
  event.preventDefault();
  openMetaLab();
});
