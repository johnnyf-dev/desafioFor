📘 Projeto Agenda de Contatos
✨ Sobre o Projeto
    Este projeto é uma Agenda de Contatos com busca e autocomplete.
    Ele foi desenvolvido com foco em simplicidade, responsividade e boas práticas.
A ideia é oferecer uma experiência fluida, com destaque visual e lógica clara.

🚀 Deploy
    👉 Link do Projeto Rodando: []

🛠️ Tecnologias Utilizadas
   🖥️ HTML5 → Estrutura da página

   🎨 CSS3 → Estilos, responsividade e design mobile first

   ⚙️ JavaScript (ES6) → Lógica de busca e autocomplete

📌 Principais Recursos de JavaScript
   No desenvolvimento foram aplicados recursos modernos e essenciais da linguagem:

      🔄 Eventos (addEventListener) → para capturar a digitação do usuário e cliques no botão.

      🧮 Loops (for) → para percorrer o array de contatos e realizar a busca.

      🧩 Métodos de Array (filter, forEach) → para filtrar e renderizar sugestões dinamicamente.

      ✨ Manipulação do DOM (document.querySelector, createElement, appendChild) → para atualizar o conteúdo da página em tempo real.

      🎯 Interpolação de Strings → para montar mensagens de resultado de forma clara e legível.

      ⚡ Funções e Escopo → organização da lógica em funções reutilizáveis e bem definidas.

      Esses recursos garantem um código limpo, eficiente e fácil de manter.

📂 Estrutura de Arquivos
   index.html → Estrutura principal da aplicação

   styles.css → Estilos visuais e responsividade

   scripts.js → Lógica de busca e autocomplete

🔄 Fluxograma da Lógica

📑 index.html

↓ Carregamento da página
   → Renderiza input, botão, parágrafo e div de sugestões
   → Usuário digita → dispara evento 'input'
   → Usuário clica no botão → chama função cliqueBotao()

⚙️ scripts.js

↓ Definição do array de contatos
   → Evento 'input' no campo de busca
       → Filtra contatos que contêm o texto digitado
       → Mostra sugestões centralizadas com borda branca
       → Usuário clica na sugestão → preenche input
   → Botão "Procurar Contato" → função cliqueBotao()
       → Loop for percorre array
           → Se encontrar → mostra "Encontrei o nome"
           → Se não encontrar → mostra "Nome não encontrado"

🎨 styles.css

↓ Define estilo base (fundo azul clarinho, fonte Comic Neue)
   → Remove sublinhado de links/botões
   → Configura botão com efeito 3D e cursor de mãozinha
   → Estiliza caixa de sugestões centralizada com borda branca
   → Responsividade mobile first

👨‍💻 Autor
Assinatura ASCII:

      ██╗      ███████╗      ██████╗ 
      ██║      ██╔════╝      ██╔══██╗
      ██║      █████╗        ██║  ██║
 ██   ██║      ██╔══╝        ██║  ██║
 ╚█████╔╝      ██║           ██████╔╝
  ╚════╝       ╚═╝           ╚═════╝ 

Johnny F. Dev