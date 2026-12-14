# KRYA AI MASTER

Central de inteligência artificial da KRYA: um escritório virtual para coordenar agentes especializados em pesquisa, criação, páginas, criativos, marketing, análise e copywriting.

## Primeira etapa
A interface inicial é uma aplicação web estática e responsiva, sem dependências de build. Abra `index.html` em um navegador ou publique com GitHub Pages.

## Arquitetura planejada
- **Mestre KRYA** — recebe objetivos e coordena tarefas.
- **Pesquisa** — nichos, mercado, concorrentes e tendências.
- **Criação** — e-books, catálogos e materiais digitais.
- **Páginas** — sites e páginas de vendas.
- **Criativos** — conceitos visuais, imagens e vídeos.
- **Marketing** — campanhas, públicos e distribuição.
- **Análise** — métricas, custos e conversões.
- **Copywriter** — títulos, ofertas e textos.
- **Supervisor** — revisão, qualidade e aprovação.

O Supervisor atua como uma camada de validação, não como um agente especialista adicional. Assim, a estrutura é de oito agentes operacionais contando o Mestre, com supervisão transversal.

## Próximas etapas
1. Conectar autenticação e banco de dados.
2. Configurar provedores/modelos de IA com chaves protegidas no servidor.
3. Implementar execução de tarefas, comunicação entre agentes e histórico.
4. Adicionar armazenamento de arquivos, aprovações e monitoramento de custos.

> A interface inicial usa dados demonstrativos. Nenhuma execução real de IA é simulada como se fosse uma integração ativa.


## Pesquisa automática de oportunidades na Meta Ads

O botão **Pesquisar oportunidades** abre o laboratório KRYA e consulta a Edge Function `krya-meta-discover` no Supabase. A função chama a AdLib no servidor, usando a chave guardada em segredo, com estes parâmetros:

- Plataforma: Meta (Facebook e Instagram)
- País: Brasil (`BR`)
- Status: anúncios ativos
- Nicho informado: uma consulta direcionada
- Nicho vazio: varredura inicial por termos de produtos digitais
- Paginação: até duas páginas por termo para controlar consumo
- Elegibilidade: pelo menos 20 IDs distintos de anúncios ativos por agrupamento de anunciante, destino e texto principal
- Exibição: até cinco oportunidades e até cinco referências de criativos por oportunidade

### Ativação obrigatória da chave AdLib

A integração não executa consultas reais até que a chave seja cadastrada no projeto Supabase.

1. Crie sua conta e gere uma API key em [AdLib](https://adlibapi.com/pt-br/).
2. Abra o [projeto KRYA no Supabase](https://supabase.com/dashboard/project/sgvpkwmhvsjoiwarmzfe).
3. Entre em **Edge Functions → Secrets** (ou **Project Settings → Edge Functions → Secrets**, conforme a interface).
4. Cadastre exatamente o nome `ADLIB_API_KEY` e cole o valor da chave no campo secreto.
5. Salve. Não coloque essa chave no GitHub, em arquivos JavaScript, no navegador ou em mensagens.
6. Reabra o KRYA, entre na conta e faça uma pesquisa de teste.

Se a chave estiver ausente, a função responde com `ADLIB_KEY_MISSING`. Se for recusada, confira se foi copiada corretamente. Erros 429 podem indicar limite por minuto ou créditos mensais esgotados.

### Limites e interpretação

A contagem de anúncios é uma triagem automatizada, agrupada por anunciante, URL de destino e texto principal. O agrupamento pode precisar de auditoria humana e não prova que todos os anúncios promovem exatamente o mesmo produto. A Meta não fornece dados públicos de vendas ou lucro para anúncios comerciais comuns. Não apresentar estimativas como fatos.

O fluxo envia os resultados para a análise comparativa e exige que o usuário escolha explicitamente uma única oportunidade. A produção do produto, página e materiais finais fica bloqueada até essa escolha.

### Referências técnicas

- [AdLib: pesquisa de anúncios](https://adlibapi.com/docs/reference/search)
- [AdLib: dados da Meta](https://adlibapi.com/pt-br/platforms/meta)
- [AdLib: início rápido e créditos](https://adlibapi.com/pt-br/docs/quickstart)
