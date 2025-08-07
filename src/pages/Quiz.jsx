import React from "react";
import { Trophy, Star, BookOpen, Globe, Calculator, Languages, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function Quiz({ data, nivel, categoria }) {

  const navigate = useNavigate();

  const [perguntas, setPerguntas] = React.useState([]);
  const [pontos, setPontos] = React.useState(0)
  const [vidas, setVidas] = React.useState(3)
  const [sequencia, setSequencia] = React.useState(1)
  const [selecionado, setSelecionado] = React.useState(null);
  const [quizInicial, setQuizInicial] = React.useState(0);
  const [sequenciaAcerto, setSequenciaAcerto] = React.useState(0)


  const shufflePerguntas = (quantidade) => {

    const dataCateg = data[categoria]
    const todasPerguntas = dataCateg[nivel]


    const copia = [...todasPerguntas]

    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia.slice(0, quantidade);
  };
  React.useEffect(() => {
    const perguntasAleatorias = shufflePerguntas(5);
    setPerguntas(perguntasAleatorias);

  }, []);


  const handleClick = ({ target }, index) => {

    const value = target.value
    const pergunta = perguntas[quizInicial]
    const icorreto = pergunta.correct

    setSelecionado(index)


    if (pergunta.options[icorreto] === value) {
      setPontos(pontos + pergunta.points)
      setSequenciaAcerto(sequenciaAcerto + 1)
      console.log('valor correto')
    } else if (pergunta.options[icorreto] !== value && vidas > 0) {
      setVidas(vidas - 1)
      setSequenciaAcerto(0)
      console.log("valor errado")
    }

    setTimeout(() => {
      proximaPergunta(); selecionado(null)
    }, 2000)

  }

  const proximaPergunta = () => {
    setQuizInicial(quizInicial + 1)

    if (sequencia === 5 || vidas === 0) {
      navigate("/")
    }

    const novaSequencia = sequencia < 5 && sequencia + 1

    setSequencia(novaSequencia)

    setSelecionado(null)
  }

  return (
    <section className='max-w-4xl mx-auto p-6'>
      <div className="bg-white rounded-xl p-4 shadow-lg mb-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Trophy className="text-yellow-500" size={24} />
              <span className="font-bold text-lg">{pontos} pontos</span>
            </div>
            <div className="flex items-center space-x-2">
              <Star className="text-blue-500" size={24} />
              <span className="font-bold text-lg">{sequenciaAcerto} sequência</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {[...Array(3)].map((_,index) => (
              <Heart
                key={index}
                size={24}
                className={index < vidas ? 'text-red-500 fill-current' : 'text-gray-300'}
              />
            ))}
          </div>
        </div>
        <div className="mt-4">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Pergunta {quizInicial + 1 } de 5</span>
            <span>{categoria} - {nivel}</span>
          </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((quizInicial + 1) / 5) * 100}%` }}
          />
        </div>
        </div>
      </div>

      <div className='bg-white rounded-xl p-6 shadow-lg'>
        <div>
          {perguntas.length > 0 && <p className='text-2xl font-bold text-center mb-6 text-gray-800'> {
            perguntas[quizInicial].question
          }</p>}
        </div>
        <div className=' grid grid-cols-1 md:grid-cols-2 gap-4'>
          {perguntas.length > 0 &&
            perguntas[quizInicial].options.map((option, index) => (
              <button onClick={(e) => handleClick(e, index)}
                value={option}
                disabled={selecionado !== null}
                className={`p-4 rounded-lg text-left transition-all duration-300 transform hover:scale-105 ${selecionado === null
                  ? 'bg-gray-100 hover:bg-gray-200 border-2 border-gray-300'
                  : selecionado === index
                    ? index === perguntas[quizInicial].correct
                      ? 'bg-green-500 text-white border-2 border-green-600'
                      : 'bg-red-500 text-white border-2 border-red-600'
                    : index === perguntas[quizInicial].correct
                      ? 'bg-green-500 text-white border-2 border-green-600'
                      : 'bg-gray-100 border-2 border-gray-300'
                  }`}>{option}</button>
            ))
          }
        </div>
      </div>

      <div className='mt-6 text-center'>
        <button className='px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors' onClick={() => navigate('/')}>Escolhar uma nova materia</button>
      </div>
    </section>
  );
}

export default Quiz;
