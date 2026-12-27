# CYBERFORT — site institucional do zero

Site estático multi-página, preparado para GitHub Pages. O projeto foi criado a partir do briefing e da logo fornecida, sem depender do repositório anterior.

## Publicação no GitHub Pages
1. Extraia o ZIP.
2. Envie todos os arquivos diretamente para a raiz do repositório.
3. Abra **Settings → Pages**.
4. Em Build and deployment, escolha **Deploy from a branch**, branch `main` e pasta `/ (root)`.

## Estrutura
- 35 páginas HTML independentes, todas na raiz.
- `styles.css`: identidade visual, layout e responsividade.
- `app.js`: animações, navegação, menu, som opcional e efeitos WebGL.
- `cyberfort-logo.webp`: imagem de logo enviada nesta conversa.

## Implementações
- Abertura em tela cheia com logo visível desde o primeiro instante, partículas e cena 3D via Three.js.
- Transição de navegação com shader GLSL WebGL e frente irregular de abertura.
- Animações de entrada durante a rolagem.
- Menu desktop e mobile.
- Controle de som; nenhum áudio é reproduzido automaticamente.
- Respeito a `prefers-reduced-motion` e fallback sem WebGL.
- Links internos relativos para compatibilidade com GitHub Pages.

## Observações importantes
- A imagem fornecida da logo foi preservada sem redesenho. Ela contém o fundo azul da própria arte enviada; não foi inventada uma versão transparente.
- As páginas foram estruturadas com conteúdo institucional descritivo baseado no briefing. Não foram inventados clientes, certificações, prêmios, métricas ou resultados.
- Contatos, redes sociais, endereço, integrações reais, cases e dados institucionais específicos não foram informados e devem ser adicionados quando fornecidos.
- Three.js e fontes são carregados por CDN; a experiência 3D completa depende de conexão à internet. Se WebGL não estiver disponível, o conteúdo e a navegação continuam acessíveis.
- A transição usa shader GLSL com deformação irregular da frente de abertura. Não é uma simulação física de papel com malha deformável; não descrevemos isso como física real de papel.

## Páginas incluídas
- Início (`index.html`)
- Tecnologia (`tecnologia.html`)
- Serviços (`servicos.html`)
- Soluções (`solucoes.html`)
- Nossa História (`nossa-historia.html`)
- Sobre a CYBERFORT (`sobre.html`)
- Fundador (`fundador.html`)
- Contato (`contato.html`)
- Blog (`blog.html`)
- Artigos (`artigos.html`)
- Consultoria (`consultoria.html`)
- Auditoria (`auditoria.html`)
- Monitoramento (`monitoramento.html`)
- Treinamentos (`treinamentos.html`)
- Diagnóstico (`diagnostico.html`)
- Segurança (`seguranca.html`)
- Governança (`governanca.html`)
- Gestão de Riscos (`gestao-de-riscos.html`)
- Resposta a Incidentes (`resposta-a-incidentes.html`)
- Proteção de Dados (`protecao-de-dados.html`)
- Infraestrutura (`infraestrutura.html`)
- Cloud Security (`cloud-security.html`)
- Endpoint Security (`endpoint-security.html`)
- Identidade e Acesso (`identidade-e-acesso.html`)
- Gestão de Vulnerabilidades (`vulnerabilidades.html`)
- Testes de Segurança (`pentest.html`)
- Conscientização (`conscientizacao.html`)
- Política de Privacidade (`politica-de-privacidade.html`)
- Termos de Uso (`termos-de-uso.html`)
- Perguntas Frequentes (`faq.html`)
- Parcerias (`parcerias.html`)
- Carreiras (`carreiras.html`)
- Recursos (`recursos.html`)
- Experiências (`cases.html`)
- Fale com um Especialista (`fale-com-especialista.html`)
