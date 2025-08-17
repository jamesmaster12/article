import React, {useState, useEffect} from 'react'
import axios from "axios"

function Search({searched}) {

  const [search, setSearch] = useState("")
  // const [searchText, setSearchText] = useState([])

  useEffect(() =>{

    const search_info = async () =>{
      try{
        if(!search.trim().length > 0) return (
         searched(undefined)
        );

        const url = `http://localhost:3000/love/${search}`
        const response = await axios.get(url)

        if (response.data && Object.keys(response.data).length > 0) {
          searched(response.data);
        } else {
          searched(null); // Mark as not found
        }
        // setSearchText(response.data)/

        // searched(response.data)

      }catch(error){
         searched({'error' : error.message})
      }
    }

    search_info()
  }, [search])

  // console.log(searchText)

  return (
    <div className='search'>
        <span>search article</span>
        <input type="search" name="" id="" className="search_val" onChange={(e) => setSearch(e.target.value)}/>
    </div>
  )
}

export default Search

// Endpoints:
// http://localhost:3000/love