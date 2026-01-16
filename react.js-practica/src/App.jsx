import { useState } from 'react'
import './App.css'
import { AirBnb } from './airBnb'
import { imagenes } from './airBnb'
import { H1 } from './h1'


const cartsAirbnb = [
  {
    id: 0,
    place: "Cap Cana",
    rateAndBed: "1bed ★4.64",
    image: imagenes.capCana
  },
  {
    id: 1,
    place: "Higuey",
    rateAndBed: "2bed ★4.71",
    image: imagenes.higuey
  },
  {
    id: 2,
    place: "La Romana",
    rateAndBed: "1bed ★4.80",
    image: imagenes.laRomana
  },
  {
    id: 3,
    place: "Las Terrenas",
    rateAndBed: "1bed ★4.68",
    image: imagenes.lasTerrenas
  },
  {
    id: 4,
    place: "Santo Domingo",
    rateAndBed: "1bed ★4.60",
    image: imagenes.santoDomingo
  }
]




function App() {

  return (
    <div className='App'>
      <h1 className="titulo">View details of your dominicus trip</h1>
      <h2 className="subtitulo">Recently viewed</h2>
      <div className="cards-list">
        {cartsAirbnb.map(({ id, place, rateAndBed, image }) => (
          <AirBnb
            key={id}
            image={image}
            place={place}
            rateAndBed={rateAndBed}
          />
        ))}
      </div>
    </div>
  )
}

export default App
