
import { useEffect, useState } from 'react'
import './App.css'
import MealCard from './components/MealCard.jsx'
import ErrorMessage from './components/ErrorMessage.jsx'
import LoadingSpinner from './components/LoadingSpinner.jsx'
import SearchBar from './components/SearchBar.jsx'
import EmptyState from './components/EmptyState.jsx'

function App() {

  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');


  useEffect(() => {
    const fetchMeals = async () => {
      try {
        const response = await fetch('https://api.freeapi.app/api/v1/public/meals');
        // console.log("meal response", response)

        if (!response.ok) {
          throw new Error('Network response was not ok');
        }

        const result = await response.json();
        console.log("result data", result);

        if (result.success && result.data && result.data.data) {
          setMeals(result.data.data); 
        } else {
          throw new Error('Invalid data format received from API');
        }
      } catch (err) {
        setError(err.message); 
      } finally {
        setLoading(false); 
      }
    }
    fetchMeals();
  }, []);

  // FILTERING LOGIC
  // We create a new array containing only the meals whose name matches the search term.
  // We convert both to lowercase to make the search case-insensitive.
  const filteredMeals = meals.filter((meal) =>
    meal.strMeal.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50">
      <header className="bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-white text-center tracking-tight drop-shadow-md">
            Meal Listing Interface
          </h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {loading && <LoadingSpinner />}

        <ErrorMessage message={error} />

        {!loading && !error && (
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        )}

        {!loading && !error && filteredMeals.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredMeals.map((meal) => (
              <MealCard key={meal.idMeal} meal={meal} />
            ))}
          </div>
        )}

        {!loading && !error && filteredMeals.length === 0 && (
          <EmptyState />
        )}
      </main>
    </div>
  )
}

export default App

