# Estuda+ — protótipo académico

Plataforma académica focada em estudantes, com página inicial renovada, feed, comunidades, biblioteca pesquisável, interfaces demonstrativas de mensagens, perfil e registo local de sessões de estudo.

## Tecnologias
- HTML semântico
- CSS responsivo
- JavaScript puro (sem frameworks, bundlers ou dependências de runtime)

## Executar localmente

Abra `index.html` num navegador moderno. Para evitar limitações locais, também pode usar um servidor estático simples (ex.: `python -m http.server`).

Esta base é um protótipo frontend. O perfil e as publicações de demonstração são guardados localmente no navegador (localStorage); não existe sincronização entre dispositivos. Autenticação segura, backend, IA e integrações ainda não são serviços reais.

## GitHub Pages

Os recursos do site usam caminhos relativos (`./styles.css`, `./app.js` e `./assets/estuda-mais-logo-original.svg`) para funcionar no endereço de projecto do GitHub Pages, incluindo repositórios publicados em subpastas. O ficheiro `.nojekyll` está presente na raiz.

## Estrutura
- `index.html`: interface inicial
- `styles.css`: estilos responsivos
- `app.js`: interações demonstrativas
- `plan.md`: direção do produto
- `TODO.md`: próximos passos
