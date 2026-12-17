import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.0";

const SUPABASE_URL = "https://sgvpkwmhvsjoiwarmzfe.supabase.co";
const SUPABASE_PUBLIC_KEY = "sb_publishable_dhXoNDszYLSv7y-CAYRiZQ_ue6_YR7O";
const META_LIBRARY_URL = "https://www.facebook.com/ads/library/";
const META_STATE_KEY = "krya-meta-lab-state-v2";
let metaClient;
function client() {
  if (!metaClient) metaClient = createClient(SUPABASE_URL, SUPABASE_PUBLIC_KEY);
  return metaClient;
}
function openMetaLab() {
  document.getElementById("metaAdsLab")?.remove();
  const overlay = document.createElement("div");
  overlay.id = "metaAdsLab";
  overlay.style.cssText = "position:fixed;inset:0;z-index:300;background:#020711ed;backdrop-filter:blur(9px);display:grid;place-items:center;padding:max(8px,env(safe-area-inset-top)) max(8px,env(safe-area-inset-right)) max(8px,env(safe-area-inset-bottom)) max(8px,env(safe-area-inset-left));overflow-y:auto;overscroll-behavior:contain";
  overlay.innerHTML = `
  <style>

  #metaAdsLab .meta-head>div{display:none}
  #metaAdsLab .meta-sr-only{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;white-space:nowrap!important;border:0!important}
  #metaAdsLab .meta-field>label{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;white-space:nowrap!important;border:0!important}
  #metaAdsLab .meta-search-row{margin:10px 0 14px}
  #metaAdsLab .meta-smart-top{margin:8px 0 12px;padding:0;border:0}
  #metaAdsLab .meta-smart-input{margin:0 0 9px}
  #metaAdsLab *{box-sizing:border-box}#metaAdsLab .meta-window{width:min(900px,100%);max-height:calc(100vh - 16px);max-height:calc(100dvh - 16px);overflow:auto;overscroll-behavior:contain;background:linear-gradient(145deg,#14243a,#080f1c);border:1px solid #d9b87566;border-radius:17px;padding:18px;color:#e8edf6;box-shadow:0 24px 90px #000b}
  #metaAdsLab .meta-head{display:flex;justify-content:space-between;gap:12px;align-items:flex-start}#metaAdsLab h2{font-size:20px;margin:4px 0 8px}#metaAdsLab p{font-size:12px;line-height:1.55;color:#aebbd0}
  #metaAdsLab .meta-close{background:#15263b;color:#e8edf6;border:1px solid #435b76;border-radius:8px;padding:7px 11px;cursor:pointer}
  #metaAdsLab .meta-search-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px;margin:16px 0}
  #metaAdsLab .meta-field{min-width:0}#metaAdsLab .meta-field.keyword{grid-column:1/-1}
  #metaAdsLab label{display:block;font-size:10px;color:#b9c9dc;margin-bottom:6px;letter-spacing:.45px}
  #metaAdsLab input,#metaAdsLab select,#metaAdsLab textarea{width:100%;min-height:44px;border:1px solid #40536d;background:#07111f;color:#eef3f9;border-radius:9px;padding:11px 12px;outline:none}
  #metaAdsLab .meta-keyword-wrap{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px}#metaAdsLab .meta-voice{min-width:48px;min-height:44px;border:1px solid #4b8c79;border-radius:9px;background:#123528;color:#baf0d2;font-size:18px;font-weight:800;cursor:pointer}#metaAdsLab .meta-voice.listening{background:#5b2525;border-color:#e18b82;color:#ffe2df;animation:metaVoicePulse 1.2s infinite}@keyframes metaVoicePulse{50%{box-shadow:0 0 0 5px #e18b8230}}#metaAdsLab .meta-voice-status{grid-column:1/-1;margin-top:5px;font-size:10px;color:#a9e9ef;min-height:14px}
  #metaAdsLab input:focus,#metaAdsLab select:focus,#metaAdsLab textarea:focus{border-color:#70d9e8;box-shadow:0 0 0 3px #70d9e81c}
  #metaAdsLab .meta-search-action{grid-column:1/-1;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}#metaAdsLab button.secondary{border:1px solid #526b88;border-radius:9px;min-height:44px;padding:10px 14px;background:#172b43;color:#dce9f8;font-weight:750;cursor:pointer}
  #metaAdsLab button.primary{border:1px solid #d9b875;border-radius:9px;min-height:44px;padding:11px 18px;background:linear-gradient(120deg,#f0dba9,#c39b57);color:#171a22;font-weight:800;cursor:pointer}
  #metaAdsLab .meta-smart-top{margin:8px 0 14px;padding:0 0 12px;border-bottom:1px solid #344b66}#metaAdsLab .meta-smart-input{width:100%;min-height:112px;resize:vertical;border:1px solid #40536d;background:#07111f;color:#eef3f9;border-radius:9px;padding:12px;outline:none;font:inherit;font-size:13px;line-height:1.5;margin:0 0 9px}#metaAdsLab .meta-smart-actions{display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px}#metaAdsLab .meta-smart-interpret{min-height:46px;border:1px solid #d9b875;border-radius:9px;background:linear-gradient(120deg,#f0dba9,#c39b57);color:#171a22;font-weight:800;padding:10px 15px;cursor:pointer}#metaAdsLab .meta-smart-top h3{margin:0 0 9px;color:#f0dba9;font-size:13px;letter-spacing:1.1px}#metaAdsLab .meta-smart-mic{display:flex;align-items:center;justify-content:center;gap:9px;width:100%;min-height:46px;border:1px solid #4b8c79;border-radius:10px;background:linear-gradient(120deg,#153b31,#102638);color:#c9f4df;font-weight:800;cursor:pointer}#metaAdsLab .meta-smart-mic.listening{background:#5b2525;border-color:#e18b82;color:#ffe2df;animation:metaVoicePulse 1.2s infinite}#metaAdsLab .meta-smart-top .meta-status{margin-top:7px;font-size:10px}
  #metaAdsLab .meta-library-label{display:flex;align-items:center;gap:8px;margin:4px 0 12px;color:#8edce7;font-size:10px;letter-spacing:1.5px}
  #metaAdsLab .meta-library-label:before{content:"";width:18px;height:2px;background:#70d9e8}
\n  #metaAdsLab .meta-smart-input{display:block;min-width:0;max-width:100%;font-size:16px;line-height:1.5}#metaAdsLab .meta-smart-actions>*{min-width:0}#metaAdsLab .meta-field,#metaAdsLab .meta-search-row>*{min-width:0}#metaAdsLab .meta-ad>div{min-width:0;overflow-wrap:anywhere}#metaAdsLab a{overflow-wrap:anywhere}\n  @media(max-width:620px){#metaAdsLab{place-items:start center!important;padding:env(safe-area-inset-top) 8px env(safe-area-inset-bottom)!important}#metaAdsLab .meta-window{width:100%;max-width:100%;max-height:calc(100vh - 12px);max-height:calc(100dvh - 12px);padding:13px;border-radius:13px}#metaAdsLab .meta-head{gap:8px}#metaAdsLab h2{font-size:clamp(16px,4.5vw,19px);overflow-wrap:anywhere}#metaAdsLab .meta-search-row{grid-template-columns:minmax(0,1fr);gap:9px;margin:12px 0}#metaAdsLab .meta-field.keyword{grid-column:auto}#metaAdsLab .meta-smart-input{min-height:120px}#metaAdsLab .meta-smart-actions{grid-template-columns:minmax(0,.75fr) minmax(0,1.25fr)}#metaAdsLab .meta-smart-actions button{padding:9px 8px;font-size:12px}#metaAdsLab .meta-search-action{display:grid;grid-template-columns:minmax(0,1fr)}#metaAdsLab .meta-search-action button{width:100%}#metaAdsLab .meta-ad{grid-template-columns:64px minmax(0,1fr);gap:8px;padding:8px}#metaAdsLab .meta-ad img,#metaAdsLab .meta-ad video{width:64px;height:64px}#metaAdsLab .meta-creatives{grid-template-columns:repeat(2,minmax(0,1fr))}}\n  @media(max-width:360px){#metaAdsLab .meta-window{padding:10px}#metaAdsLab .meta-smart-actions{grid-template-columns:1fr 1fr}#metaAdsLab .meta-ad{grid-template-columns:54px minmax(0,1fr)}#metaAdsLab .meta-ad img,#metaAdsLab .meta-ad video{width:54px;height:54px}}\n  @media(max-height:560px) and (orientation:landscape){#metaAdsLab{place-items:start center!important}#metaAdsLab .meta-window{max-height:calc(100dvh - 8px);max-height:calc(100vh - 8px)}}
  #metaAdsLab button:disabled{opacity:.5;cursor:not-allowed}#metaAdsLab .meta-status{font-size:12px;color:#a9e9ef;white-space:pre-wrap;min-height:18px}
  #metaAdsLab .meta-candidate{border:1px solid #354a65;border-radius:12px;padding:13px;margin:12px 0;background:#0b1728}
  #metaAdsLab .meta-ad{display:grid;grid-template-columns:88px minmax(0,1fr);gap:11px;border:1px solid #354a65;border-radius:11px;padding:10px;margin:9px 0;background:#0a1728}
  #metaAdsLab .meta-ad img,#metaAdsLab .meta-ad video{width:88px;height:88px;object-fit:cover;border-radius:7px;background:#101f33}#metaAdsLab .meta-media-empty{display:grid;place-items:center;color:#91a6bd;font-size:9px;text-align:center;border-radius:7px;background:#101f33}
  #metaAdsLab .meta-ad h4{font-size:12px;margin:0 0 5px;color:#f2dfb5}
  #metaAdsLab .meta-ad p{font-size:10px;margin:0 0 6px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere}
  #metaAdsLab .meta-ad a{font-size:10px;color:#8ce0b4;font-weight:700}
  #metaAdsLab .meta-subtitle{font-size:10px;letter-spacing:1.2px;color:#8edce7;margin:16px 0 8px}
  @media(max-width:420px){#metaAdsLab .meta-ad{grid-template-columns:66px minmax(0,1fr)}#metaAdsLab .meta-ad img,#metaAdsLab .meta-ad video{width:66px;height:66px}}
  #metaAdsLab .meta-candidate h3{font-size:15px;margin:0 0 8px;color:#f2dfb5}#metaAdsLab .meta-meta{font-size:11px;color:#aebbd0;line-height:1.65}
  #metaAdsLab .meta-creatives{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px;margin-top:10px}
  #metaAdsLab .meta-creative{border:1px solid #354a65;border-radius:8px;padding:8px;font-size:10px;min-width:0}
  #metaAdsLab .meta-creative a{color:#8ce0b4;font-weight:700}#metaAdsLab .meta-creative img,#metaAdsLab .meta-creative video{width:100%;aspect-ratio:1.3;object-fit:cover;border-radius:5px;margin-bottom:6px}#metaAdsLab .meta-creative .meta-media-empty{display:grid;place-items:center;aspect-ratio:1.3;color:#91a6bd;font-size:10px;background:#101f33;border-radius:5px;margin-bottom:6px}
  #metaAdsLab .meta-warning{font-size:11px;color:#f1d99e;border:1px solid #806a3c;padding:10px;border-radius:9px;background:#302713;margin:10px 0}
  #metaAdsLab .meta-actions{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:14px}
  #metaAdsLab .meta-save-actions{display:flex;gap:7px;flex-wrap:wrap;margin-top:9px}
  #metaAdsLab .meta-save-actions button{border:1px solid #526b88;background:#172b43;color:#dce9f8;border-radius:8px;padding:7px 10px;font-size:10px;font-weight:750;cursor:pointer}
  #metaAdsLab .meta-save-actions button.study{border-color:#b99a60;background:linear-gradient(120deg,#f0dba9,#c39b57);color:#171a22}
  #metaAdsLab .meta-save-actions button:disabled{opacity:.55;cursor:wait}
  @media(max-width:620px){#metaAdsLab .meta-window{padding:13px}#metaAdsLab .meta-search-row{grid-template-columns:1fr}#metaAdsLab .meta-field.keyword,#metaAdsLab .meta-search-action{grid-column:auto}#metaAdsLab .meta-search-action button{width:100%}#metaAdsLab .meta-creatives{grid-template-columns:repeat(2,minmax(0,1fr))}#metaAdsLab h2{font-size:18px}}
  </style>
  <section class="meta-window" role="dialog" aria-modal="true" aria-label="Biblioteca de anúncios Meta Ads">
    <div class="meta-head"><button type="button" class="meta-close" id="metaLabClose">Fechar</button></div>
    

    
    <div class="meta-search-row">
      <div class="meta-field"><label for="metaCountry">LOCALIZAÇÃO</label><select id="metaCountry"><option value="BR" selected>Brasil</option></select></div>
      <div class="meta-field"><label for="metaCategory">CATEGORIA DE PRODUTOS DIGITAIS</label><select id="metaCategory"><option value="">Todos os produtos digitais</option><option value="digital">Produtos digitais</option><option value="health">Saúde e bem-estar</option><option value="fitness">Fitness e emagrecimento</option><option value="beauty">Beleza</option><option value="education">Educação</option><option value="food">Alimentação e receitas</option><option value="business">Negócios e dinheiro</option><option value="other">Outras categorias</option></select></div>
      <div class="meta-field keyword"><label for="metaNiche">PALAVRA-CHAVE OU NICHO (OPCIONAL PARA DESCOBERTA AMPLA)</label><div class="meta-keyword-wrap"><input id="metaNiche" placeholder="Ex.: emagrecimento, confeitaria, receitas (opcional na descoberta ampla)"><button type="button" class="meta-voice" id="metaVoice" aria-label="Falar palavra-chave" title="Falar palavra-chave">🎙</button><div class="meta-voice-status" id="metaVoiceStatus" role="status" aria-live="polite"></div></div></div>
      <div class="meta-field"><label for="metaQuality">QUALIDADE / ATIVIDADE DOS ANÚNCIOS</label><select id="metaQuality"><option value="all">Todos os anúncios ativos</option><option value="7">Ativos há pelo menos 7 dias</option><option value="30">Ativos há pelo menos 30 dias</option></select></div>
      
    </div>
    <section class="meta-smart-top" aria-label="Busca inteligente">
      
      <textarea id="metaSmartPrompt" class="meta-smart-input" rows="4" placeholder="Descreva o que deseja encontrar dentro do nicho informado. Ex.: Encontre infoprodutos digitais entre R$ 9 e R$ 97 no nicho de confeitaria."></textarea>
      <div class="meta-smart-actions"><button type="button" class="meta-smart-mic" id="metaSmartMic" aria-label="Ditado por voz" title="Ditado por voz">🎙 <span>Falar</span></button><button type="button" class="primary" id="metaSearch">⌕ BUSCAR ANÚNCIOS</button></div><div id="metaSmartStatus" class="meta-status meta-sr-only" aria-live="polite"></div>
      
    </section>
    <div id="metaLabStatus" class="meta-status" aria-live="polite"></div>
    <section id="metaSavedSearches" style="display:none;margin:10px 0 14px;border:1px solid #806b45;border-radius:12px;background:linear-gradient(145deg,#122238,#0a1524);overflow:hidden"><button type="button" id="metaSavedSearchToggle" aria-expanded="false" style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:13px;background:transparent;border:0;color:#f0dba9;text-align:left;cursor:pointer"><span><b style="display:block;font-size:11px;letter-spacing:.7px">PESQUISAS ANTERIORES · SALVAS NA CONTA</b><small id="metaSavedSearchCount" style="display:block;margin-top:4px;color:#aebbd0;font-size:10px">Toque para abrir e escolher uma pesquisa</small></span><span id="metaSavedSearchChevron" aria-hidden="true" style="font-size:18px">⌄</span></button><div id="metaSavedSearchList" style="display:none;padding:0 10px 10px;gap:8px"></div></section><div id="metaOfficialCheck" style="margin:8px 0 12px;display:none"><a id="metaOfficialLink" href="https://www.facebook.com/ads/library/" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:7px;padding:10px 12px;border:1px solid #70d9e8;border-radius:9px;color:#9ce8f0;font-size:11px;font-weight:800;text-decoration:none">↗ Conferir esta busca na Biblioteca oficial da Meta</a><div style="margin-top:9px"><button type="button" id="metaClearCollected" class="library" style="border:1px solid rgba(255,145,145,.45);color:#ffb5b5;background:rgba(130,35,35,.12);padding:9px 12px;border-radius:9px;font-size:11px;font-weight:800">Limpar anúncios encontrados</button></div><div style="font-size:10px;color:#aebbd0;margin-top:5px">Abre a Biblioteca oficial com a palavra-chave informada (ou a primeira expressão da pesquisa automática), Brasil e anúncios ativos. A pesquisa ampliada pode consultar outros termos e apresentar resultados diferentes.</div></div>
    <div id="metaResults"></div>
    <div class="meta-actions"><span id="metaSummary" class="meta-status"></span><button type="button" class="primary" id="metaAnalyze" disabled>Enviar resultados para Pesquisa</button></div>
    <div class="meta-warning">A KRYA coleta anúncios pela integração de pesquisa configurada no servidor e usa a Biblioteca oficial da Meta como fonte complementar de conferência. A quantidade de anúncios e o tempo no ar são sinais de atividade, não comprovam vendas ou lucro. Resultados sem evidência suficiente de produto digital são excluídos.</div>
  </section>`;
  document.body.append(overlay);
  const $ = s => overlay.querySelector(s);
  // Vincula a busca imediatamente, antes das rotinas de restauração e voz.
  $("#metaSearch").addEventListener("click", runMetaSearch);
  // O modo catálogo foi retirado da busca principal: toda pesquisa depende do nicho informado.
  const voiceButton = $("#metaVoice");
  const voiceStatus = $("#metaVoiceStatus");
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    voiceButton.disabled = true;
    voiceButton.title = "Reconhecimento de voz indisponível neste navegador";
    voiceStatus.textContent = "Seu navegador não oferece reconhecimento de voz. Digite a palavra-chave.";
  } else {
    let recognition = null;
    let listening = false;
    voiceButton.addEventListener("click", () => {
      if (listening && recognition) { recognition.stop(); return; }
      try {
        recognition = new SpeechRecognition();
        recognition.lang = "pt-BR";
        recognition.continuous = false;
        recognition.interimResults = true;
        let finalTranscript = "";
        recognition.onstart = () => {
          listening = true;
          voiceButton.classList.add("listening");
          voiceButton.textContent = "■";
          voiceButton.setAttribute("aria-label", "Parar gravação");
          voiceStatus.textContent = "Ouvindo... fale a palavra-chave.";
        };
        recognition.onresult = event => {
          let interim = "";
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const phrase = event.results[i][0].transcript;
            if (event.results[i].isFinal) finalTranscript += phrase;
            else interim += phrase;
          }
          const recognized = (finalTranscript || interim).trim();
          if (recognized) {
            $("#metaNiche").value = recognized;
            voiceStatus.textContent = finalTranscript ? "Palavra reconhecida. Confira o texto e toque em Pesquisar anúncios." : "Reconhecendo: " + recognized;
          }
        };
        recognition.onerror = event => {
          voiceStatus.textContent = event.error === "not-allowed" ? "Permita o acesso ao microfone nas configurações do navegador." : event.error === "no-speech" ? "Nenhuma fala detectada. Toque no microfone e tente novamente." : "Não foi possível reconhecer a fala. Você pode digitar a palavra-chave.";
        };
        recognition.onend = () => {
          listening = false;
          voiceButton.classList.remove("listening");
          voiceButton.textContent = "🎙";
          voiceButton.setAttribute("aria-label", "Falar palavra-chave");
          if (!finalTranscript && !$("#metaNiche").value.trim()) voiceStatus.textContent = "Nenhuma palavra-chave foi capturada. Tente novamente ou digite.";
        };
        recognition.start();
      } catch (error) {
        voiceStatus.textContent = "Não foi possível iniciar o microfone. Verifique a permissão do navegador.";
      }
    });
  }
  let resultData = null;
  let catalogMode = false;
  let smartFilters = null;
  let preserveSmartFilters = false;
  let visibleAds = [];
  let visibleOpportunities = [];
  let searchBatch = 0;
let lastSearchFingerprint = "";
  let lowTicketSeed = 0;
  let visibleOpportunityCount = 5;
  let historyCleared = false;
  let activeSearchKey = "";
  function buildSearchKey() {
    const prompt=$("#metaSmartPrompt").value.trim();
    const lowTicket=smartFilters?.lowTicket===true||/low[ -]?ticket|infoprodutos?|produto digital|e[ -]?books?|ebooks?|micro[ -]?saas|aplicativos?|\\bapps?\\b|templates? digitais|planilhas? digitais|apostilas? digitais/i.test(prompt);
    return [$("#metaNiche").value.trim(),prompt,$("#metaCategory").value,$("#metaCountry").value||"BR",$("#metaQuality").value||"0",lowTicket?"low-ticket":"general"].join("|").toLowerCase().slice(0,700)||"pesquisa-geral";
  }
  function compactSearchState() {
    if (!resultData || typeof resultData !== "object") return null;
    const data = { ...resultData };
    // Mantém o histórico leve o bastante para persistência confiável no PostgREST.
    data.ads_preview = (Array.isArray(resultData.ads_preview) ? resultData.ads_preview : []).slice(0,40);
    data.opportunities = (Array.isArray(resultData.opportunities) ? resultData.opportunities : []).slice(0,20).map(o=>({...o,creatives:(Array.isArray(o.creatives)?o.creatives:[]).slice(0,3)}));
    data.searches = (Array.isArray(resultData.searches) ? resultData.searches : []).slice(0,80);
    return {
      niche: $("#metaNiche").value.trim(), smartPrompt: $("#metaSmartPrompt").value.trim(),
      category: $("#metaCategory").value, country: $("#metaCountry").value, quality: $("#metaQuality").value,
      smartFilters, resultData: data, searchBatch, lowTicketSeed, catalogMode,
      visibleOpportunityCount, stateVersion: 3, savedAt: new Date().toISOString()
    };
  }
  async function persistSearchToAccount() {
    if (historyCleared || !resultData) return;
    try {
      const sb=client();
      const {data:auth}=await sb.auth.getSession();
      if(!auth?.session?.user) return;
      const state=compactSearchState();
      if(!state) return;
      const row={
        owner_id:auth.session.user.id,
        search_key:activeSearchKey||buildSearchKey(),
        query_text:($("#metaNiche").value.trim()||$("#metaSmartPrompt").value.trim()||"Pesquisa sem palavra-chave").slice(0,700),
        search_state:state,
        updated_at:new Date().toISOString()
      };
      const {error}=await sb.from("meta_discovery_sessions").upsert(row,{onConflict:"owner_id,search_key"});
      if(error) throw error;
      await loadSavedSearches(false);
    } catch(error) {
      console.warn("Falha ao salvar pesquisa na conta KRYA:",error);
      $("#metaLabStatus").textContent += " Atenção: não foi possível sincronizar esta pesquisa com a conta: "+(error.message||"erro de armazenamento")+".";
    }
  }
  async function loadSavedSearches(restoreLatest=true) {
    const panel=$("#metaSavedSearches"),list=$("#metaSavedSearchList");
    if(!panel||!list)return;
    try{
      const sb=client(),{data:auth}=await sb.auth.getSession();
      if(!auth?.session?.user)return;
      const {data,error}=await sb.from("meta_discovery_sessions")
        .select("id,search_key,query_text,search_state,created_at,updated_at")
        .order("updated_at",{ascending:false}).limit(15);
      if(error)throw error;
      const rows=data||[];
      panel.style.display="block";
      const toggle=$("#metaSavedSearchToggle"),countLabel=$("#metaSavedSearchCount"),chevron=$("#metaSavedSearchChevron");
      if(toggle&&!toggle.dataset.bound){toggle.dataset.bound="1";toggle.addEventListener("click",()=>{const opening=list.style.display==="none";list.style.display=opening?"grid":"none";toggle.setAttribute("aria-expanded",String(opening));if(chevron)chevron.textContent=opening?"⌃":"⌄";});}
      if(countLabel)countLabel.textContent=rows.length?rows.length+" pesquisa(s) disponível(is) · mais recentes primeiro":"Nenhuma pesquisa salva nesta conta";
      if(!rows.length){list.style.display="none";list.innerHTML='<div style="font-size:11px;color:#aebbd0;padding:5px 2px">Nenhuma pesquisa salva ainda. As próximas pesquisas serão guardadas automaticamente na sua conta.</div>';return;}
      list.innerHTML=rows.map((row,index)=>{
        const date=new Date(row.updated_at||row.created_at).toLocaleString("pt-BR",{dateStyle:"short",timeStyle:"short"});
        const state=row.search_state||{},data=state.resultData||{};
        const count=Number(data.opportunities?.length||data.ads_preview?.length||0);
        const niche=state.niche||row.query_text||"Pesquisa sem título";
        const prompt=state.smartPrompt||"",category=state.category||"Todos os produtos digitais";
        return '<article style="display:flex;flex-direction:column;align-items:stretch;gap:8px;padding:11px;border:1px solid #344b67;border-radius:9px;background:#101f32;color:#e7edf6"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><b style="font-size:12px;color:#f0dba9;overflow-wrap:anywhere">'+(index+1)+'. '+escapeHtml(niche)+'</b><small style="color:#9eb1c8;white-space:nowrap">'+escapeHtml(date)+'</small></div>'+(prompt?'<span style="font-size:10px;color:#c2ccda;line-height:1.4">'+escapeHtml(prompt.slice(0,150))+(prompt.length>150?"…":"")+'</span>':'')+'<span style="font-size:10px;color:#9eb1c8">'+escapeHtml(category)+' · '+count+' resultado(s)</span><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" data-restore-meta-search="'+escapeHtml(row.id)+'" style="flex:1;min-height:36px;border:1px solid #527c70;border-radius:7px;background:#123528;color:#9ce8b4;font-size:10px;font-weight:800;cursor:pointer">Restaurar pesquisa ↗</button><button type="button" data-delete-meta-search="'+escapeHtml(row.id)+'" style="min-height:36px;padding:0 12px;border:1px solid #8d4c4c;border-radius:7px;background:#351b24;color:#ffb5b5;font-size:10px;font-weight:800;cursor:pointer">Excluir</button></div></article>';
      }).join("");
    }catch(error){
      console.warn("Não foi possível carregar pesquisas salvas:",error);
      panel.style.display="block";
      list.innerHTML='<div style="font-size:11px;color:#ffb5b5;padding:5px 2px">Falha ao sincronizar o histórico: '+escapeHtml(error.message||"erro de conexão")+'. Os resultados locais continuam preservados.</div>';
    }
  }
  function restoreSavedSearch(row){
    const saved=row?.search_state;
    if(!saved)return;
    activeSearchKey=row.search_key||"";
    $("#metaNiche").value=saved.niche||row.query_text||"";
    $("#metaSmartPrompt").value=saved.smartPrompt||"";
    $("#metaCategory").value=saved.category||"";
    $("#metaCountry").value=saved.country||"BR";
    $("#metaQuality").value=saved.quality||"all";
    smartFilters=saved.smartFilters&&typeof saved.smartFilters==="object"?saved.smartFilters:null;
    resultData=saved.resultData&&typeof saved.resultData==="object"?saved.resultData:null;
    searchBatch=Math.max(0,Number(saved.searchBatch)||0);
    lowTicketSeed=Number(saved.lowTicketSeed)||0;
    catalogMode=saved.catalogMode===true||saved.resultData?.catalog_mode===true;
    visibleOpportunityCount=Math.max(5,Number(saved.visibleOpportunityCount)||5);
    if(resultData){
      const term=$("#metaNiche").value.trim(),u=new URL(META_LIBRARY_URL);
      u.searchParams.set("active_status","active");u.searchParams.set("ad_type","ALL");
      u.searchParams.set("country",$("#metaCountry").value||"BR");u.searchParams.set("media_type","all");
      if(term){u.searchParams.set("q",term);u.searchParams.set("search_type","keyword_unordered");}
      $("#metaOfficialLink").href=u.toString();$("#metaOfficialCheck").style.display="block";
      render(resultData,visibleOpportunityCount);
      $("#metaLabStatus").textContent="Pesquisa restaurada da sua conta KRYA. Os resultados permanecem salvos mesmo em outro dispositivo.";
      saveLabState();
    }
  }
  const saveLabState = () => {
    if (historyCleared) { localStorage.removeItem(META_STATE_KEY); return; }
    try {
      localStorage.setItem(META_STATE_KEY, JSON.stringify({
        niche: $("#metaNiche").value,
        smartPrompt: $("#metaSmartPrompt").value,
        category: $("#metaCategory").value,
        country: $("#metaCountry").value,
        quality: $("#metaQuality").value,
        smartFilters: smartFilters && typeof smartFilters === "object" ? smartFilters : null,
        resultData: resultData && typeof resultData === "object" ? resultData : null,
        searchBatch, lowTicketSeed, catalogMode,
        visibleOpportunityCount, stateVersion: 3, savedAt: new Date().toISOString()
      }));
    } catch (e) { console.warn("Não foi possível preservar a pesquisa Meta Ads.", e); }
  };
  // Preserva filtros, texto digitado e resultados mesmo ao fechar o painel ou trocar de seção.
  ["input", "change"].forEach(eventName => overlay.addEventListener(eventName, event => {
    if (event.target.matches("#metaNiche,#metaSmartPrompt,#metaCategory,#metaCountry,#metaQuality")) saveLabState();
  }));
  // Persiste também em mudanças de visibilidade e antes de sair/recarregar.
  window.addEventListener("pagehide", saveLabState);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") saveLabState();
  });
  try {
    const saved = JSON.parse(localStorage.getItem(META_STATE_KEY) || "null");
    if (saved) {
      $("#metaNiche").value = saved.niche || "";
      $("#metaSmartPrompt").value = saved.smartPrompt || saved.searchPrompt || "";
      $("#metaCategory").value = saved.category || "";
      $("#metaCountry").value = saved.country || "BR";
      $("#metaQuality").value = saved.quality || "all";
      // Restaura a resposta completa da última pesquisa. Antes, o código
      // carregava os filtros, mas zerava resultData, fazendo os anúncios sumirem ao recarregar.
      resultData = saved.resultData && typeof saved.resultData === "object" ? saved.resultData : null;
      activeSearchKey = buildSearchKey();
      smartFilters = saved.smartFilters && typeof saved.smartFilters === "object" ? saved.smartFilters : null;
      searchBatch = Math.max(0, Number(saved.searchBatch) || 0);
      lowTicketSeed = Number(saved.lowTicketSeed) || 0;
      catalogMode = saved.catalogMode === true || saved.resultData?.catalog_mode === true;
      visibleOpportunityCount = Math.max(5, Number(saved.visibleOpportunityCount) || 5);
      if (resultData) {
        const term = $("#metaNiche").value.trim();
        const u = new URL(META_LIBRARY_URL);
        u.searchParams.set("active_status","active"); u.searchParams.set("ad_type","ALL");
        u.searchParams.set("country", $("#metaCountry").value || "BR"); u.searchParams.set("media_type","all");
        if (term) { u.searchParams.set("q",term); u.searchParams.set("search_type","keyword_unordered"); }
        $("#metaOfficialLink").href = u.toString();
        $("#metaOfficialCheck").style.display = "block";
        render(resultData, visibleOpportunityCount);
        $("#metaLabStatus").textContent = "Pesquisa restaurada integralmente. Anúncios, oportunidades, filtros e progresso dos lotes continuam guardados neste dispositivo.";
        saveLabState();
      } else if (saved.niche || saved.smartPrompt) {
        $("#metaLabStatus").textContent = "Sua pesquisa anterior foi preservada. Toque em Buscar anúncios para continuar.";
      }
    }
  } catch (e) { console.warn("Não foi possível restaurar a pesquisa Meta Ads.", e); }
  loadSavedSearches(false);
  const clearHistoryButton = $("#metaClearHistory");
  if (clearHistoryButton) clearHistoryButton.onclick = async () => {
    if (!confirm("Limpar os resultados e o histórico de descoberta desta conta? Os filtros preenchidos serão mantidos.")) return;
    try {
      const sb = client(), { data: sessionData } = await sb.auth.getSession();
      if (!sessionData?.session) throw new Error("Entre novamente no KRYA para limpar o histórico.");
      const { data, error } = await sb.functions.invoke("krya-meta-discover", {
        body: { clear_discovery_history: true },
        headers: { Authorization: "Bearer " + sessionData.session.access_token }
      });
      if (error || data?.error) throw new Error(data?.error || error.message);
      localStorage.removeItem(META_STATE_KEY);
      historyCleared = true; resultData = null; searchBatch = 0; visibleOpportunityCount = 5;
      $("#metaResults").innerHTML = ""; $("#metaSummary").textContent = "";
      $("#metaAnalyze").disabled = true; $("#metaOfficialCheck").style.display = "none";
      $("#metaLabStatus").textContent = "Histórico de descoberta limpo no dispositivo e na conta. Faça uma nova pesquisa.";
    } catch (error) {
      $("#metaLabStatus").textContent = "Não foi possível limpar o histórico: " + error.message;
    }
  };
  $("#metaLabClose").onclick = () => { saveLabState(); overlay.remove(); };
  overlay.addEventListener("click", e => { if (e.target === overlay) { saveLabState(); overlay.remove(); } });
  const smartMic = $("#metaSmartMic");
  const smartStatus = $("#metaSmartStatus");
  const SmartSpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SmartSpeechRecognition) {
    smartMic.disabled = true;
    smartMic.textContent = "Microfone indisponível neste navegador";
    smartStatus.textContent = "Você pode continuar usando a pesquisa ampliada digitando normalmente.";
  } else {
    let smartRecognition = null;
    let smartListening = false;
    smartMic.addEventListener("click", () => {
      if (smartListening && smartRecognition) { smartRecognition.stop(); return; }
      try {
        smartRecognition = new SmartSpeechRecognition();
        smartRecognition.lang = "pt-BR";
        smartRecognition.continuous = false;
        smartRecognition.interimResults = true;
        let spoken = "";
        smartRecognition.onstart = () => {
          smartListening = true;
          smartMic.classList.add("listening");
          smartMic.innerHTML = "■ <span>Ouvindo... toque para parar</span>";
          smartStatus.textContent = "Diga o nicho, formato digital e limite de preço que deseja pesquisar.";
        };
        smartRecognition.onresult = event => {
          let interim = "";
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const phrase = event.results[i][0].transcript;
            if (event.results[i].isFinal) spoken += phrase;
            else interim += phrase;
          }
          const phrase = (spoken || interim).trim();
          if (phrase) smartStatus.textContent = "Entendi: " + phrase;
        };
        smartRecognition.onerror = event => {
          smartStatus.textContent = event.error === "not-allowed"
            ? "Permita o acesso ao microfone nas configurações do navegador."
            : event.error === "no-speech" ? "Não detectei fala. Toque no microfone e tente novamente."
            : "Não foi possível reconhecer a fala. Use a pesquisa digitada abaixo.";
        };
        smartRecognition.onend = () => {
          smartListening = false;
          smartMic.classList.remove("listening");
          smartMic.innerHTML = "🎙 <span>Falar</span>";
          if (spoken.trim()) {
            const promptField = $("#metaSmartPrompt");
            promptField.value = (promptField.value.trim() ? promptField.value.trim() + " " : "") + spoken.trim();
            promptField.focus();
            smartStatus.textContent = "Texto transcrito. Revise ou complemente seu pedido e toque em BUSCAR ANÚNCIOS.";
          } else if (!smartStatus.textContent.startsWith("Permita") && !smartStatus.textContent.startsWith("Não foi possível")) {
            smartStatus.textContent = "Nenhum comando foi capturado. Tente novamente.";
          }
        };
        smartRecognition.start();
      } catch (error) {
        smartStatus.textContent = "Não foi possível iniciar o microfone. Verifique a permissão do navegador.";
      }
    });
  }
  function interpretSmartPrompt() {
    const prompt = $("#metaSmartPrompt").value.trim() || $("#metaNiche").value.trim();
    if (!prompt) { $("#metaSmartStatus").textContent = "Descreva o nicho ou produto digital que deseja pesquisar."; return; }
    const normalized = prompt.toLowerCase();
    const pricePatterns = [
      /(?:até|ate|máximo|maximo|no máximo|valor máximo|preço máximo|por no máximo)\s*(?:de\s*)?r?\$?\s*(\d{1,5})(?:[,.](\d{1,2}))?/i,
      /r\$\s*(\d{1,5})(?:[,.](\d{1,2}))?\s*(?:reais)?\s*(?:no máximo|no maximo|ou menos|até|ate)/i,
      /\b(\d{1,3}(?:[,.]\d{1,2})?)\s*reais?\b/i
    ];
    const money = value => Number(String(value).replace(/\./g, "").replace(",", "."));
    const rangeMatch = normalized.match(/r\$?\s*(\d{1,5}(?:[,.]\d{1,2})?)\s*(?:a|até|ate|e|-)\s*r?\$?\s*(\d{1,5}(?:[,.]\d{1,2})?)/i);
    const priceMatch = pricePatterns.map(pattern => normalized.match(pattern)).find(Boolean);
    const parsedMinPrice = rangeMatch ? money(rangeMatch[1]) : null;
    const parsedMaxPrice = rangeMatch ? money(rangeMatch[2]) : (priceMatch ? money(priceMatch[1] + (priceMatch[2] ? "," + priceMatch[2] : "")) : null);
    // Pedidos por ofertas comerciais reais para modelagem acionam o padrão rigoroso de Low Ticket.
    const lowTicket = /\blow[\s-]*(?:ticket|tckt|tiket|tictet)\b|\blowtckt\b|\bticket[\s-]*baixo\b|\bbaixo[\s-]*ticket\b/i.test(normalized)
      || /ofertas?\s+comerciais?\s+reais?|produtos?\s+comerciais?\s+para\s+modelar|\bmodelagem\b|\bmodelar\b/i.test(normalized)
      || (parsedMaxPrice !== null && parsedMaxPrice <= 97);
    const formats = [
      [/\bcursos?\b|\btreinamentos?\b|\baulas? online\b/, "curso online"],
      [/\bpdfs?\b|\bapostilas?\b|\bguias? digitais?\b/, "PDF"],
      [/\be-?books?\b/, "e-book"],
      [/\bplanners?\b/, "planner digital"],
      [/\btemplates?\b|\bmodelos? prontos?\b/, "templates"],
      [/\bbibliotecas? de? prompts?\b|\bprompts? (?:de? )?ia\b|\bcoleção de prompts?\b/, "biblioteca de prompts"],
      [/\bpacotes? de? ferramentas?\b|\bkits? de? ferramentas?\b|\bferramentas? de? ia\b/, "pacote de ferramentas"],
      [/\baplicativos?\b|\bapps?\b/, "aplicativos"],
      [/\bsoftwares?\b|\bsistemas?\b/, "softwares"],
      [/\bplanilhas?\b|\bspreadsheets?\b/, "planilhas"],
      [/\bmicrosites?\b|\bmicro sites?\b/, "microsites"],
      [/\bferramentas? digitais?\b/, "ferramentas digitais"],
      [/\bkits? digitais?\b|\bkits? premium\b/, "kits digitais"],
      [/\bcomunidades?\b|\bmembros?\b|\bassinaturas?\b/, "comunidades"]
    ];
    const detectedFormats = formats.filter(([pattern]) => pattern.test(normalized)).map(([,label]) => label);
    const selectedFormats = lowTicket ? [] : detectedFormats;
    const explicitDigital = /\b(produtos? digitais?|infoprodutos?|produto digital)\b/i.test(normalized);
    // Low Ticket usa sempre a faixa padrão R$ 9–97 quando o pedido não informa outra faixa.
    // A classificação digital é obrigatória: produto físico nunca entra nesta busca.
    const minPrice = parsedMinPrice !== null ? parsedMinPrice : (lowTicket ? 9 : null);
    const maxPrice = parsedMaxPrice !== null ? parsedMaxPrice : (lowTicket ? 97 : null);
    smartFilters = { minPrice, maxPrice, formats: selectedFormats, lowTicket, requireDigital: true };
    // Low ticket é um critério de preço, não uma palavra-chave para a busca.
    // Variações comuns de digitação/ditado também são reconhecidas como intenção.
    const intentOnly = /\b(low[\s-]*(?:ticket|tckt|tiket|tictet)|ticket[\s-]*baixo|baixo[\s-]*ticket)\b/ig;
    let cleaned = prompt
      .replace(/(?:até|ate|máximo|maximo|no máximo|no maximo|valor máximo|valor maximo|preço máximo|preco maximo|por no máximo)\s*(?:de\s*)?r?\$?\s*\d{1,5}(?:[,.]\d{1,2})?\s*(?:reais)?/ig, " ")
      .replace(/r\$\s*\d{1,5}(?:[,.]\d{1,2})?\s*(?:reais)?\s*(?:no máximo|no maximo|ou menos|até|ate)/ig, " ")
      .replace(/r\$\s*\d{1,5}(?:[,.]\d{1,2})?/ig, " ")
      .replace(/\b\d{1,3}(?:[,.]\d{1,2})?\s*reais?\b/ig, " ")
      .replace(/\b(?:entre|de)\s*r?\$?\s*\d{1,5}(?:[,.]\d{1,2})?\s*(?:a|até|ate|e|-)\s*r?\$?\s*\d{1,5}(?:[,.]\d{1,2})?/ig, " ")
      .replace(/r\$?\s*\d{1,5}(?:[,.]\d{1,2})?\s*(?:a|até|ate|e|-)\s*r?\$?\s*\d{1,5}(?:[,.]\d{1,2})?/ig, " ")
      .replace(intentOnly, " ")
      .replace(/\b(produtos? digitais?|infoprodutos?|comerciais?|reais?|variadas?|variados?|interessantes?|modelagem|modelar|simplesmente|encher|tela|simples|apenas|somente|nao|não)\b/ig, " ")
      .replace(/\b(busca|buscar|busque|procure|procurar|pesquise|pesquisar|encontre|encontrar|quero|mostre|mostrar|pesquisa|para mim|pra mim|anúncios?|anuncios?|ativos?|no brasil|brasil|ofertas?|promoções?|promocoes?|produtos?)\b/ig, " ")
      .replace(/\s+/g, " ").replace(/^[,.;:\s]+|[,.;:\s]+$/g, "").trim();
    // Instruções genéricas de descoberta não podem virar um nicho literal como "e-books".
    if (lowTicket && /ofertas?\s+comerciais?\s+reais?|modelagem|modelar/i.test(normalized)
      && !/\b(planilhas?|receitas|confeitaria|emagrecimento|emagrecer|financas|financeiras?|croche|artesanato|ingles|concursos?|nutricao|fitness|beleza|marketing|vendas|autonomos?)\b/i.test(normalized)) cleaned = "";
    // Se restarem apenas critérios (ex.: "lowtckt até R$ 57"), deixa o nicho vazio.
    // O backend então executa o modo amplo com termos de produtos digitais.
    $("#metaNiche").value = cleaned;
    if (lowTicket) $("#metaCategory").value = ""; else if (explicitDigital || selectedFormats.length) $("#metaCategory").value = "digital";
    const interpretedSubject = cleaned || (lowTicket ? "descoberta de ofertas low ticket em vários nichos" : explicitDigital ? "modo amplo: produtos digitais" : "modo amplo: descoberta de produtos");
    $("#metaSmartStatus").textContent = "Busca interpretada: " + interpretedSubject + (lowTicket ? " · descoberta ampla de ofertas low ticket, sem excluir anúncios por preço não informado" : "") + (!lowTicket && maxPrice !== null ? " · teto solicitado: R$ " + maxPrice.toFixed(2).replace(".", ",") : "") + ". " + (cleaned ? "O nicho informado será pesquisado sem substituição." : "A busca será aberta na Biblioteca oficial da Meta com o texto informado.") + " Os filtros manuais continuam editáveis.";
    preserveSmartFilters = true;
    $("#metaSmartStatus").textContent += " A coleta será executada no servidor pela KRYA via AdLib, com expansão de consultas por IA quando configurada. O link da Biblioteca Meta fica disponível apenas para conferência manual; abrir esse link não conta como pesquisa concluída.";
  }
  function mergeDiscoveryBatches(previous, next) {
    if (!previous) return { ...next };
    const normalize = value => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
    const productKey = item => {
      let landing = String(item?.landing_url || "").trim();
      try {
        const url = new URL(landing);
        landing = (url.hostname + url.pathname).toLowerCase().replace(/^www\./, "").replace(/\/$/, "");
      } catch { landing = normalize(landing); }
      const title = normalize(item?.title || item?.headline || item?.product_name || "");
      const advertiser = normalize(item?.advertiser_id || item?.advertiser);
      // A mesma empresa pode anunciar vários produtos pela mesma página/caminho.
      // O título comercial entra na identidade para impedir que ofertas diferentes virem uma só.
      return [advertiser, landing, title].filter(Boolean).join("|") || title || landing;
    };
    const ads = new Map();
    [...(previous.ads_preview || []), ...(next.ads_preview || [])].forEach(item => {
      const key = String(item?.id || [item?.advertiser,item?.headline,item?.url].map(normalize).join("|"));
      if (key && !ads.has(key)) ads.set(key, item);
    });
    const groups = new Map();
    [...(previous.opportunities || []), ...(next.opportunities || [])].forEach(item => {
      const key = productKey(item);
      if (!key) return;
      if (!groups.has(key)) { groups.set(key, { ...item, creatives: [...(item.creatives || [])] }); return; }
      const current = groups.get(key);
      const creativeMap = new Map();
      [...(current.creatives || []), ...(item.creatives || [])].forEach(creative => {
        const creativeKey = String(creative?.id || creative?.url || [creative?.headline,creative?.text].map(normalize).join("|"));
        if (creativeKey && !creativeMap.has(creativeKey)) creativeMap.set(creativeKey, creative);
      });
      current.creatives = [...creativeMap.values()].slice(0,5);
      current.active_ads_count = Math.max(Number(current.active_ads_count || 0), Number(item.active_ads_count || 0));
      current.distinct_creatives_count = Math.max(Number(current.distinct_creatives_count || 0), Number(item.distinct_creatives_count || 0));
      current.max_days_running = Math.max(Number(current.max_days_running || 0), Number(item.max_days_running || 0)) || null;
      current.max_variant_count = Math.max(Number(current.max_variant_count || 0), Number(item.max_variant_count || 0)) || null;
      current.low_ticket_status = current.low_ticket_status === "confirmed" || item.low_ticket_status === "confirmed" ? "confirmed" : current.low_ticket_status || item.low_ticket_status;
      if (current.detected_price == null && item.detected_price != null) current.detected_price = item.detected_price;
      current.offer_text = [current.offer_text,item.offer_text].filter(Boolean).join(" · ").slice(0,12000);
      current.signals = [...new Set([...(current.signals || []), ...(item.signals || [])])];
      if (!current.first_shown || (item.first_shown && item.first_shown < current.first_shown)) current.first_shown = item.first_shown;
      if (!current.last_shown || (item.last_shown && item.last_shown > current.last_shown)) current.last_shown = item.last_shown;
    });
    const uniqueSearches = [...(previous.searches || []), ...(next.searches || [])];
    const seenSearches = new Set();
    const searches = uniqueSearches.filter(item => {
      const key = normalize(item?.term) + "|" + String(item?.page || 1);
      if (seenSearches.has(key)) return false;
      seenSearches.add(key); return true;
    });
    return {
      ...previous, ...next,
      discovery_plan: previous.discovery_plan || next.discovery_plan || [],
      ads_preview: [...ads.values()],
      opportunities: [...groups.values()],
      searches,
      searched_terms: [...new Set([...(previous.searched_terms || []), ...(next.searched_terms || [])])],
      collected_ids: [...new Set([...(previous.collected_ids || []), ...(next.collected_ids || [])])],
      eligible_ids: [...new Set([...(previous.eligible_ids || []), ...(next.eligible_ids || [])])],
      total_ads_collected: new Set([...(previous.collected_ids || []), ...(next.collected_ids || [])]).size,
      total_source_ads_collected: new Set([...(previous.collected_ids || []), ...(next.collected_ids || [])]).size,
      total_niche_matched: Number(previous.total_niche_matched || 0) + Number(next.total_niche_matched || 0),
      previously_seen_products: Number(previous.previously_seen_products || 0) + Number(next.previously_seen_products || 0),
      low_ticket_qualified_count: [...groups.values()].filter(item => item.low_ticket_status === "confirmed").length,
      low_ticket_candidate_count: [...groups.values()].filter(item => item.low_ticket_status === "price_unconfirmed").length,
      eligible_opportunities: groups.size,
      batch: next.batch
    };
  }

  async function runMetaSearch() {
    const typedKeyword = $("#metaNiche").value.trim();
    const typedPrompt = $("#metaSmartPrompt").value.trim();
    const category = $("#metaCategory").value;
    if (!typedKeyword && !typedPrompt && !category) {
      $("#metaSmartStatus").textContent = "Informe uma palavra-chave, categoria ou descreva o produto digital que deseja pesquisar.";
      $("#metaLabStatus").textContent = "Pesquisa não iniciada: informe o que deseja encontrar.";
      return;
    }

    const lowTicket = smartFilters?.lowTicket === true || /low[ -]?ticket|infoprodutos?|produto digital|e[ -]?books?|ebooks?|micro[ -]?saas|aplicativos?|\bapps?\b|templates? digitais|planilhas? digitais|apostilas? digitais/i.test(typedPrompt);
    const nicheMatch = typedPrompt.match(/(?:nicho|tema|segmento)(?:\s+de)?\s+([^,.!?;]+)/i);
    const niche = (typedKeyword || (nicheMatch ? nicheMatch[1].trim() : (lowTicket ? "" : typedPrompt))).slice(0, 200);
    const searchFingerprint = [typedKeyword, typedPrompt, category, $("#metaCountry").value || "BR", $("#metaQuality").value || "0", lowTicket ? "low-ticket" : "general"].join("|").toLowerCase();
    if (lastSearchFingerprint !== searchFingerprint) {
      activeSearchKey = searchFingerprint;
      lastSearchFingerprint = searchFingerprint;
      searchBatch = 0;
      resultData = null;
      visibleAds = [];
      visibleOpportunities = [];
    }
    let batch = Math.max(0, Number(searchBatch) || 0);
    const sb = client();
    const { data: sessionData } = await sb.auth.getSession();
    if (!sessionData?.session) {
      $("#metaLabStatus").textContent = "Entre na sua conta KRYA para executar a pesquisa inteligente.";
      $("#metaSummary").textContent = "Pesquisa não iniciada: sessão não autenticada.";
      return;
    }

    const button = $("#metaSearch");
    const previousLabel = button?.textContent || "⌕ BUSCAR ANÚNCIOS";
    if (button) { button.disabled = true; button.textContent = "PESQUISANDO..."; }
    $("#metaLabStatus").textContent = "A KRYA está pesquisando produtos digitais em lotes sequenciais para alcançar até 30 oportunidades únicas.";
    $("#metaSummary").textContent = "Coleta e análise em andamento.";
    $("#metaResults").innerHTML = '<div class="meta-warning">Pesquisa inteligente em execução. A KRYA continuará consultando novos lotes, agrupando produtos repetidos e mantendo somente oportunidades digitais válidas.</div>';
    $("#metaAnalyze").disabled = true;

    try {
      let aggregate = resultData || null;
      let discoveryPlan = Array.isArray(resultData?.discovery_plan) ? resultData.discovery_plan : null;
      let completedBatches = 0;
      let interrupted = false;
      const autoExpand = lowTicket;
      while (true) {
        const body = {
          niche,
          category: category || (lowTicket ? "digital" : ""),
          country: $("#metaCountry").value || "BR",
          quality_days: Number($("#metaQuality").value) || 0,
          batch,
          discovery_seed: Math.max(0, Number(lowTicketSeed) || 0),
          low_ticket_discovery: lowTicket,
          search_intent: lowTicket ? "" : typedPrompt,
          require_digital: true
        };
        if (discoveryPlan?.length) body.discovery_plan = discoveryPlan;
        $("#metaLabStatus").textContent = "Pesquisando lote " + (batch + 1) + (discoveryPlan?.length ? " de " + Math.ceil(discoveryPlan.length / 2) : "") + " · " + (aggregate?.opportunities?.length || 0) + "/30 oportunidades únicas encontradas.";
        const { data, error } = await sb.functions.invoke("krya-meta-discover", {
          body,
          headers: { Authorization: "Bearer " + sessionData.session.access_token }
        });
        if (error || data?.error || data?.ok === false) {
          const message = data?.error || error?.message || "A pesquisa não foi concluída.";
          if (aggregate) {
            interrupted = true;
            $("#metaLabStatus").textContent = "Pesquisa parcial: interrompida no lote " + (batch + 1) + ". Resultados preservados: " + (aggregate.opportunities || []).length + " oportunidades. Você pode retomar o lote.";
            break;
          }
          throw new Error(message);
        }
        if (!discoveryPlan?.length && Array.isArray(data.discovery_plan)) discoveryPlan = data.discovery_plan;
        aggregate = mergeDiscoveryBatches(aggregate, data);
        resultData = aggregate;
        searchBatch = batch;
        completedBatches++;
        render(aggregate, Math.max(visibleOpportunityCount, 30));
        saveLabState();
        // Salva cada lote assim que chega, inclusive quando o provedor limita ou interrompe a próxima consulta.
        await persistSearchToAccount();
        if (data.rate_limited) {
          $("#metaLabStatus").textContent = "Pesquisa pausada pelo limite da AdLib. Resultados parciais preservados. Aguarde " + Number(data.retry_after_seconds || 60) + " segundos e toque em Retomar lote.";
          break;
        }
        const officialUrl = new URL(META_LIBRARY_URL);
        officialUrl.searchParams.set("active_status", "active");
        officialUrl.searchParams.set("ad_type", "ALL");
        officialUrl.searchParams.set("country", body.country);
        officialUrl.searchParams.set("media_type", "all");
        if (niche) {
          officialUrl.searchParams.set("q", niche);
          officialUrl.searchParams.set("search_type", "keyword_unordered");
        }
        $("#metaOfficialLink").href = officialUrl.toString();
        $("#metaOfficialCheck").style.display = "block";
        saveLabState();
        await persistSearchToAccount();

        const found = (aggregate.opportunities || []).length;
        const totalBatches = discoveryPlan?.length ? Math.ceil(discoveryPlan.length / 2) : batch + 1;
        if (!autoExpand || found >= 30 || batch + 1 >= totalBatches || completedBatches >= 24) break;
        batch++;
      }

      const found = aggregate?.opportunities?.length || 0;
      if (aggregate?.rate_limited) {
        $("#metaSmartStatus").textContent = "Pesquisa parcial pausada pelo limite do provedor. Os resultados estão preservados; retome após o intervalo indicado.";
        $("#metaLabStatus").textContent = "Pesquisa parcial · limite temporário do provedor · " + found + " oportunidades preservadas.";
      } else if (interrupted) {
        $("#metaSmartStatus").textContent = "Pesquisa parcial. A fonte interrompeu a consulta; os resultados encontrados foram preservados para retomada.";
      } else if (autoExpand) {
        $("#metaSmartStatus").textContent = found >= 30
          ? "Meta atingida: 30 ou mais produtos digitais únicos encontrados. Cada oportunidade mantém seus anúncios e links de conferência."
          : "Plano de descoberta concluído. Foram encontradas " + found + " oportunidades digitais únicas válidas. A KRYA não completou a lista com anúncios repetidos ou produtos sem evidência digital.";
        $("#metaLabStatus").textContent = "Pesquisa concluída em " + completedBatches + " lote(s): " + found + "/30 oportunidades únicas. " + (discoveryPlan?.length ? "Plano de " + discoveryPlan.length + " consultas percorrido até o limite necessário." : "");
      } else {
        $("#metaSmartStatus").textContent = "Pesquisa concluída pela KRYA. Use os links da Biblioteca apenas para conferir os anúncios e suas páginas de destino.";
      }
      saveLabState();
      await persistSearchToAccount();
    } catch (error) {
      if (!resultData) {
        visibleAds = [];
        visibleOpportunities = [];
        $("#metaResults").innerHTML = '<p class="meta-warning">' + escapeHtml(error?.message || "Falha inesperada na pesquisa.") + '</p>';
        $("#metaSummary").textContent = "A pesquisa não foi concluída.";
        $("#metaLabStatus").textContent = "Erro na pesquisa inteligente: " + (error?.message || "falha inesperada");
        $("#metaAnalyze").disabled = true;
      } else {
        $("#metaLabStatus").textContent = "Falha durante a expansão automática. Os resultados parciais foram preservados: " + (resultData.opportunities || []).length + " oportunidades.";
      }
    } finally {
      if (button) { button.disabled = false; button.textContent = previousLabel; }
    }
  }
  function adUniqueKey(ad) {
    const normalize = value => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
    const advertiser = normalize(ad.advertiser || ad.advertiser_name);
    const headline = normalize(ad.headline || ad.title);
    const body = normalize(ad.text || ad.offer_text || ad.description);
    const destination = normalize(ad.landing_url || ad.domain);
    const creative = [advertiser, headline, body, destination].filter(Boolean).join("|");
    return creative.length > advertiser.length + 4 ? creative : String(ad.id || ad.url || "");
  }
  function uniqueAds(items) {
    const normalize = value => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
    const accepted = [];
    for (const ad of (Array.isArray(items) ? items : [])) {
      const advertiser = normalize(ad.advertiser || ad.advertiser_name);
      const headline = normalize(ad.headline || ad.title);
      const body = normalize(ad.text || ad.offer_text || ad.description);
      const tokens = new Set(body.split(" ").filter(word => word.length > 2));
      const duplicate = accepted.some(previous => {
        if (normalize(previous.advertiser || previous.advertiser_name) !== advertiser) return false;
        if (normalize(previous.headline || previous.title) !== headline) return false;
        const previousBody = normalize(previous.text || previous.offer_text || previous.description);
        if (!body || !previousBody) return false;
        if (body === previousBody) return true;
        const other = new Set(previousBody.split(" ").filter(word => word.length > 2));
        if (!tokens.size || !other.size) return false;
        let overlap = 0;
        for (const word of tokens) if (other.has(word)) overlap++;
        return overlap / Math.max(tokens.size, other.size) >= 0.94;
      });
      if (!duplicate) accepted.push(ad);
    }
    return accepted;
  }
  function maxSearchBatch() {
    if (catalogMode || resultData?.catalog_mode === true) return 33;
    if (resultData?.low_ticket_discovery === true) return Math.max(0, Math.ceil((resultData?.discovery_plan?.length || 0) / (Number(resultData?.batch_size) || 2)) - 1);
    if (resultData?.semantic_search === true) return Math.max(0, Math.ceil((resultData?.semantic_discovery_plan?.length || 0) / (Number(resultData?.batch_size) || 2)) - 1);
    return 4;
  }
  function render(data, limit = 5) {
    // O modo Low Ticket só pode exibir resultados que a Edge Function confirmou como Low Ticket.
    // Isso também impede que respostas antigas/amplas sejam rotuladas como oportunidades qualificadas.
    if (data?.niche && data?.niche_filter_version !== 3) {
      visibleAds = [];
      visibleOpportunities = [];
      $("#metaAnalyze").disabled = true;
      $("#metaSummary").textContent = "Resultados antigos bloqueados · filtro de nicho não validado.";
      $("#metaResults").innerHTML = '<p class="meta-warning">Esta pesquisa foi feita por uma versão anterior do filtro de nicho. Os resultados foram bloqueados para impedir mistura de segmentos. Faça uma nova busca.</p>';
      $("#metaLabStatus").textContent = "Resultado antigo bloqueado por segurança de relevância.";
      return;
    }
    if (smartFilters?.lowTicket === true && data?.low_ticket_discovery !== true) {
      visibleAds = [];
      visibleOpportunities = [];
      $("#metaAnalyze").disabled = true;
      $("#metaSummary").textContent = "0 oportunidades elegíveis · resposta fora do modo Low Ticket.";
      $("#metaResults").innerHTML = '<p class="meta-warning">A resposta recebida não confirmou o modo Low Ticket. Nenhum anúncio será exibido como oportunidade. Faça uma nova busca para receber somente infoprodutos digitais com preço confirmado entre R$ 9 e R$ 97.</p>';
      $("#metaLabStatus").textContent = "Resultado bloqueado: a fonte não confirmou o filtro Low Ticket.";
      return;
    }
    if (data?.low_ticket_discovery === true) {
      smartFilters = { minPrice: 9, maxPrice: 97, formats: [], lowTicket: true, requireDigital: true };
    }
    // A partir daqui, todo o render trabalha com um objeto garantido, inclusive buscas manuais/amplas.
    smartFilters = smartFilters && typeof smartFilters === "object" && !Array.isArray(smartFilters) ? smartFilters : {};
    const minDays = Number($("#metaQuality").value) || 0;
    const digitalText = item => [item.title,item.headline,item.text,item.offer_text,item.landing_url,item.domain,(item.creatives||[]).map(c=>[c.headline,c.text].join(" ")).join(" ")].filter(Boolean).join(" ").toLowerCase();
    const digitalTerms = /\b(pdfs?|e-?books?|ebooks?|cursos?|aulas?|treinamentos?|planners?|templates?|apostilas?|guias? digitais?|material digital|kits? digitais?|kits? premium|aplicativos?|apps?|softwares?|saas|micro[- ]?saas|microsites?|plataformas?|ferramentas? online|ferramentas? de? ia|bibliotecas? de? prompts?|prompts? de? ia|pacotes? de? ferramentas?|planilhas?|comunidades?|infoprodutos?|downloads?|acesso online|dashboard|curso on line|curso online|treinamento completo|kit custa|mecanismos de defesa|intensivo|preparat[oó]rio|mentoria|forma[cç][aã]o|m[eé]todo|t[eé]cnica|apostila digital)\b/i;
    const physicalTerms = /\b(frete|entrega em casa|retirada na loja|envio pelos correios|pronta entrega|pipoqueira|trocador(?:es)? de calor|arma[cç][aã]o|[oó]culos de grau|carro usado|ve[ií]culo|m[aá]quina industrial|equipamento industrial|produto f[ií]sico|camiseta|roupa|vestido|sapato|t[eê]nis|brinquedo|garrafa|caneca|colch[aã]o|m[oó]vel|eletrodom[eé]stico)\b/i;
    // Só considera preço quando o texto o apresenta como preço de compra. Valores de faturamento,
    // renda extra, descontos e promessas financeiras não podem virar preço do produto.
    const priceOf = item => {
      const confirmedPrice = Number(item?.detected_price);
      if (item?.low_ticket_status === "confirmed" && Number.isFinite(confirmedPrice) && confirmedPrice > 0) return confirmedPrice;
      const textValue = digitalText(item).replace(/\u00a0/g, " ");
      const matches = [...textValue.matchAll(/(?:R\$\s*)?([0-9]{1,3}(?:\.[0-9]{3})*(?:,[0-9]{1,2})?|[0-9]+(?:,[0-9]{1,2})?)/gi)];
      const candidates = matches.map(match => {
        const startAt = match.index || 0;
        const before = textValue.slice(Math.max(0, startAt - 90), startAt);
        const after = textValue.slice(startAt + match[0].length, startAt + match[0].length + 28);
        const hasCurrency = /R\$\s*$/i.test(before) || /R\$/i.test(match[0]);
        // Não confundir quantidade de parcelas (12x) ou contagens com preço.
        if (/^\s*x\b/i.test(after) || /^\s*(?:vezes|parcelas?|meses?|anos?|dias?|itens?|unidades?|hist[oó]rias|passos|dicas|t[eé]cnicas|m[oó]dulos|aulas|cap[ií]tulos|aprova[cç][oõ]es)\b/i.test(after)) return null;
        if (/\b(fature|faturamento|ganhe|ganhos?|renda|lucro|economize|economia|comiss[aã]o|por dia|por m[eê]s|ao m[eê]s)\b/i.test(before + " " + after)) return null;
        if (/\b(desconto|economize)\b/i.test(before.slice(-35))) return null;
        const cue = hasCurrency || before.match(/(?:\bpor\s+(?:apenas|s[oó]|somente)\s*|\b(?:por|apenas|somente|custa|pre[cç]o|valor)\s*|\b(?:adquira|compre|oferta|acesso)\s+por\s*)$/i) || /\b(oferta|somente hoje|s[oó] hoje)\b/i.test(before.slice(-60));
        if (!cue) return null;
        const value = Number(match[1].replace(/\./g, "").replace(",", "."));
        return Number.isFinite(value) && value >= 0 ? { value, startAt, strong: hasCurrency || /\bpor(?:\s+(?:apenas|s[oó]|somente))?\s*$/i.test(before) } : null;
      }).filter(Boolean);
      const preferred = candidates.filter(x => x.strong);
      if (preferred.length) return preferred[preferred.length - 1].value;
      if (candidates.length) return candidates[candidates.length - 1].value;
      if (/\b(gr[aá]tis|gratuito|gratuita|gratuitos|gratuitas|sem custo|download gratuito|acesso gratuito)\b/i.test(textValue)) return 0;
      return null;
    };
    const passesSmart = item => {
      // Busca ampla/manual pode não possuir filtros de preço; normalize antes de acessar propriedades.
      const filters = smartFilters && typeof smartFilters === "object" ? smartFilters : {};
      const formats = Array.isArray(filters.formats) ? filters.formats : [];
      const textValue = digitalText(item);
      if (filters.requireDigital && (!digitalTerms.test(textValue) || physicalTerms.test(textValue))) return false;
      if (formats.includes("aplicativos") && !/\b(apps?|aplicativos?|software|plataforma de aplicativo)\b/i.test(textValue)) return false;
      if (formats.includes("softwares") && !/\b(softwares?|programas? online|sistemas? online)\b/i.test(textValue)) return false;
      if (formats.length && !formats.some(format => {
        const key = format.toLowerCase();
        if (key === "curso online") return /\bcursos?\b|\btreinamentos?\b|\baulas? online\b/i.test(textValue);
        if (key === "pdf") return /\bpdfs?\b|\bapostilas?\b|\bguias? digitais?\b/i.test(textValue);
        if (key === "e-book") return /\be-?books?\b/i.test(textValue);
        if (key === "planner digital") return /\bplanners?\b/i.test(textValue);
        if (key === "templates") return /\btemplates?\b|\bmodelos? prontos?\b/i.test(textValue);
        if (key === "biblioteca de prompts") return /\bbibliotecas? de? prompts?\b|\bprompts? (?:de? )?ia\b|\bcoleção de prompts?\b/i.test(textValue);
        if (key === "pacote de ferramentas") return /\bpacotes? de? ferramentas?\b|\bkits? de? ferramentas?\b|\bferramentas? de? ia\b/i.test(textValue);
        if (key === "kits digitais") return /\bkits? digitais?\b|\bkits? premium\b/i.test(textValue);
        if (key === "aplicativos") return /\bapps?\b|\baplicativos?\b/i.test(textValue);
        return textValue.includes(key.split(" ")[0]);
      })) return false;
      if (filters.maxPrice != null || filters.minPrice != null) {
        const price = priceOf(item);
        if (price === null || price <= 0) {
          if (item?.low_ticket_status !== "price_unconfirmed") return false;
        } else {
          if (filters.maxPrice != null && price > Number(filters.maxPrice)) return false;
          if (filters.minPrice != null && price < Number(filters.minPrice)) return false;
        }
      }
      return true;
    };
    // "Mais vendidos" não é dado público da Biblioteca; ordenar por sinais observáveis de escala,
    // sem afirmar vendas: volume de anúncios, criativos e tempo ativo.
    const opportunities = (data.opportunities || [])
      .filter(o => (!minDays || Number(o.max_days_running || 0) >= minDays) && passesSmart(o))
      .sort((a,b) =>
        Number(b.active_ads_count || 0) - Number(a.active_ads_count || 0) ||
        Number(b.distinct_creatives_count || 0) - Number(a.distinct_creatives_count || 0) ||
        Number(b.max_days_running || 0) - Number(a.max_days_running || 0)
      ).slice(0,limit);
    // Deduplica antes de qualquer resumo ou renderização que consuma a coleção.
    const collectedAds = Array.isArray(data.ads_preview) ? data.ads_preview : [];
    const dedupedAds = uniqueAds(collectedAds);
    visibleOpportunities = opportunities;
    resultData = { ...data }; $("#metaAnalyze").disabled = true;
    $("#metaLabStatus").textContent = "Consulta concluída. " + (data.discovery_engine === "gemini_dynamic" ? "Consultas geradas por IA Gemini. " : smartFilters?.lowTicket ? "Descoberta por taxonomia rotativa. " : "") + (data.discovery_warning ? data.discovery_warning + " " : "") + (catalogMode ? "CATÁLOGO 100 IDEIAS · lote " + (searchBatch + 1) + "/34 · termos pesquisados: " + (data.searched_terms || []).join(" | ") + ". " : "") + uniqueAds(Array.isArray(data.ads_preview) ? data.ads_preview : []).length + " prévias únicas após deduplicação visual (" + Number(data.total_ads_collected || 0) + " IDs contabilizados pela fonte) em " + (data.searches || []).length + " páginas consultadas.";
    const confirmedAdsCount = dedupedAds.filter(ad => ad.low_ticket_status === "confirmed").length;
    const candidateAdsCount = dedupedAds.filter(ad => ad.low_ticket_status === "price_unconfirmed").length;
    $("#metaSummary").textContent = opportunities.length + " oportunidades agrupadas · " + confirmedAdsCount + " ofertas Low Ticket com preço comprovado · " + candidateAdsCount + " candidatos digitais aguardando confirmação de preço.";
    // Na categoria Produtos digitais, as prévias também devem ser exclusivas de digitais.
    const digitalOnly = $("#metaCategory").value === "digital" || !!smartFilters?.requireDigital;
    // A Edge Function já aplica a classificação digital com os campos completos do anúncio.
    // Não repetir um segundo classificador parcial no navegador, que descartava prévias válidas.
    const lowTicketPriority = text => {
      const value = String(text || "").toLowerCase();
      if (/biblioteca.{0,20}prompt|prompts? de ia|cole[cç][aã]o de prompts/.test(value)) return 0;
      if (/planner/.test(value)) return 1;
      if (/apostila|pdf/.test(value)) return 2;
      if (/templates?|modelos prontos/.test(value)) return 3;
      if (/pacote.{0,20}ferramentas|ferramentas de ia/.test(value)) return 4;
      if (/curso|treinamento|aula online/.test(value)) return 5;
      if (/kit digital|kit premium/.test(value)) return 6;
      return 7;
    };
    const ads = smartFilters?.lowTicket
      ? [...dedupedAds].sort((a, b) => lowTicketPriority(digitalText(a)) - lowTicketPriority(digitalText(b)))
      : dedupedAds;
    const filteredAds = ads.filter(ad => (!minDays || (ad.days_running != null && Number.isFinite(Number(ad.days_running)) && Number(ad.days_running) >= minDays)) && passesSmart(ad) && (!smartFilters?.lowTicket || ad.low_ticket_status === "confirmed"));
    // Os índices dos botões usam a mesma lista que aparece na tela.
    visibleAds = ads;
    $("#metaAnalyze").disabled = opportunities.length === 0 && ads.length === 0;
    const eligibleAds = new Set(filteredAds);
    const adsHtml = ads.map((ad, adIndex) => {
      const url=safeUrl(ad.url);
      const salesRaw=ad.landing_url||ad.destination_url||ad.website_url||ad.target_url||"";
      const salesUrl=safeUrl(salesRaw);
      const title=ad.headline||ad.advertiser||"Anúncio ativo";
      const isEligible=eligibleAds.has(ad);
      const missingPrice=!!((smartFilters.maxPrice!=null||smartFilters.minPrice!=null)&&priceOf(ad)===null);
      const detectedPrice=priceOf(ad);
      const statusLabel=smartFilters?.lowTicket?(ad.low_ticket_status==="confirmed"?"Preço comprovado: R$ "+Number(ad.detected_price).toFixed(2).replace(".",",")+" · candidato low ticket":"Preço não comprovado no anúncio · conferir destino antes de modelar"):isEligible?"Atende aos filtros atuais":detectedPrice===0?"Grátis · fora do filtro de compra":missingPrice?"Preço não identificado · conferir página de destino":detectedPrice!==null&&smartFilters?.maxPrice!=null&&detectedPrice>Number(smartFilters.maxPrice)?"Preço acima do teto solicitado":detectedPrice!==null&&smartFilters?.minPrice!=null&&detectedPrice<Number(smartFilters.minPrice)?"Preço abaixo do mínimo solicitado":"Coletado · não atende a todos os filtros";
      const statusColor=isEligible?"#8ce0b4":"#f1d99e";
      const media=renderMetaMedia({kind:ad.media_kind||ad.format,videoUrl:ad.video_url,mediaUrl:ad.media_url,posterUrl:ad.media_preview_url,alt:"Criativo de "+title,className:"meta-opportunity-media"});
      const salesLink=salesUrl!=="#"?'<a class="meta-opportunity-link meta-sales-link" href="'+salesUrl+'" target="_blank" rel="noopener">Abrir página de vendas ↗</a>':'<span class="meta-opportunity-missing">Página de vendas não identificada</span>';
      const originalLink=url!=="#"?'<a class="meta-opportunity-link" href="'+url+'" target="_blank" rel="noopener">Abrir anúncio original na Meta ↗</a>':'<span class="meta-opportunity-missing">Link do anúncio original não disponibilizado</span>';
      const promise=ad.promise||ad.main_promise||"Não identificada nos dados recebidos";
      const audience=ad.audience||ad.target_audience||"Não identificável com segurança nos dados recebidos";
      return '<article class="meta-ad meta-candidate meta-opportunity-card"><div class="meta-opportunity-layout">'+media+'<div class="meta-opportunity-content"><div class="meta-opportunity-kicker">ANÚNCIO / OPORTUNIDADE INDIVIDUAL</div><h3>'+escapeHtml(title)+'</h3><p class="meta-opportunity-description">'+escapeHtml(ad.description||ad.text||ad.offer_text||"Descrição não disponibilizada pela fonte")+'</p><div class="meta-opportunity-facts"><div><b>Produto / oferta</b><span>'+escapeHtml(ad.product_name||ad.headline||title)+'</span></div><div><b>Promessa</b><span>'+escapeHtml(promise)+'</span></div><div><b>Público provável</b><span>'+escapeHtml(audience)+'</span></div><div><b>Anunciante</b><span>'+escapeHtml(ad.advertiser||"Não identificado")+'</span></div><div><b>Formato</b><span>'+escapeHtml(ad.format||ad.media_kind||"Não informado")+'</span></div><div><b>Situação do filtro</b><span style="color:'+statusColor+'">'+escapeHtml(statusLabel)+'</span></div></div><div class="meta-opportunity-metrics"><b>Tempo ativo:</b> '+(ad.days_running==null?"Não informado":escapeHtml(ad.days_running+" dias"))+' · <b>Preço:</b> '+(detectedPrice===null?"Não identificado":"R$ "+Number(detectedPrice).toFixed(2).replace(".",",""))+'<br><span>Dados ausentes não são inferidos. A classificação do filtro não comprova vendas ou lucratividade.</span></div><div class="meta-opportunity-links">'+salesLink+originalLink+'</div><div class="meta-save-actions"><button type="button" class="library" data-meta-library="ad" data-meta-index="'+adIndex+'">▧ Salvar hipóteses</button><button type="button" class="study" data-meta-study="ad" data-meta-index="'+adIndex+'">Analisar com Mestre KRYA ↗</button></div></div></div></article>';
    }).join("");
    const collectedTotal = Number(data.total_ads_collected || 0);
    const emptyMessage = ads.length === 0
      ? '<p class="meta-warning">'+(smartFilters?.lowTicket && Number(data.previously_seen_products || 0) ? "Os produtos encontrados nesta consulta já apareceram em pesquisas anteriores. Avance para o próximo lote para descobrir novas ofertas." : digitalOnly && collectedAds.length ? 'A coleta retornou '+collectedAds.length+' anúncios, mas nenhum passou pela identificação de produto digital. Anúncios de outras categorias não serão misturados nesta visualização.' : collectedTotal > 0 ? 'A fonte contabilizou '+collectedTotal+' anúncios, mas não retornou prévias individuais para exibição. O total coletado não será apresentado como anúncios exibidos.' : 'A fonte não retornou anúncios para exibição nesta consulta.')+'</p>'
      : '';
    const providerWarning = (data.search_errors || []).map(e => escapeHtml(e.term || "Consulta") + ": " + escapeHtml(e.error || "falha no provedor")).join(" · ");
    const adSection = '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:4px 0 10px"><div class="meta-subtitle" style="margin:0">'+(digitalOnly ? 'PRODUTOS DIGITAIS IDENTIFICADOS' : 'ANÚNCIOS COLETADOS')+' · '+ads.length+' prévias exibidas de '+collectedTotal+' anúncios coletados</div></div><div class="meta-meta" style="margin:0 0 8px">'+(smartFilters?.lowTicket ? "Ofertas com preço comprovado: " : "Atendem aos filtros atuais: ")+filteredAds.length+' · '+(smartFilters?.lowTicket ? "anúncios sem preço explícito ficam pendentes de conferência." : digitalOnly ? 'Anúncios sem evidência de produto digital foram excluídos desta lista.' : 'Coleta e qualificação são contagens diferentes.')+'</div>'+ (adsHtml || emptyMessage) + (providerWarning ? '<p class="meta-warning">Avisos da fonte: '+providerWarning+'</p>' : '');
    if (!opportunities.length) {
      $("#metaResults").innerHTML = adSection + (filteredAds.length ? '<p class="meta-warning">Nenhuma oferta atingiu o critério mais rigoroso de 20 anúncios agrupados e cinco criativos distintos. Os anúncios individuais continuam disponíveis para consulta. A análise comparativa exige pelo menos três oportunidades elegíveis.</p>' : '') + (searchBatch < maxSearchBatch() ? '<div style="display:flex;justify-content:center;margin:18px 0 8px"><button type="button" class="primary" id="metaLoadMore">＋ Buscar próximo lote</button></div>' : '');
      return;
    }
    $("#metaResults").innerHTML = '<div class="meta-subtitle">OPORTUNIDADES · '+opportunities.length+' agrupamentos encontrados</div><p class="meta-meta">Cada oportunidade reúne criativo, oferta, evidências e links correspondentes. Inferências aparecem identificadas; campos ausentes não são inventados.</p>' + opportunities.map((o,i) => {
      const creatives=(o.creatives||[]).slice(0,5);
      const primary=creatives[0]||{};
      const landingRaw=o.landing_url||o.destination_url||o.website_url||"";
      const landing=safeUrl(landingRaw);
      const adRaw=o.library_url||primary.url||primary.creative_url||"";
      const adLink=safeUrl(adRaw);
      const promise=o.promise||o.main_promise||o.offer_promise||"Não identificada nos dados recebidos";
      const audience=o.audience||o.target_audience||"Não identificável com segurança nos dados recebidos";
      const description=o.description||o.offer_description||o.title||"Descrição não disponibilizada pela fonte";
      const media=renderMetaMedia({kind:primary.media_kind||primary.format,videoUrl:primary.video_url,mediaUrl:primary.media_url,posterUrl:primary.media_preview_url,alt:"Criativo da oportunidade "+(i+1),className:"meta-opportunity-media"});
      const landingLink=landing!=="#"?'<a class="meta-opportunity-link meta-sales-link" href="'+landing+'" target="_blank" rel="noopener">Abrir página de vendas ↗</a>':'<span class="meta-opportunity-missing">Página de vendas não identificada</span>';
      const originalLink=adLink!=="#"?'<a class="meta-opportunity-link" href="'+adLink+'" target="_blank" rel="noopener">Abrir anúncio original na Meta ↗</a>':'<span class="meta-opportunity-missing">Link do anúncio original não disponibilizado</span>';
      return '<article class="meta-candidate meta-opportunity-card" data-opportunity-index="'+i+'"><div class="meta-opportunity-layout">'+media+'<div class="meta-opportunity-content"><div class="meta-opportunity-kicker">OPORTUNIDADE '+(i+1)+'</div><h3>'+escapeHtml(o.title||"Oferta não identificada")+'</h3><p class="meta-opportunity-description">'+escapeHtml(description)+'</p><div class="meta-opportunity-facts"><div><b>Produto / oferta</b><span>'+escapeHtml(o.title||"Não identificado")+'</span></div><div><b>Preço</b><span>'+(o.detected_price!=null?(o.low_ticket_status==="confirmed"?"R$ "+Number(o.detected_price).toFixed(2).replace(".",",")+" · confirmado no anúncio":"R$ "+Number(o.detected_price).toFixed(2).replace(".",",")+" · confirmação pendente"):"Não identificado no anúncio") +'</span></div><div><b>Promessa</b><span>'+escapeHtml(promise)+'</span></div><div><b>Público provável</b><span>'+escapeHtml(audience)+'</span></div><div><b>Anunciante</b><span>'+escapeHtml(o.advertiser||"Não identificado")+'</span></div></div><div class="meta-opportunity-metrics"><b>Anúncios agrupados:</b> '+escapeHtml(o.active_ads_count??"Não informado")+' · <b>Criativos:</b> '+escapeHtml(o.distinct_creatives_count??creatives.length)+' · <b>Índice de sinais:</b> '+(Number.isFinite(Number(o.opportunity_score))?Math.round(Number(o.opportunity_score))+"/100":"Não calculado")+'<br><span>O índice reflete sinais observáveis, não comprova vendas, faturamento ou lucro.</span></div><div class="meta-opportunity-links">'+landingLink+originalLink+'</div><div class="meta-save-actions"><button type="button" class="library" data-meta-library="opportunity" data-meta-index="'+i+'">▧ Salvar hipóteses</button><button type="button" class="study" data-meta-study="opportunity" data-meta-index="'+i+'">Analisar com Mestre KRYA ↗</button></div></div></div>'+(creatives.length>1?'<div class="meta-opportunity-more"><b>Outros criativos desta mesma oportunidade</b>'+creatives.slice(1).map((c,n)=>'<div class="meta-creative">'+renderMetaMedia({kind:c.media_kind||c.format,videoUrl:c.video_url,mediaUrl:c.media_url,posterUrl:c.media_preview_url,alt:"Criativo adicional "+(n+2),className:"meta-creative-media"})+'<span>Criativo '+(n+2)+' · '+escapeHtml(c.format||"Formato não informado")+'</span>'+(safeUrl(c.url)!=="#"?'<a href="'+safeUrl(c.url)+'" target="_blank" rel="noopener">Abrir anúncio ↗</a>':"")+'</div>').join("")+'</div>':"")+'</article>';
    }).join("");
    if (opportunities.length >= 1) $("#metaAnalyze").disabled = false;
    else $("#metaResults").insertAdjacentHTML("beforeend", '<p class="meta-warning">Foram encontradas menos de três oportunidades elegíveis. O KRYA não vai inventar candidatos nem completar a lista com ofertas que não passaram pelo filtro.</p>');
    if (searchBatch < maxSearchBatch()) $("#metaResults").insertAdjacentHTML("beforeend", '<div style="display:flex;justify-content:center;margin:18px 0 8px"><button type="button" class="primary" id="metaLoadMore">'+(data.rate_limited ? '↻ Retomar lote' : '＋ Buscar próximo lote')+'</button></div>');
  }
  async function loadMoreProducts() {
    const resumeCurrentBatch = resultData?.rate_limited === true;
    const nextBatch = resumeCurrentBatch
      ? Math.max(0, Number(searchBatch) || 0)
      : Math.max(0, Number(searchBatch) || 0) + 1;
    if (nextBatch > maxSearchBatch()) {
      $("#metaLabStatus").textContent = "Todos os lotes disponíveis deste plano já foram consultados.";
      return;
    }
    if (resumeCurrentBatch) {
      const waitSeconds = Math.max(30, Number(resultData?.retry_after_seconds) || 60);
      $("#metaLabStatus").textContent = "Aguardando " + waitSeconds + " segundos para respeitar o limite da AdLib...";
      await new Promise(resolve => setTimeout(resolve, waitSeconds * 1000));
      if (resultData) resultData.rate_limited = false;
    }
    searchBatch = nextBatch;
    saveLabState();
    $("#metaLabStatus").textContent = (resumeCurrentBatch ? "Retomando o lote " : "Avançando para o lote ") + (searchBatch + 1) + " de " + (maxSearchBatch() + 1) + ".";
    await runMetaSearch();
  }

  const opportunityCardStyle = document.createElement("style");
  opportunityCardStyle.textContent = ".meta-opportunity-card{padding:0!important;overflow:hidden}.meta-opportunity-layout{display:grid;grid-template-columns:minmax(180px,34%) minmax(0,1fr);gap:18px;padding:16px}.meta-opportunity-media{width:100%;max-height:290px;min-height:180px;object-fit:cover;border-radius:12px;background:#080d16}.meta-opportunity-kicker{font-size:10px;letter-spacing:1.5px;color:#d9b978;font-weight:800}.meta-opportunity-content h3{margin:7px 0;color:#f5f1e8}.meta-opportunity-description{color:#c5cedb;font-size:12px;line-height:1.55}.meta-opportunity-facts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:12px 0}.meta-opportunity-facts>div{padding:10px;border:1px solid #354158;border-radius:9px;background:#0b1421;min-width:0}.meta-opportunity-facts b,.meta-opportunity-facts span{display:block;font-size:11px}.meta-opportunity-facts b{color:#d9b978;margin-bottom:4px}.meta-opportunity-facts span{color:#e4e9f1;overflow-wrap:anywhere}.meta-opportunity-metrics{font-size:10px;color:#d3dbe7;line-height:1.7}.meta-opportunity-metrics span{color:#f1d99e}.meta-opportunity-links{display:flex;gap:8px;flex-wrap:wrap;margin:13px 0}.meta-opportunity-link{display:inline-flex;padding:9px 11px;border:1px solid #7188a8;border-radius:8px;color:#dce8f8;font-size:10px;font-weight:800;text-decoration:none}.meta-sales-link{border-color:#8ce0b4;color:#8ce0b4}.meta-opportunity-missing{font-size:10px;color:#f1d99e;padding:8px 0}.meta-opportunity-more{display:flex;gap:10px;overflow-x:auto;padding:0 16px 16px}.meta-opportunity-more>b{display:none}.meta-opportunity-more .meta-creative{flex:0 0 150px}.meta-opportunity-more .meta-creative-media{width:100%;height:100px;object-fit:cover;border-radius:8px}@media(max-width:650px){.meta-opportunity-layout{grid-template-columns:minmax(0,1fr);gap:12px;padding:12px}.meta-opportunity-media{max-height:230px;min-height:150px}.meta-opportunity-facts{grid-template-columns:minmax(0,1fr)}.meta-opportunity-links{display:grid;grid-template-columns:minmax(0,1fr)}.meta-opportunity-link{justify-content:center}}";
  document.head.append(opportunityCardStyle);
  function escapeHtml(v) { return String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
  function safeUrl(v) { try { const u = new URL(v); return ["https:","http:"].includes(u.protocol) ? u.href : "#"; } catch { return "#"; } }
  function renderMetaMedia({kind,videoUrl,mediaUrl,posterUrl,alt,className}) {
    const video=String(kind||"").toLowerCase().includes("video");
    const source=safeUrl(video?(videoUrl||mediaUrl):(mediaUrl||posterUrl));
    const poster=safeUrl(posterUrl);
    if(video&&source!=="#") return '<video class="'+className+'" src="'+source+'"'+(poster!=="#"? ' poster="'+poster+'"':'')+' controls playsinline preload="metadata" aria-label="'+escapeHtml(alt||"Prévia do vídeo do anúncio")+'"></video>';
    if(poster!=="#") return '<img class="'+className+'" src="'+poster+'" loading="lazy" alt="'+escapeHtml(alt||"Prévia do criativo")+'">';
    if(source!=="#") return '<img class="'+className+'" src="'+source+'" loading="lazy" alt="'+escapeHtml(alt||"Prévia do criativo")+'">';
    return '<div class="'+className+' meta-media-empty">Prévia indisponível</div>';
  }
  async function getMetaWorkspace() {
    const { data: auth } = await client().auth.getSession();
    const user = auth?.session?.user;
    if (!user) throw new Error("Sessão não encontrada. Atualize o KRYA.");
    const { data: workspace, error } = await client().from("krya_workspaces").select("id").eq("owner_id", user.id).order("created_at").limit(1).maybeSingle();
    if (error) throw error;
    if (!workspace?.id) throw new Error("Workspace KRYA não encontrado.");
    return { user, workspaceId: workspace.id };
  }
  function metaRecord(type, item) {
    if (type === "ad") return {
      title: item.headline || item.advertiser || "Anúncio Meta Ads",
      advertiser: item.advertiser || "Não identificado",
      advertiser_id: item.advertiser_id || null,
      text: item.text || "Texto não disponibilizado",
      format: item.format || "Formato não informado",
      days_running: item.days_running ?? null,
      media_url: item.media_url || null,
      url: item.url || null,
      first_shown: item.first_shown || null,
      last_shown: item.last_shown || null
    };
    return item;
  }
  async function saveMetaResult(type, item, destination) {
    const { user, workspaceId } = await getMetaWorkspace();
    const detail = metaRecord(type, item);
    const title = (detail.title || detail.advertiser || "Resultado Meta Ads").slice(0, 180);
    const body = "ORIGEM: BIBLIOTECA DE ANÚNCIOS META\nTIPO: " + (type === "ad" ? "ANÚNCIO INDIVIDUAL" : "OPORTUNIDADE AGRUPADA") + "\n\n" + JSON.stringify(detail, null, 2);
    if (destination === "library") {
      const { error } = await client().from("krya_artifacts").insert({
        workspace_id: workspaceId, owner_id: user.id,
        title: "Meta Ads · " + title, artifact_type: "meta_ads_research",
        content: { text: body, source: "meta-ads-library", saved_item: detail },
        metadata: { source: "meta-ads-library", saved_item_type: type, saved_at: new Date().toISOString() }
      });
      if (error) throw error;
      return;
    }
    const { error } = await client().from("krya_agent_runs").insert({
      workspace_id: workspaceId, owner_id: user.id, agent_key: "mestre-krya",
      status: "completed",
      task: "META ADS · MATERIAL GUARDADO PARA ESCOLHA POSTERIOR\n" + title + "\n\n" + JSON.stringify(detail, null, 2),
      input: { source: "meta-ads-library", saved_item_type: type, saved_item: detail, meta_url: detail.url || detail.creatives?.[0]?.url || null },
      output: { answer: "Material salvo para estudar depois.\n\n" + JSON.stringify(detail, null, 2), workflow: ["Laboratório Meta Ads"], saved_item: detail }
    });
    if (error) throw error;
    window.dispatchEvent(new Event("krya:missions-updated"));
  }
  function studyMetaResult(type, item) {
    const detail = metaRecord(type, item);
    const title = detail.title || detail.advertiser || "Anúncio Meta Ads";
    const task = "ESTUDO DE MATERIAL DA BIBLIOTECA DE ANÚNCIOS META\n\nTÍTULO: " + title + "\n\nDADOS OBSERVADOS:\n" + JSON.stringify(detail, null, 2) + "\n\nVocê é o agente Estudar. Faça um estudo estratégico profundo do anúncio e de toda a página de destino. Abra e examine a página de destino (landing_url), os links dos anúncios e cada criativo acessível; percorra as seções da página, títulos, subtítulos, textos, imagens, vídeos, oferta, preço, checkout quando publicamente acessível, provas, depoimentos, garantias, bônus, FAQ, CTAs, estrutura e experiência mobile. Analise copy, ganchos, promessa, mecanismo, público provável, dores, desejos, objeções, benefícios, diferenciais, posicionamento, funil e estratégia de persuasão. Registre fatos observados, inferências e lacunas. Não diga que leu páginas ou vídeos que não conseguiu abrir. Não invente métricas, vendas, preços ou informações privadas e não copie materiais protegidos. Entregue um dossiê completo com evidências, análise crítica, padrões, oportunidades, riscos e lacunas. Ao concluir, aguarde a escolha manual do usuário. Não acione nem encaminhe para nenhum agente automaticamente.";
    const field = document.getElementById("task");
    const form = document.getElementById("taskForm");
    if (!field || !form) throw new Error("O formulário de missões não está disponível.");
    window.KRYA_NEXT_AGENT_KEY = "estudar";
    window.KRYA_FLOW_CONTEXT = { source: "meta-ads", researchInput: task, researchOutput: "", lastOutput: "", studiedItem: detail };
    field.value = task;
    saveLabState();
    form.requestSubmit();
    $("#metaLabStatus").textContent = "Enviado para o agente Estudar. Você continua nesta pesquisa e pode selecionar outros materiais.";
    const toast = document.getElementById("toast");
    if (toast) { toast.textContent = "Estudo enviado. Você pode escolher outro resultado."; toast.classList.add("show"); }
  }
  function visibleAdItems() {
    const minDays = Number($("#metaQuality").value) || 0;
    return visibleAds;
  }
  overlay.addEventListener("click", async event => {
    const deleteButton=event.target.closest("[data-delete-meta-search]");
    if(deleteButton){
      event.preventDefault();
      event.stopPropagation();
      const id=deleteButton.dataset.deleteMetaSearch;
      if(!confirm("Excluir definitivamente esta pesquisa salva da sua conta? Esta ação não pode ser desfeita."))return;
      deleteButton.disabled=true;
      deleteButton.textContent="Excluindo...";
      try{
        const {error}=await client().from("meta_discovery_sessions").delete().eq("id",id);
        if(error)throw error;
        await loadSavedSearches(false);
        $("#metaLabStatus").textContent="Pesquisa excluída da sua conta. As demais pesquisas foram preservadas.";
      }catch(error){
        deleteButton.disabled=false;
        deleteButton.textContent="Excluir";
        $("#metaLabStatus").textContent="Não foi possível excluir esta pesquisa: "+(error.message||"erro de conexão");
      }
      return;
    }
    const restoreButton=event.target.closest("[data-restore-meta-search]");
    if(restoreButton){
      event.preventDefault();
      const id=restoreButton.dataset.restoreMetaSearch;
      try{
        const {data,error}=await client().from("meta_discovery_sessions").select("id,search_key,query_text,search_state,created_at,updated_at").eq("id",id).single();
        if(error)throw error;
        restoreSavedSearch(data);
      }catch(error){$("#metaLabStatus").textContent="Não foi possível restaurar esta pesquisa: "+error.message;}
      return;
    }
    if (event.target.closest("#metaClearCollected")) {
      event.preventDefault();
      if (!confirm("Limpar somente os anúncios e oportunidades desta tela? O histórico de pesquisas, as Hipóteses salvas e as missões não serão apagados.")) return;
      resultData = null;
      visibleAds = [];
      visibleOpportunities = [];
      searchBatch = 0;
      lowTicketSeed = 0;
      visibleOpportunityCount = 5;
      historyCleared = false;
      $("#metaResults").innerHTML = '<p class="meta-warning">Anúncios coletados removidos desta tela. Seus filtros foram mantidos. Faça uma nova pesquisa quando quiser.</p>';
      $("#metaSummary").textContent = "";
      $("#metaAnalyze").disabled = true;
      $("#metaOfficialCheck").style.display = "none";
      $("#metaLabStatus").textContent = "Anúncios coletados limpos. Histórico, Hipóteses salvas e missões preservados.";
      saveLabState();
      return;
    }
    if (event.target.closest("#metaLoadMore")) { event.preventDefault(); loadMoreProducts(); return; }
    const button = event.target.closest("[data-meta-library],[data-meta-study]");
    if (!button) return;
    event.preventDefault();
    event.stopPropagation();
    const type = button.dataset.metaLibrary || button.dataset.metaStudy;
    const destination = button.hasAttribute("data-meta-library") ? "library" : "missions";
    const index = Number(button.dataset.metaIndex);
    const item = type === "ad" ? visibleAdItems()[index] : visibleOpportunities[index];
    if (!item) { $("#metaLabStatus").textContent = "Não foi possível localizar este resultado. Faça a pesquisa novamente."; return; }
    if (button.hasAttribute("data-meta-study")) {
      try { studyMetaResult(type, item); } catch (error) { $("#metaLabStatus").textContent = "Falha ao iniciar estudo: " + error.message; }
      return;
    }
    const original = button.textContent;
    button.disabled = true; button.textContent = destination === "library" ? "Salvando..." : "Guardando...";
    try {
      await saveMetaResult(type, item, destination);
      button.textContent = destination === "library" ? "✓ Em Hipóteses" : "✓ Guardado";
      button.disabled = true;
      $("#metaLabStatus").textContent = destination === "library"
        ? "Material salvo em Hipóteses. Você continua nesta tela e pode guardar outros resultados."
        : "Material guardado. Você continua nesta tela e pode escolher outro resultado.";
      if (destination === "library") window.dispatchEvent(new Event("krya:missions-updated"));
    } catch (error) {
      button.disabled = false; button.textContent = original;
      $("#metaLabStatus").textContent = "Não foi possível salvar: " + error.message;
    }
  });
  $("#metaAnalyze").onclick = () => {
    if (!resultData || (!visibleOpportunities.length && !visibleAds.length)) return;
    // A análise recebe somente as oportunidades exibidas e aprovadas pelos filtros atuais; uma ou duas oportunidades válidas também podem ser pesquisadas, sem completar a lista com palpites.
    const opportunities = visibleOpportunities.length ? visibleOpportunities.slice(0,5) : visibleAds.slice(0,12).map(ad => ({ title: ad.headline || ad.advertiser || "Anúncio Meta Ads", advertiser: ad.advertiser || "Não identificado", advertiser_id: ad.advertiser_id || "não informado", active_ads_count: "não agrupado", distinct_creatives_count: "não agrupado", stage: "anúncio individual; oferta ainda não agrupada", max_days_running: ad.days_running ?? null, max_variant_count: null, signals: [], domain: ad.domain || "não informado", landing_url: ad.landing_url || ad.destination_url || "não disponibilizada", library_url: ad.url || null, first_shown: ad.first_shown || null, last_shown: ad.last_shown || null, creatives: [{ url: ad.creative_url || ad.creative_permalink || "não disponibilizado", format: ad.format || "não informado", headline: ad.headline || "", text: ad.text || "", media_url: ad.media_url || null }] }));
    const evidence = opportunities.map((o,i) => [
      "OPORTUNIDADE "+(i+1), "Produto/oferta inferida: "+o.title,
      "Anunciante: "+o.advertiser+" (ID: "+o.advertiser_id+")",
      "Anúncios ativos agrupados: "+o.active_ads_count,
      "Criativos distintos encontrados: "+o.distinct_creatives_count,
      "Estágio observado: "+(o.stage||"não informado"),
      "Maior duração observada: "+(o.max_days_running==null?"não informada":o.max_days_running+" dias"),
      "Maior quantidade de variantes: "+(o.max_variant_count==null?"não informada":o.max_variant_count),
      "Sinais derivados: "+((o.signals||[]).join(", ")||"nenhum informado"),
      "URL da Biblioteca: "+(o.library_url || "não informada"), "Domínio: "+o.domain, "Página de destino: "+o.landing_url,
      "Primeira exibição: "+(o.first_shown || "não informada"), "Última exibição: "+(o.last_shown || "não informada"),
      "Cinco referências de criativos/anúncios:\n"+o.creatives.slice(0,5).map((c,n)=>(n+1)+". "+c.url+" | "+(c.format||"formato não informado")+" | "+(c.headline||c.text||"sem texto no retorno")).join("\n")
    ].join("\n")).join("\n\n");
    const niche = $("#metaNiche").value.trim();
    const task = "ETAPA 1 · PESQUISA AUTOMÁTICA DE OPORTUNIDADES LOW-TICKET KRYA\n\nNicho/palavra-chave: "+(niche || "Vazio. Modo amplo com várias categorias.")+
      "\nFonte: Biblioteca de Anúncios oficial da Meta. A seleção e conferência dos anúncios são manuais. País: Brasil. Status solicitado: active.\n"+
      "Total de anúncios únicos coletados: "+resultData.total_ads_collected+"\nTermos consultados: "+(resultData.searched_terms||[]).join(", ")+
      "\n\nDADOS COLETADOS AUTOMATICAMENTE:\n"+evidence+
      "\n\nREGRAS DE ANÁLISE:\n1. Quando os registros estiverem agrupados, audite se cada grupo realmente representa a mesma oferta; não aceite contagens técnicas sem compatibilidade de anunciante, destino e produto. Quando forem anúncios individuais, não invente agrupamento nem escala.\n2. Há até cinco referências de criativos por oportunidade agrupada; para anúncios individuais, trate cada registro como uma peça isolada. Abra os links quando acessíveis e não invente detalhes.\n3. Não trate anúncios ativos como vendas, lucro, faturamento, ROAS ou prova de produto mais vendido. A Meta não publica essas métricas para anúncios comerciais comuns.\n4. Separe fatos observados, inferências e lacunas. Avalie promessa, gancho, CTA, formato, público provável, página, preço quando visível, duração e sinais de escala sem transformar sinais em certeza.\n5. Não copie produto, texto, imagem, vídeo, marca, página ou material protegido. Identifique padrões e oportunidades para criar um produto original.\n\nENTREGA DESTA ETAPA:\nAnalise todas as oportunidades válidas encontradas (até cinco), com evidências disponíveis, criativos encontrados, análise da oferta, riscos, dificuldade de produção, diferenciação e recomendação justificada. Se houver menos de três oportunidades, analise somente as existentes; nunca invente candidatos para completar a lista. Salve o relatório na Biblioteca KRYA. Se houver inconsistências, mostre-as claramente.\n\nGATE DE APROVAÇÃO: ao terminar o relatório, apresente as oportunidades numeradas e PARE. Aguarde o usuário escolher explicitamente UMA oportunidade. NÃO comece a criar produto, ebook, copy final, página de vendas, anúncios novos ou materiais de marketing antes dessa escolha. A aprovação humana é obrigatória.";
    const field = document.getElementById("task");
    if (!field) { $("#metaLabStatus").textContent = "Campo de missão não encontrado. Atualize a página e tente novamente."; return; }
    window.KRYA_FLOW_CONTEXT = { source: "meta-ads", researchInput: task, researchOutput: "", lastOutput: "" };
    window.KRYA_NEXT_AGENT_KEY = "pesquisa"; field.value = task; saveLabState(); overlay.remove(); field.focus();
    const form = document.getElementById("taskForm");
    if (!form) { const toast = document.getElementById("toast"); if (toast) toast.textContent = "Formulário de pesquisa não encontrado."; return; }
    form.scrollIntoView({behavior:"smooth",block:"center"}); form.requestSubmit();
    const toast = document.getElementById("toast");
    if (toast) { toast.textContent = "Agente Pesquisa iniciado. Acompanhe os resultados no trabalho do agente Pesquisa."; toast.classList.add("show"); setTimeout(()=>toast.classList.remove("show"),4000); }
  };
}
function showMetaOpenError(error) {
  console.error("Falha ao abrir Pesquisa Meta Ads:",error);
  document.getElementById("metaAdsLab")?.remove();
  const message=document.createElement("div");
  message.setAttribute("role","alert");
  message.style.cssText="position:fixed;z-index:99999;inset:20px 12px auto;padding:16px;border:1px solid #d9b875;border-radius:12px;background:#101b2b;color:#fff;font:14px/1.5 system-ui";
  message.textContent="Não foi possível abrir a Pesquisa: "+(error?.message||"erro inesperado")+". Atualize a página e tente novamente.";
  document.body.append(message);
  setTimeout(()=>message.remove(),8000);
}
function launchMetaLab(event) {
  event?.preventDefault();
  event?.stopPropagation();
  try { openMetaLab(); }
  catch(error) { showMetaOpenError(error); }
}
// Ponto único de abertura: função global + captura no documento.
 // A captura funciona mesmo quando o card recebe elementos internos ou handlers de outros módulos.
window.KRYA_OPEN_META_LAB = launchMetaLab;
document.addEventListener("click", event => {
  const trigger = event.target instanceof Element ? event.target.closest("[data-open-meta-flow]") : null;
  if (!trigger) return;
  launchMetaLab(event);
}, true);
document.addEventListener("keydown", event => {
  const trigger = event.target instanceof Element ? event.target.closest("[data-open-meta-flow]") : null;
  if (!trigger || (event.key !== "Enter" && event.key !== " ")) return;
  launchMetaLab(event);
}, true);
