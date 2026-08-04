const username = process.argv[2] // process.argv[] é um "CLI" de terminal, basicamente serve para darmos argumento no terminal quando for executar algo. exemplo: nodemon app.js Yzk157.

function formatEvent(event) {
    const eventType = event.type
    const repoName = event.repo.name

    switch (eventType) {
        case 'PushEvent':
            return `Pushed to ${repoName}`
        case 'WatchEvent':
            return `Starred ${repoName}`
        case 'ForkEvent':
            return `Forked ${repoName}`
        default:
            return eventType
    }
}

// função de buscar events da API seguida do nome do Usuario.
async function fetchEvents(username) {
    try{ // try (tentar)
        // response aguarda a busca na API
        // ${username} é o que está definido lá na varivael, a variavel é um process.argv[2] já selecionando o indice 2.
        const response = await fetch(`https://api.github.com/users/${username}/events`);

        // se a resposta for diferente do status "ok"
        // retorna um erro da qual a requisição HTTP não pode ser feita
        if(!response.ok){
            throw new Error(`HTTP error request! Status: ${response.status}`)
        }
        // caso contrario
        // data aguarda a requisição de response e auto-incrementa JSON.
        const data = await response.json();

        data.forEach((event) => {
            console.log(formatEvent(event))
        })
    }catch(error){ // caso a requisição na API der erro, exibimos o erro.
        console.error('fetch failed: ', error)
    }
}
fetchEvents(username) // chamamos a função (o argumento vamos passar no terminal pois username é uma CLI process.argv[])