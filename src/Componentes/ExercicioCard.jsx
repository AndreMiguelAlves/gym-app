import React from 'react';

function ExercicioCard({ exercicio, aoAdicionar }) {
  return (
    <div style={{
      border: '1px solid #e2e8f0',
      borderRadius: '8px',
      padding: '16px',
      backgroundColor: '#ffffff',
      color: '#0f172a', // Cor do texto escura para contraste
      boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    }}>
      <h3 style={{ margin: '0 0 10px 0', color: '#1e293b' }}>{exercicio.nome}</h3>
      <p style={{ margin: '4px 0', color: '#334155' }}><strong>Músculo:</strong> {exercicio.musculo}</p>
      <p style={{ margin: '4px 0', color: '#334155' }}><strong>Equipamento:</strong> {exercicio.equipamento}</p>
      <p style={{ fontSize: '0.9em', color: '#64748b', marginTop: '8px' }}>{exercicio.instrucoes}</p>
      
      <button 
        onClick={() => aoAdicionar(exercicio)}
        style={{
          backgroundColor: '#2563eb',
          color: 'white',
          border: 'none',
          padding: '10px 12px',
          borderRadius: '6px',
          cursor: 'pointer',
          marginTop: '12px',
          fontWeight: 'bold'
        }}
      >
        + Adicionar ao Treino
      </button>
    </div>
  );
}

export default ExercicioCard;