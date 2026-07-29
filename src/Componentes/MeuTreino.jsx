import React from 'react';

function MeuTreino({ listaTreino, aoRemover }) {
  return (
    <div style={{ 
      backgroundColor: '#ffffff', 
      padding: '20px', 
      borderRadius: '8px', 
      border: '1px solid #cbd5e1',
      boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
      color: '#0f172a'
    }}>
      <h2 style={{ fontSize: '1.25rem', marginTop: 0, color: '#0f172a' }}>
         O Meu Treino ({listaTreino.length})
      </h2>
      
      {listaTreino.length === 0 ? (
        <p style={{ color: '#64748b', fontSize: '0.95em' }}>
          Ainda não adicionou nenhum exercício ao seu treino.
        </p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {listaTreino.map((item, index) => (
            <li 
              key={index} 
              style={{
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                padding: '10px 0',
                borderBottom: '1px solid #e2e8f0',
                color: '#1e293b'
              }}
            >
              <span><strong>{item.nome}</strong> <small style={{ color: '#64748b' }}>({item.musculo})</small></span>
              <button 
                onClick={() => aoRemover(index)}
                style={{
                  backgroundColor: '#ef4444',
                  color: 'white',
                  border: 'none',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '0.8em'
                }}
              >
                Remover
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default MeuTreino;