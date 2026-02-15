import React ,{useState}from "react";
import "./style.css";
import Header from"./components/Header";
import Hero from"./components/Hero";
import Recipes from "./components/Recipes";
import RecipeDetail from "./components/RecipeDetail";
const App=()=>{
  const [selectedMeal, setSelectedMeal] = useState(null);
  const[meals,setMeals]=useState([]);
  const[hasSearched,setHasSearched]=useState(false);
  const[loading,setLoading]=useState(false);
  const handleSearch= async(query)=>{
    setHasSearched(true);
    setLoading(true);
    try{
      const res=await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
      );
      const data=await res.json();
      setMeals(data.meals||[]);
    }
    catch(error){
      console.error("error fetching recipes:",error);
      setMeals([]);
    }finally{
      setLoading(false);
    }
  };


  return (
    <div>
      <Header onSearch={handleSearch}/>
      { !hasSearched && (
      <>
      <Hero/>
      <Recipes type="popular"/>
      </>
      )}
      {hasSearched && (
        <Recipes type="search" meals={meals} loading={loading} onSelectMeal={setSelectedMeal}/>)}
        {selectedMeal && (
            <RecipeDetail
            meal={selectedMeal}
            onClose={() => setSelectedMeal(null)}
            />
        )}
  
    </div>
  );
}
export default App;
