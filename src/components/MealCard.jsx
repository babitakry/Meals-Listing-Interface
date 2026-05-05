import React from 'react';

function MealCard({ meal }) {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    if (ingredient && ingredient.trim() !== '') {
      ingredients.push(ingredient);
    }
  }

  return (
    <div className="bg-gradient-to-br from-white to-pink-50/40 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-pink-200/50 transition-all duration-300 transform hover:-translate-y-2 border border-pink-100/50 group">
      <div className="relative h-56 overflow-hidden">
        <img 
          src={meal.strMealThumb} 
          alt={meal.strMeal} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
        <div className="absolute top-0 right-0 bg-gradient-to-r from-pink-500 to-rose-500 text-white px-4 py-1.5 m-3 rounded-full text-xs font-bold shadow-lg transform group-hover:scale-105 transition-transform duration-300">
          {meal.strCategory}
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-700 mb-2 truncate" title={meal.strMeal}>
          {meal.strMeal}
        </h3>
        
        <div className="flex items-center text-gray-500 text-sm mb-4 font-medium">
          <svg className="w-4 h-4 mr-1.5 text-rose-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path></svg>
          <span>{meal.strArea} Origin</span>
        </div>

        {meal.strTags && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {meal.strTags.split(',').map((tag, index) => (
              <span key={index} className="px-2.5 py-1 bg-gradient-to-r from-pink-50 to-rose-50 text-rose-600 rounded-lg text-xs font-semibold border border-rose-100 shadow-sm">
                #{tag.trim()}
              </span>
            ))}
          </div>
        )}

        {meal.strInstructions && (
          <p className="text-gray-500 text-sm mb-4 line-clamp-3" title={meal.strInstructions}>
            {meal.strInstructions}
          </p>
        )}

        {ingredients.length > 0 && (
          <div className="mb-4">
            <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Ingredients</h4>
            <div className="flex flex-wrap gap-2">
              {ingredients.slice(0, 4).map((ingredient, index) => (
                <span key={index} className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium border border-gray-200">
                  {ingredient}
                </span>
              ))}
              {ingredients.length > 4 && (
                <span className="px-2.5 py-1 bg-gray-50 text-gray-500 rounded-lg text-xs font-medium border border-gray-200">
                  +{ingredients.length - 4} more
                </span>
              )}
            </div>
          </div>
        )}
        
        <div className="flex gap-3 mt-5">
          {meal.strYoutube && (
            <a 
              href={meal.strYoutube}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center px-3 py-2.5 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold rounded-xl hover:from-pink-600 hover:to-rose-600 transition-all duration-300 text-sm shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              <svg className="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path></svg>
              Watch
            </a>
          )}
          
          {meal.strSource && (
            <a 
              href={meal.strSource}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center px-3 py-2.5 bg-white text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-300 text-sm border border-gray-200 shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
            >
              <svg className="w-4 h-4 mr-1.5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
              Source
            </a>
          )}

          {!meal.strYoutube && !meal.strSource && (
            <div className="h-9"></div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MealCard;
