function App() {
  console.log('App component is rendering!')
  
  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: 'white', 
      minHeight: '100vh',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ color: 'black', fontSize: '24px', marginBottom: '20px' }}>
        🎉 Plugin is Working!
      </h1>
      <p style={{ color: 'gray', marginBottom: '20px' }}>
        If you can see this, React is working correctly.
      </p>
      
      <button 
        onClick={() => alert('Button clicked! React is working!')}
        style={{ 
          padding: '10px 20px', 
          backgroundColor: '#3b82f6', 
          color: 'white', 
          border: 'none', 
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        Test Button
      </button>
      
      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f3f4f6', borderRadius: '5px' }}>
        <h3>Debug Info:</h3>
        <p>React is working: Yes</p>
        <p>Time: {new Date().toLocaleTimeString()}</p>
      </div>
    </div>
  )
}

export default App
