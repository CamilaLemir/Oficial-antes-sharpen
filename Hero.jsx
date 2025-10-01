

import React, { useState } from 'react';
import { desafiosArray } from './Desafios.jsx'; 

function Hero() {
  
  const [desafioActual, setDesafioActual] = useState(() => {
    if (desafiosArray.length === 0) return "Cargando desafío..."; 
    
    const initialIndex = Math.floor(Math.random() * desafiosArray.length);
    return desafiosArray[initialIndex];
  });

  const generarDesafioAleatorio = () => {
  
    if (desafiosArray.length === 0) return; 

    let nuevoIndice;
    console.log("Boton corriendo");
  
    do {
      nuevoIndice = Math.floor(Math.random() * desafiosArray.length);
    } while (desafiosArray[nuevoIndice] === desafioActual);
    
    setDesafioActual(desafiosArray[nuevoIndice]);
  };
  return (
    <section className="flex flex-col items-center flex-grow p-8 justify-center">
      <div className="w-full max-w-4xl text-center mb-10">
        
        <h2 className="text-4xl md:text-5xl lg:text-7xl font-extrabold leading-tight mb-8">
          Desafío del día: 
          <br />
          <span style={{ color: 'var(--color-acento)' }}>{desafioActual}</span>
        </h2>
        
        <button 
          onClick={generarDesafioAleatorio}
          style={{ backgroundColor: 'var(--color-acento)', color: 'var(--color-texto)' }}
          className="px-10 py-4 rounded-xl text-xl font-bold hover:opacity-80 transition-opacity shadow-lg mt-4"
        >
          Generar Nuevo Desafío Aleatorio
        </button>
      </div>
    </section>
  );
}
export default Hero;