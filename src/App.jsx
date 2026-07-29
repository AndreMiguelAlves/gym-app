import React, { useState, useEffect } from 'react';
import Header from './componentes/Header';
import ExercicioCard from './componentes/ExercicioCard';
import MeuTreino from './componentes/MeuTreino';
import dadosExercicios from './exercicios.json';

function App() {
  const [exercicios, setExercicios] = useState([]);
  const [filtroMusculo, setFiltroMusculo] = useState('Todos');
  const [meuTreino, setMeuTreino] = useState([]);

  useEffect(() => {
    setExercicios(dadosExercicios);
  }, []);

  const adicionarAoTreino = (exercicio) => {
    setMeuTreino([...meuTreino, exercicio]);
  };

  const removerDoTreino = (posicao) => {
    const novoTreino = meuTreino.filter((_, index) => index !== posicao);
    setMeuTreino(novoTreino);
  };

  const exerciciosFiltrados = filtroMusculo === 'Todos'
    ? exercicios
    : exercicios.filter(ex => ex.musculo === filtroMusculo);

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <Header />

      <main style={{ marginTop: '20px', display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        <div>
          <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {['Todos', 'Peito', 'Costas', 'Pernas', 'Braços'].map(musculo => (
              <button
                key={musculo}
                onClick={() => setFiltroMusculo(musculo)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '20px',
                  border: 'none',
                  cursor: 'pointer',
                  backgroundColor: filtroMusculo === musculo ? '#2563eb' : '#e2e8f0',
                  color: filtroMusculo === musculo ? 'white' : '#334155',
                  fontWeight: 'bold'
                }}
              >
                {musculo}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '15px' }}>
            {exerciciosFiltrados.map(ex => (
              <ExercicioCard 
                key={ex.id} 
                exercicio={ex} 
                aoAdicionar={adicionarAoTreino} 
              />
            ))}
          </div>
        </div>

        <div>
          <MeuTreino listaTreino={meuTreino} aoRemover={removerDoTreino} />
        </div>
      </main>
    </div>
  );
}

export default App;