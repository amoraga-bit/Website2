import {use} from 'react';
const fetchCharacters = async () => {
    const response = await fetch('https://rickandmortyapi.com/api/character');  
    return response.json();    
}

const charactersPromise = fetchCharacters();


const Characters = () => {
    const data = use(charactersPromise)
    console.log(data)
  return (
    <section>   
        {data.results.map((character) => (  
            <h2 key={character.id}>{character.name}</h2>            
        ))}

    </section>  
  )
}

export default Characters