import './App.css'
import Counter from './counter';
import Batsman from './batsman';


function App() {
  function handleClick(){
    alert('I am Clicked')
  }


  function handleClick3(num){
      const newNub = num + 5;
      alert(newNub);
  }


  return (
    <>
      <h1>Get started</h1>  
      <Batsman></Batsman> 
      <Counter></Counter>

      <div>
        <button onClick={handleClick}>Click Me</button>
        <button onClick={() => handleClick3(12)}>Click Me 5</button>
      </div> 
    </>
  )
}

export default App
