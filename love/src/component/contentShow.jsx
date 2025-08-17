import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

function ConentShow() {

  const [info, setInfo] = useState()
  const location = useLocation()

  useEffect(() => {
    const dataFetch = async () => {
      try{

        const query = new URLSearchParams(location.search)
        const id = query.get('id')

        const fetch = await axios.get(`http://localhost:3000/love/${id}`);
        
        setInfo(fetch.data)

      } catch(error){
        console.log(error)
      }
    }

    dataFetch();
  }, [location.search])

  console.log(info)

 return (
  <div className='infoShow'>
    {info ? (
      <div className="data" key={info.id}>
        <b>ARTICLE TITLE: {info.title}</b>
        <p>{info.content}</p>
        <b>writer: {info.author}</b>
        <b>Book/Article: {info.book} </b>
      </div>
    ) : (
      <div className="data">
        no information
      </div>
    )}
  </div>
);

}

export default ConentShow;