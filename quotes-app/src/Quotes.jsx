
import { useState } from 'react'
import api_key from './data'
function Quotes() {
    const [data,setData] = useState(null)
    const [quote,setQuote] = useState("")
    const [author,setAuthor] = useState("")
    function fetchQuote(){
    const url=`https://api.api-ninjas.com/v1/quotes`
  
   fetch(url,{
    method:'GET',headers:{
                        'X-Api-Key': `${api_key}`

    }

   }).then(res=>res.json()).then(data=>{
    setData(data)
    console.log(data)
    displayinfo(data)
   })
    }
  function handleClick(){
    fetchQuote()
  }
  function displayinfo(data){
   setQuote(data[0].quote)
   setAuthor(data[0].author)
  }
  return (
    <div className='container'>
        <div className='quote-container'>
        <p className='quote'>{`${quote}`}</p>
        <p className='author'>{`-${author}`}</p>
        </div>
       
        <button onClick={handleClick}>next</button>
    </div>
  )
}

export default  Quotes
