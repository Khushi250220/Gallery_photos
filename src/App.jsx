import { useEffect, useState } from 'react'
import axios from 'axios';
import './App.css'

function App() {
  const [userdata, setUserdata] = useState([])
  const[index,setIndex] = useState(1);

 const getData = async()=>{
   const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=20`)
  //  console.log(response.data);
   setUserdata(response.data)
 }
 useEffect(function(){
 getData(index);
 },[index]
)
 
let userprint = 'user not available';
if(userdata.length>0){
  userprint = userdata.map(function (elem,idx){
     return <div className='box-box'>
      <a href={elem.url} target='_blank'>
      <div className="boxes">
        <img  src={elem.download_url} key = {idx}alt="" />
      </div>
      <h4>{elem.author}</h4></a>
     </div> 
  })
    
}
  return (
    <>
    <div className="container">
 {/* <h1>{index}</h1> */}
    
        <div className="contain_box">
{userprint}
      </div>
   
      <div className="buttonSection">
      <button
      onClick={()=>{
        if(index>1){
          setIndex(index-1);
        }
      }}
      >prev</button>
      <h4> Page No {index}</h4>
      <button
       onClick={()=>{
        
          setIndex(index+1);
        
      }}

      >Next</button>
      </div>
    </div>
    </>
  )
}

export default App
