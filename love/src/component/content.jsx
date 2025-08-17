import React, { useState, useEffect } from 'react';
import { FaAnglesRight } from "react-icons/fa6";
import axios from "axios";
import { useNavigate } from 'react-router';


function Content({ passInfo }) {
    const [info, setInfo] = useState([]);
    const [loading, setLoading] = useState(false);
    const [ error, serError] = useState('');
    const navigate = useNavigate()


    useEffect(() => {
        const fetchInfo = async () => {
            const abort = new AbortController()

            try {
                setLoading(true);
                const signal = abort.signal;

                const response = await axios.get("http://localhost:3000/love", {signal});
                setInfo(response.data);

                setTimeout(() => {
                    abort.abort()
                }, 5000);
            } catch (error) {
                error.name === 'AxiosError'? 
                    serError(`Error occur code: ${error.code} <br> message: ${error.message} check your network`)
                    : console.error(error);
            } finally {
                abort.abort()
                setLoading(false);
            }
        };

        fetchInfo();
    }, []);

    if (loading) {
        return <p className="loading">Page is loading info...</p>;
    }
    if(error){
        return <p className="loading">{error}</p>;
    }

    // Check if passInfo is a valid object with a key
    const isSearched = passInfo && passInfo.key;
    console.log(isSearched)

    return (
        <div>
            <div className="cards">
                {isSearched ? (
                    <div className="card" onClick={navigate("/content-info")} key={passInfo.key}>
                        <span className="title">Article title: {passInfo.title}</span>
                        <p className="content">{passInfo.content}</p>
                        <span className="author"><FaAnglesRight /> {passInfo.author}</span>
                    </div>
                ) : (
                    info.map(card => (
                        <div className="card" onClick={() =>{navigate(`/content-info?id=${card.id}`)}} key={card.key}>
                            <span className="title">Article title: {card.title}</span>
                            <p className="content">{card.content}</p>
                            <span className="author"><FaAnglesRight /> {card.author}</span>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Content;
