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
    '<article class="meta-candidate"><label class="meta-pick"><input type="checkbox" data-pick="'+i+'" disabled> Candidato '+(i+1)+' · selecionar para análise</label>'+
    '<div class="meta-grid">'+
    metaField(i,"PRODUTO / OFERTA","title","Nome do produto","text",true)+
    metaField(i,"LINK DIRETO DO ANÚNCIO NA META","url","https://www.facebook.com/ads/library/...","url",true)+
    metaField(i,"ANUNCIANTE / PÁGINA","advertiser","Nome da página")+
    metaField(i,"PREÇO / CONDIÇÃO OBSERVADA","price","Ex.: R$ 27 ou não informado")+
    metaField(i,"DATA DE INÍCIO (SE VISÍVEL)","date","Data mostrada na biblioteca")+
    metaField(i,"FORMATO","format","Vídeo, imagem, carrossel")+
    '<div class="meta-field full"><label>GANCHO, PROMESSA E OBSERVAÇÕES VISÍVEIS</label><textarea data-notes="'+i+'" rows="2" placeholder="Descreva o que o anúncio apresenta, sem copiar o texto integral."></textarea></div></div></article>'
  )).join("");
  overlay.innerHTML =
  '<style>'+
  '#metaAdsLab *{box-sizing:border-box}#metaAdsLab .meta-window{width:min(780px,100%);max-height:94dvh;overflow:auto;background:linear-gradient(145deg,#14243a,#080f1c);border:1px solid #d9b87566;border-radius:17px;padding:18px;color:#e8edf6;box-shadow:0 24px 90px #000b}'+
  '#metaAdsLab .meta-head{display:flex;justify-content:space-between;gap:12px;align-items:flex-start}#metaAdsLab h2{font-size:20px;margin:4px 0 8px}#metaAdsLab p{font-size:12px;line-height:1.55;color:#aebbd0}'+
  '#metaAdsLab .meta-candidate{border:1px solid #354a65;border-radius:12px;padding:12px;margin:10px 0;background:#0b1728}#metaAdsLab .meta-pick{display:flex;align-items:center;gap:9px;font-size:12px;font-weight:700;color:#f1e2be}'+
  '#metaAdsLab .meta-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin-top:11px}#metaAdsLab .meta-field{min-width:0;display:flex;flex-direction:column;gap:5px}#metaAdsLab .meta-field.full{grid-column:1/-1}'+
  '#metaAdsLab .meta-field label{font-size:9px;letter-spacing:.6px;color:#b9c6d7}#metaAdsLab input:not([type=checkbox]),#metaAdsLab textarea{width:100%;min-width:0;border:1px solid #354a65;background:#07111f;color:#eef3f9;border-radius:8px;padding:10px;font:12px inherit}'+
  '#metaAdsLab input:focus,#metaAdsLab textarea:focus{outline:2px solid #70d9e8;outline-offset:1px}#metaAdsLab .meta-actions{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:14px}'+
  '#metaAdsLab .meta-actions button{border:1px solid #d9b875;border-radius:9px;padding:12px 15px;background:linear-gradient(120deg,#f0dba9,#c39b57);color:#171a22;font-weight:800}#metaAdsLab .meta-close{background:#15263b!important;color:#e8edf6!important;border-color:#435b76!important}#metaAdsLab .meta-status{font-size:11px;color:#a9e9ef;min-height:16px}'+
  '@media(max-width:520px){#metaAdsLab .meta-window{padding:13px}#metaAdsLab .meta-grid{grid-template-columns:1fr}#metaAdsLab .meta-field.full{grid-column:auto}#metaAdsLab h2{font-size:18px}}'+
  '</style>'+
  '<section class="meta-window" role="dialog" aria-modal="true" aria-labelledby="metaLabTitle">'+
  '<div class="meta-head"><div><div style="font-size:10px;letter-spacing:2px;color:#d9b875">KRYA · PESQUISA E DESENVOLVIMENTO</div><h2 id="metaLabTitle">Laboratório de produtos · Meta Ads</h2></div><button type="button" class="meta-close" id="metaLabClose" style="border:1px solid;border-radius:8px;padding:7px 11px">Fechar</button></div>'+
  '<p>Pesquise na Biblioteca de Anúncios da Meta, registre de 3 a 5 ofertas e marque exatamente três para a engenharia reversa. Preencha apenas o que estiver visível.</p>'+
  '<p><a href="'+META_LIBRARY_URL+'" target="_blank" rel="noopener" style="color:#8ce0b4;font-weight:700">Abrir Biblioteca de Anúncios da Meta ↗</a></p>'+
  '<p style="font-size:11px;color:#e5d19d">Importante: anúncios ativos e tempo no ar não comprovam vendas. A Meta não fornece um ranking público de vendas para anúncios comerciais comuns.</p>'+
  '<div id="metaCandidateRows">'+candidates+'</div>'+
  '<div class="meta-actions"><span id="metaLabCount" class="meta-status">0 candidatos preenchidos · 0/3 selecionados</span><button type="button" id="metaLabRun" disabled style="opacity:.5">Preparar análise dos três</button></div>'+
  '<p id="metaLabStatus" class="meta-status"></p></section>';
  document.body.append(overlay);
  const $ = selector => overlay.querySelector(selector);
  const read = i => ({
    title:$('[data-title="'+i+'"]').value.trim(),url:$('[data-url="'+i+'"]').value.trim(),
    advertiser:$('[data-advertiser="'+i+'"]').value.trim(),price:$('[data-price="'+i+'"]').value.trim(),
    date:$('[data-date="'+i+'"]').value.trim(),format:$('[data-format="'+i+'"]').value.trim(),
    notes:$('[data-notes="'+i+'"]').value.trim()
  });
  const refresh = () => {
    let filled=0,selected=0;
    for(let i=0;i<5;i++){
      const v=read(i),check=$('[data-pick="'+i+'"]'),ready=!!(v.title&&v.url);
      if(v.title||v.url)filled++;
      check.disabled=!ready;
      if(!ready)check.checked=false;
      if(check.checked)selected++;
    }
    $("#metaLabCount").textContent=filled+" candidatos preenchidos · "+selected+"/3 selecionados";
    $("#metaLabRun").disabled=selected!==3;
    $("#metaLabRun").style.opacity=selected===3?"1":".5";
  };
  $("#metaCandidateRows").addEventListener("input",refresh);
  $("#metaCandidateRows").addEventListener("change",refresh);
  $("#metaLabClose").onclick=()=>overlay.remove();
  overlay.addEventListener("click",e=>{if(e.target===overlay)overlay.remove()});
  refresh();
  $("#metaLabRun").onclick=()=>{
    const selected=[];
    for(let i=0;i<5;i++){
      const v=read(i),check=$('[data-pick="'+i+'"]');
      if(v.title||v.url){
        if(!v.title||!v.url){$("#metaLabStatus").textContent="Complete o nome e o link de cada candidato iniciado.";return}
        if(!/^https?:\/\//i.test(v.url)){ $("#metaLabStatus").textContent="O link do candidato "+(i+1)+" precisa começar com https:// ou http://.";return }
        if(check.checked)selected.push(v);
      }
    }
    if(selected.length!==3){$("#metaLabStatus").textContent="Marque exatamente três produtos.";return}
    const evidence=selected.map((x,i)=>[
      "CANDIDATO "+(i+1),"Produto/oferta: "+x.title,"Link Meta Ad Library: "+x.url,
      "Anunciante: "+(x.advertiser||"Não informado"),"Preço: "+(x.price||"Não informado"),
      "Início do anúncio: "+(x.date||"Não informado"),"Formato: "+(x.format||"Não informado"),
      "Observações: "+(x.notes||"Não informado")
    ].join("\n")).join("\n\n");
    const task = "FLUXO COMPLETO DO LABORATÓRIO META ADS · LOW-TICKET\n\n"+
      "O usuário pesquisou de 3 a 5 ofertas na Biblioteca da Meta e selecionou estes três candidatos:\n"+evidence+
      "\n\nFASE 1 · VERIFICAR EVIDÊNCIAS\nTente verificar os links da Meta Ad Library. Informe claramente o que foi observado, o que é inferência e o que não foi possível verificar. Não declare que são os mais vendidos: a biblioteca não fornece ranking público de vendas para anúncios comerciais comuns. Duração, variações e consistência são sinais indiretos, não prova de vendas. Não invente preço, anunciante, data, métrica ou resultado."+
      "\n\nFASE 2 · ENGENHARIA REVERSA\nPara cada oferta, analise público provável, problema, desejo, promessa, mecanismo, formato, entregáveis, preço, bônus, garantia, CTA, ângulo criativo, estrutura da página e objeções. Registre fatos, hipóteses e lacunas separadamente. Analise a estratégia, não copie textos, marca, identidade visual, vídeos, imagens, aulas, arquivos ou conteúdo protegido."+
      "\n\nFASE 3 · ESCOLHER A OPORTUNIDADE\nCompare os três, identifique padrões e lacunas de mercado e recomende qual oportunidade desenvolver primeiro. Justifique a decisão com evidências disponíveis, diferenciação possível, dificuldade de produção e riscos."+
      "\n\nFASE 4 · CRIAR NOSSO PRODUTO ORIGINAL\nDesenvolva um produto digital original: nome e posicionamento próprios, público específico, problema, transformação realista, mecanismo original, sumário completo, conteúdo detalhado de cada módulo/parte, formato, entregáveis, bônus próprios, preço inicial para teste, oferta, objeções e respostas, copy completa da página de vendas, roteiro de criativo original e plano de validação de baixo custo. Não invente depoimentos, estatísticas, resultados ou garantias."+
      "\n\nFASE 5 · SUPERVISÃO E ENTREGA\nO Supervisor revisa originalidade, coerência, clareza, viabilidade, completude e alegações. Salve na Biblioteca artefatos separados: análise comparativa, engenharia reversa dos três, briefing do produto original, conteúdo do produto, oferta/copy e plano de validação. Se o acesso aos anúncios falhar, não simule verificação: registre a limitação e continue somente com os dados fornecidos.";
    const field=document.getElementById("task");
    if(!field){$("#metaLabStatus").textContent="Campo de missão não encontrado. Feche a janela e atualize a página.";return}
    field.value=task;overlay.remove();field.focus();
    document.getElementById("taskForm")?.scrollIntoView({behavior:"smooth",block:"center"});
    const toast=document.getElementById("toast");
    if(toast){toast.textContent="Fluxo preparado. Revise o comando e toque em Enviar para executar.";toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),3500)}
  };
}
document.addEventListener("click",event=>{
  const trigger=event.target.closest("[data-open-meta-flow]");
  if(!trigger)return;
  event.preventDefault();
  openMetaLab();
});
