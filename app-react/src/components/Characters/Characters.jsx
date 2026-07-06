const fetchCharacters = async () => {
    const response = await fetch('https://rickandmortyapi.com/api/character');  
    return response.json();    
}

const charactersPromise = fetchCharacters();


const Characters = () => {
    const data = use
  return (
    <section>   
        <h1>Personajes</h1>
    </section>  
  )
}

export default Characters