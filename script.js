/* 
-1 CREARE FUNZIONE PER FARE FETCH DA API
-2 CREARE UNA FUNZIONE CHE CICLI I RISULTATI RICEVENDO COME PARAMETRO L'ARRAY DI CANZONI
-3 CREARE UNA FUNZIONE CHE DATO UNA CANZONE COME PAREMETRO CREI LA CARD IN HTML  
*/

const searchBox=document.getElementById('searchResults')


function getSongs(){
    fetch('https://striveschool-api.herokuapp.com/api/deezer/search?q=oasis')
    .then(result=>result.json())
    .then(songs=>listSongs(songs.data))
    .catch(error=>console.log(error))
}

getSongs()


function listSongs(songs){
    for(song of songs){
        const card=cardSongs(song)
        console.log(card)
        searchBox.appendChild(card)
    }    
}

function cardSongs(song){
    const col=document.createElement('div')
    col.classList.add('col-3')

    const card=document.createElement('div')
    card.classList.add('card')
    col.appendChild(card)

    const img= document.createElement('img')
    img.classList.add('card-img-top')
    img.src=song.album.cover_medium
    card.appendChild(img)

    const cardBody=document.createElement('div')
    cardBody.classList.add('card-body','text-dark')
    card.appendChild(cardBody)

    const h5=document.createElement('h5')
    h5.classList.add('card-title')
    h5.innerText=song.title
    cardBody.appendChild(h5)

    const p=document.createElement('p','text-dark')
    p.classList.add('card-text')
    p.innerText=song.artist.name
    cardBody.appendChild(p)

    const a=document.createElement('a')
    a.classList.add('btn','btn-primary')
    a.innerText='Link'
    a.href=song.link
    cardBody.appendChild(a)

    return col
}