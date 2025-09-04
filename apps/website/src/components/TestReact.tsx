import React, { useState, useEffect } from 'react';

const TestReact = () => {
  const [reactAvailable, setReactAvailable] = useState<boolean | null>(null);
  
  useEffect(() => {
    try {
      if (window.React) {
        console.log('React is available globally:', window.React.version);
        setReactAvailable(true);
      } else {
        console.log('React is NOT available globally');
        setReactAvailable(false);
      }
    } catch (error) {
      console.error('Error checking React:', error);
      setReactAvailable(false);
    }
  }, []);

  return (
    <div className="p-4 m-4 border rounded-lg bg-card text-card-foreground">
      <h2 className="text-lg font-medium">React Status Check</h2>
      {reactAvailable === null ? (
        <p>Checking React availability...</p>
      ) : reactAvailable ? (
        <div className="text-green-500">
          <p>React is available globally ✅</p>
          <p>Version: {window.React?.version || 'Unknown'}</p>
        </div>
      ) : (
        <p className="text-red-500">React is NOT available globally ❌</p>
      )}
      <div className="mt-2">
        <button 
          className="px-3 py-1 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
          onClick={() => {
            try {
              const testState = React.useState(true);
              alert('React useState works correctly!');
            } catch (error) {
              alert(`Error with React: ${error.message}`);
            }
          }}
        >
          Test useState
        </button>
      </div>
    </div>
  );
};

export default TestReact;