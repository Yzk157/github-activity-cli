const username = process.argv[2]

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


async function fetchEvents(username) {
    try{ 
       
        const response = await fetch(`https://api.github.com/users/${username}/events`);
        
        if(!response.ok){
            throw new Error(`HTTP error request! Status: ${response.status}`)
        }

        const data = await response.json();

        data.forEach((event) => {
            console.log(formatEvent(event))
        })
    }catch(error){ 
        console.error('fetch failed: ', error)
    }
}
fetchEvents(username)
