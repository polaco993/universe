# MY UNIVERSE — Anthony Moriale Natale

Site pessoal desenvolvido com HTML, CSS e JavaScript puro.

## Como executar
1. Extraia o arquivo ZIP.
2. Abra a pasta `my_universe_anthony` no VS Code.
3. Abra `index.html` no navegador. Recomendado: extensão **Live Server** do VS Code.
4. Se usar Live Server, clique com o botão direito em `index.html` e escolha **Open with Live Server**.

## Estrutura
- `index.html`: estrutura e conteúdo do site.
- `css/style.css`: identidade visual, layout, responsividade e animações.
- `js/script.js`: filtros, modais, menu mobile, tema claro/escuro e animações ao rolar.
- `assets/curaconnect-logo.jpeg`: logo fornecida para a seção CuraConnect.

## Interações implementadas
- Menu responsivo.
- Alternância entre tema escuro e claro, com preferência salva no navegador.
- Filtro de categorias por grupo.
- Cards que abrem janelas modais com os detalhes.
- Animações de entrada ao rolar a página.
- Barra de progresso da rolagem.
- Fechamento de modal com botão, clique fora ou tecla Escape.

## Personalização
Os conteúdos das categorias ficam no objeto `categoryContent`, no início de `js/script.js`.
Para alterar textos ou listas, edite os dados desse objeto.
Para alterar cores e estilos, edite as variáveis no início de `css/style.css`.

## Observação
O site é um portfólio pessoal front-end. Ele não possui banco de dados nem servidor/back-end, pois o escopo solicitado foi HTML, CSS e JavaScript no navegador.
