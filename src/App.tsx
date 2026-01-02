import { useState, useEffect } from 'react'
import './App.css'

function App() {
  
  const[Number1, setNumber1] = useState('');
  const[Number2, setNumber2] = useState('');
  const[result, setResult] = useState(0);

  useEffect(() => {
    console.log('Result:', result);
  }, [result]);

  function addNumber() {
    setResult(Number(Number1) + Number(Number2));
  }

  function subscrateNumber(){
    setResult(Number( Number1) - Number( Number2));
  }

  function multipleNumber(){
    setResult(Number( Number1) * Number( Number2));
  }

  function divideNumber(){
    setResult(Number( Number1) / Number ( Number2));
  }

  function resetNumbers(){
    setNumber2('');
    setNumber1('');
    setResult(0);
  }

  return (
    <>
    <div>
      <h1>Welcome to calculater</h1>
    </div>

    <div className='card'>

      <input 
      value={Number1}
      className='input-number' 
      type="number" 
      onChange={(e)=> setNumber1(e.target.value)}
      placeholder='Enter number to calculate' />

      <input 
      value={Number2}
      className='input-number' 
      type="number" 
      onChange = {(e) => setNumber2(e.target.value)}
      placeholder='Enter number to calculate' />

    </div>
    

    <div className='card'>
      <button onClick={addNumber}>Add +</button>
      <button onClick={subscrateNumber}>subscrate -</button>
      <button onClick={multipleNumber}>Multiply *</button>
      <button onClick={divideNumber}>Divide /</button>
      <button onClick={resetNumbers}>Reset</button>
      <h2>Result: {result}</h2>
    </div>
      
    </>
  )
}

export default App


