import { useState, useEffect} from 'react'

function Component() {
    const [personajes, setPersonajes] = useState([])
    
      
      useEffect(()=>{
        fetch("https://dragonball-api.com/api/characters")
        .then(res => res.json())
        .then(data => setPersonajes(data.items), [])
        
      })
  
  
  
  
  
    return (
      <>
        
        {personajes.map((personaje) =>(
          <div key = {personaje.id}>
            <h2>{personaje.name}</h2>
            <p>Ki: {personaje.ki}</p>
            <p>Descripcion: {personaje.description}</p>
            <p>Genero: {personaje.gender}</p>
            <div className='imagen'>
                <img src={personaje.image} alt="imagen" />
            </div>
          </div>
        ))}
  
      </>
    )
  }
  
  export default Component
  