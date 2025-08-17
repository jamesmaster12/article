import React, {useState, useEffect} from 'react'
import Header from './component/header'
import Search from './component/search'
import Content from './component/content'

function App() {
  const [searched, setSearched] = useState([])
  const [searchText, setSearchText] = useState([])

  useEffect(() => {

    setSearchText(searched)

  }, [searched])

  return (
    <div className='love_app'>
      <Header/>
      <Search searched={setSearched}/>
      <Content passInfo={searchText}/>
    </div>
  )
}

export default App