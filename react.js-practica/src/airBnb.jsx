import { useState } from 'react'

import capCana from './assets/cap-cana.jpg'
import higuey from './assets/higuey.jpg'
import laRomana from './assets/la-romana.jpg'
import lasTerrenas from './assets/las-terrenas.jpg'
import santoDomingo from './assets/santo-domingo.jpg'

export const imagenes = {
    capCana,
    higuey,
    laRomana,
    lasTerrenas,
    santoDomingo
};

export function AirBnb ({ image, place, rateAndBed}) {
  const [reservado, setReservado] = useState(false)

  const handleReservar = () => {
    setReservado(!reservado)
  }

    return (
        <>
      <div className='container'>
        <article>
            <div className="div-carts">
              <img src={image} alt={`Foto de ${place}`} />
            <p>{place}<span>{rateAndBed}</span></p>
            <button onClick={handleReservar} 
              className={
                reservado ?
                "botonReservado"
                : "botonReservaYa"
              }>
                {reservado ? "Reservado" : "¡Reserva Ya!"}
            </button>
            </div>
        </article>
      </div>
    </>
    )
}