import React, { useState, useEffect } from 'react';

declare global {
  interface Window {
    React: typeof React;
  }
}

export const ReactCheck = () => {
  const [status, setStatus] = useState('Verificando React...');
  
  useEffect(() => {
    try {
      // Verificar si React está disponible globalmente
      if (window.React) {
        setStatus('React está disponible globalmente ✅');
      } else {
        setStatus('React NO está disponible globalmente ❌');
      }
    } catch (error) {
      setStatus(`Error al verificar React: ${error.message} ❌`);
    }
  }, []);
  
  return (
    <div className="p-4 m-4 border rounded-lg bg-card text-card-foreground">
      <h2 className="text-lg font-medium">Estado de React</h2>
      <p className={status.includes('✅') ? 'text-green-500' : 'text-red-500'}>
        {status}
      </p>
      <div className="mt-2">
        <button 
          className="px-3 py-1 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
          onClick={() => setStatus('React está funcionando correctamente ✅')}
        >
          Verificar funcionamiento
        </button>
      </div>
    </div>
  );
};

export default ReactCheck;