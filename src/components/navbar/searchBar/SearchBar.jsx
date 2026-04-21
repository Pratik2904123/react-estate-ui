import { useState } from "react";
import "./searchBar.scss";
const types =["Buy","Rent"]


function SearchBar() {
  const [query , setQuery] =useState({
    type:"buy",
    location:"",
    minPrice:0,
    maxPrice:0,
  });
  
  const switchType = (val)=>{
    setQuery((prev) => ({ ...prev, type: val}))
  };

  return (
    <div className="searchBar">
      <div className="type">
        {types.map((type)=>(
        <button key={type} onClick = {() => switchType(type)}
        className={query.type ===type ? "active":""}>
          {type}</button>
        ))}
        
        

      </div>
      <form >
        <input type ="text" name="location"placeholder="City Location"/>
        <input 
        type ="number" 
        name="minprice" 
        min={0} 
        max={10000000}
        placeholder="Min price"
        />
        <input 
        type ="number" 
        name="maxprice"
        min={0} 
        max={10000000}
        placeholder="Max price"
        />
        <button>
          <img src="/search.png"alt=""/>
        </button>
        
      </form>
      <select>
        <option value="buy">Buy</option>
        <option value="rent">Rent</option>
      </select>
      <input type="text" placeholder="Search for a location..." />
      <button>Search</button>
    </div>
  );
}

export default SearchBar;