import React from "react";
import { BookOpen, Globe, Calculator, Languages } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Home({ setCategoria, setNivel }) {

  const navigate = useNavigate();

  const [hidden, setHidden] = React.useState(true)

  const categoria = (e) => {
    setCategoria(e.currentTarget.value)

    setHidden(false)

    console.log(e.currentTarget.value, 'verificando categoria')
  }

  const nivel = ({ target }) => {
    setNivel(target.value)
    navigate("/quiz")

    console.log(target.value, 'verificando nivel')
  }

  return (
    <section className="max-w-4xl mx-auto p-6">
      <div className='text-center mb-8'>
        <h1 className='text-4xl font-bold text-gray-800 mb-2'>🎓 Aventura do Conhecimento</h1>
        <p> Escolha uma matéria e dificuldade para começar sua jornada!</p>
      </div>

      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

          <button
            value="matematica"
            className="relative h-30 bg-sky-500 p-6 rounded-xl text-white cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-lg text-xl font-bold text-center overflow-hidden z-10"
            onClick={(e) => categoria(e)}
          >
            <div className="absolute inset-0 flex items-center justify-center z-0 opacity-30">
              <Calculator size={100} />
            </div>
            <span className="relative z-10">Matemática</span>
          </button>


          <button
            className="relative h-30 bg-green-500 p-6 rounded-xl text-white cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-lg text-xl font-bold text-center overflow-hidden z-10"
            onClick={(e) => categoria(e)}
            value="geografia"
          >
            <div className="absolute inset-0 flex items-center justify-center z-0 opacity-30">
              <Globe size={100} />
            </div>
            <span className="relative z-10">Geografia</span>
          </button>

          <button
            className="relative h-30 bg-purple-700 p-6 rounded-xl text-white cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-lg text-xl font-bold text-center overflow-hidden z-10"
            onClick={(e) => categoria(e)}
            value="portugues"
          >
            <div className="absolute inset-0 flex items-center justify-center z-0 opacity-30">
              <BookOpen size={100} />
            </div>
            <span className="relative z-10">Português</span>
          </button>

          <button
            className="relative h-30 bg-orange-500 p-6 rounded-xl text-white cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-lg text-xl font-bold text-center overflow-hidden z-10"
            onClick={(e) => categoria(e)}
            value="ingles"
          >
            <div className="absolute inset-0 flex items-center justify-center z-0 opacity-30">
              <Languages size={100} />
            </div>
            <span className="relative z-10">Inglês</span>
          </button>
        </div>

        {!hidden &&
          <div className='bg-white rounded-xl p-6 shadow-lg'>
            <h2 className='text-2xl font-bold text-center mb-6 text-gray-800'> Escolha a Dificuldade</h2>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
              <button class="w-40 bg-green-600 cursor-pointer text-white p-4 rounded-lg font-semibold hover:opacity-80 transition-opacity" onClick={(e) => nivel(e)} value="facil" >Fácil</button>
              <button class="w-40 bg-yellow-500 cursor-pointer text-white p-4 rounded-lg font-semibold hover:opacity-80 transition-opacity" onClick={(e) => nivel(e)} value="medio" >Médio</button>
              <button class="w-40 bg-amber-600 cursor-pointer text-white p-4 rounded-lg font-semibold hover:opacity-80 transition-opacity " onClick={(e) => nivel(e)} value="dificil">Difícil</button>
              <button class="w-40 bg-red-700 cursor-pointer text-white p-4 rounded-lg font-semibold hover:opacity-80 transition-opacity" onClick={(e) => nivel(e)} value="super-dificil">Super Difícil</button>
            </div>
          </div>
        }
      </div>
    </section>
  );
}
