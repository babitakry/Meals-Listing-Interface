
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');


  useEffect(() => {
    const fetchMeals = async () => {
      try{
        
      }catch(err){

      }finally{

      }
    }
  }, []);
  return (
    <>
      <h1 className='text-3xl bg-pink-400 py-3 text-white font-bold text-center' >Meal Listing Interface</h1>
      
    </>
  )
}

export default App
