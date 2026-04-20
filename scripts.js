/* FLUXOGRAMA DE DADOS
↓ Definição do array de contatos
   → Evento 'input' no campo de busca
       → Filtra contatos que contêm o texto digitado
       → Mostra sugestões na div centralizada
       → Usuário clica na sugestão → preenche input
   → Botão "Procurar Contato" → função cliqueBotao()
       → Loop for percorre array
           → Se encontrar → mostra "Encontrei o nome"
           → Se não encontrar → mostra "Nome não encontrado" */


// Seleciona elementos da página
        let p = document.querySelector('p')
        let input = document.getElementById('search')
        let suggestionsBox = document.getElementById('suggestions')

        // Array de contatos
        const contats = [
  {name: 'Rodofo', number: '(019) 9343-9343'},
  {name: 'Aline', number: '(019) 9343-9343'},
  {name: 'Johnny', number: '(019) 9343-9343'},
  {name: 'Daiane', number: '(019) 9343-9343'},
  {name: 'Maria', number: '(019) 9343-9343'},
  {name: 'Flavio', number: '(019) 9343-9343'},
  {name: 'Pedro', number: '(019) 9343-9343'},
  {name: 'Joaquiam', number: '(019) 9343-9343'},
  {name: 'Lucas', number: '(019) 9343-9343'},
  {name: 'João', number: '(019) 9343-9343'},
  {name: 'Cleitinho', number: '(019) 9343-9343'},
  {name: 'Carla', number: '(011) 9123-4567'},
  {name: 'Bruno', number: '(021) 9987-6543'},
  {name: 'Fernanda', number: '(031) 9345-1122'},
  {name: 'Ricardo', number: '(041) 9456-2233'},
  {name: 'Patrícia', number: '(051) 9567-3344'},
  {name: 'André', number: '(061) 9678-4455'},
  {name: 'Juliana', number: '(071) 9789-5566'},
  {name: 'Marcelo', number: '(081) 9890-6677'},
  {name: 'Camila', number: '(091) 9901-7788'},
  {name: 'Tiago', number: '(011) 9012-8899'},
  {name: 'Sofia', number: '(021) 9123-9900'},
  {name: 'Eduardo', number: '(031) 9234-0011'},
  {name: 'Beatriz', number: '(041) 9345-1122'},
  {name: 'Felipe', number: '(051) 9456-2233'},
  {name: 'Isabela', number: '(061) 9567-3344'},
  {name: 'Gustavo', number: '(071) 9678-4455'},
  {name: 'Larissa', number: '(081) 9789-5566'},
  {name: 'Diego', number: '(091) 9890-6677'},
  {name: 'Renata', number: '(011) 9901-7788'},
  {name: 'Maurício', number: '(021) 9012-8899'},
  {name: 'Tatiane', number: '(031) 9123-9900'},
  {name: 'Leonardo', number: '(041) 9234-0011'},
  {name: 'Vanessa', number: '(051) 9345-1122'},
  {name: 'Rodrigo', number: '(061) 9456-2233'},
  {name: 'Paula', number: '(071) 9567-3344'},
  {name: 'Alexandre', number: '(081) 9678-4455'},
  {name: 'Caroline', number: '(091) 9789-5566'},
  {name: 'Daniel', number: '(011) 9890-6677'},
  {name: 'Mariana', number: '(021) 9901-7788'},
  {name: 'Fábio', number: '(031) 9012-8899'},
  {name: 'Priscila', number: '(041) 9123-9900'},
  {name: 'Henrique', number: '(051) 9234-0011'},
  {name: 'Débora', number: '(061) 9345-1122'},
  {name: 'Samuel', number: '(071) 9456-2233'},
  {name: 'Natália', number: '(081) 9567-3344'},
  {name: 'Otávio', number: '(091) 9678-4455'},
  {name: 'Cláudia', number: '(011) 9789-5566'},
  {name: 'Vitor', number: '(021) 9890-6677'},
  {name: 'Elaine', number: '(031) 9901-7788'},
  {name: 'Caio', number: '(041) 9012-8899'},
  {name: 'Simone', number: '(051) 9123-9900'},
  {name: 'Hugo', number: '(061) 9234-0011'},
  {name: 'Cristina', number: '(071) 9345-1122'},
  {name: 'Rafael', number: '(081) 9456-2233'},
  {name: 'Patrícia', number: '(091) 9567-3344'},
  {name: 'Douglas', number: '(011) 9678-4455'},
  {name: 'Michele', number: '(021) 9789-5566'},
  {name: 'Sérgio', number: '(031) 9890-6677'},
  {name: 'Luciana', number: '(041) 9901-7788'},
  {name: 'Carlos', number: '(051) 9012-8899'},
  {name: 'Helena', number: '(061) 9123-9900'},
  {name: 'Mateus', number: '(071) 9234-0011'},
  {name: 'Patrícia', number: '(081) 9345-1122'},
  {name: 'Fernando', number: '(091) 9456-2233'},
  {name: 'Isabel', number: '(011) 9567-3344'},
  {name: 'Joana', number: '(021) 9678-4455'},
  {name: 'Cristiano', number: '(031) 9789-5566'},
  {name: 'Rafaela', number: '(041) 9890-6677'},
  {name: 'Gabriel', number: '(051) 9901-7788'},
  {name: 'Adriana', number: '(061) 9012-8899'},
  {name: 'Marcela', number: '(071) 9123-9900'},
  {name: 'Paulo', number: '(081) 9234-0011'},
  {name: 'Tatiana', number: '(091) 9345-1122'},
  {name: 'João Pedro', number: '(011) 9456-2233'},
  {name: 'Silvia', number: '(021) 9567-3344'},
  {name: 'Roberto', number: '(031) 9678-4455'},
  {name: 'Cristiane', number: '(041) 9789-5566'},
  {name: 'Marcos', number: '(051) 9890-6677'},
  {name: 'Letícia', number: '(061) 9901-7788'},
  {name: 'Thiago', number: '(071) 9012-8899'},
  {name: 'Ela', number: '(081) 9123-9900'},
  {name: 'Jonas', number: '(091) 9234-0011'},
  {name: 'Raquel', number: '(011) 9345-1122'},
  {name: 'Murilo', number: '(021) 9456-2233'},
  {name: 'Patrícia', number: '(031) 9567-3344'},
  {name: 'Vinícius', number: '(041) 9678-4455'},
  {name: 'Tatiane', number: '(051) 9789-5566'},
  {name: 'Cristina', number: '(061) 9890-6677'},
  {name: 'Anderson', number: '(071) 9901-7788'},
  {name: 'Marta', number: '(081) 9012-8899'},
  {name: 'Igor', number: '(091) 9123-9900'},
  {name: 'Patrícia', number: '(011) 9234-0011'},
  {name: 'Renan', number: '(021) 9345-1122'},
  {name: 'Tatiana', number: '(031) 9456-2233'},
  {name: 'Cristiano', number: '(041) 9567-3344'},
  {name: 'Julio', number: '(051) 9678-4455'},
  {name: 'Patrícia', number: '(061) 9789-5566'},
  {name: 'Alan', number: '(071) 9890-465454'}
    ]

        // Função chamada ao clicar no botão
        function cliqueBotao (){
            let resultado = "Nome não encontrado, tente novamente." // valor padrão

            // Loop for para percorrer todos os contatos
            for (let i = 0; i < contats.length; i++) {
                if (input.value === contats[i].name) {
                    console.log("encontrei o nome:", contats[i].name)
                    resultado = "Encontrei o nome: " + contats[i].name +"  -  " +"Número do telefone: " +contats[i].number
                    break // sai do loop assim que encontrar
                }
            }

            console.log(input.value) 
            console.log(resultado)
            p.textContent = resultado // mostra no <p>
        }  

        // Evento de digitação para autocomplete
        input.addEventListener('input', () => {
            const query = input.value.toLowerCase() // texto digitado transformando tudo em minusculo
            suggestionsBox.innerHTML = '' // limpa sugestões anteriores

            if (query.length === 0) return // se vazio, não mostra nada

            // Filtra contatos que contêm o texto digitado
            const matches = contats.filter(c => c.name.toLowerCase().includes(query))

            // Para cada contato encontrado, cria uma sugestão
            matches.forEach(c => {
                const div = document.createElement('div')

                // Destaca em negrito a parte digitada
                const nameLower = c.name.toLowerCase()
                const startIndex = nameLower.indexOf(query)
                if (startIndex !== -1) {
                    const before = c.name.substring(0, startIndex)
                    const match = c.name.substring(startIndex, startIndex + query.length)
                    const after = c.name.substring(startIndex + query.length)
                    div.innerHTML = before + "<b>" + match + "</b>" + after
                } else {
                    div.textContent = c.name
                }

                // Ao clicar na sugestão, preenche o input
                div.onclick = () => {
                    input.value = c.name
                    suggestionsBox.innerHTML = ''
                    console.log("Contato selecionado:", c.name, c.number)
                }
                suggestionsBox.appendChild(div)
            })
        })
/* 
      ██╗      ███████╗      ██████╗ 
      ██║      ██╔════╝      ██╔══██╗
      ██║      █████╗        ██║  ██║
 ██   ██║      ██╔══╝        ██║  ██║
 ╚█████╔╝      ██║           ██████╔╝
  ╚════╝       ╚═╝           ╚═════╝ 

Johnny F. Dev
 */