import React, { useEffect, useState } from 'react'
import Axios from 'axios'
// import "./table.css"

export default function Tableform() {
    const [popularcourses,setpopularcourses]=useState([])
   const dodel = (ind) => {
    // alert("Working");
    const newlist = popularcourses.filter(v=>v.id !==ind)
        setpopularcourses(newlist)

        // Axios.delete("http://localhost:3000/populardelete/"+ind)
        // .then(console.log("record has been Deleted"));
  }
    
	useEffect(()=>{
        Axios.get("http://localhost:3000/popularecourses")
        .then(res => setpopularcourses(res.data))
        },[])
  return (
    <>
    <div  className='main'></div>  
            <table >
        <thead>
          <tr>
             <th>ID</th><th>SRC</th> <th>TITLE</th> <th>SUBTITLE</th><th>SUBSRC</th> <th>NAME</th><th>PRICE</th><th>AUTHOR</th><th>DELETE</th><th>EDITE</th>
                
          </tr>
        </thead>
        
        <tbody>

            {
                popularcourses.map((v)=>{
                  return(
                    
              <tr>
                  <td> {v.id} </td>
                  <td>{v.src}</td><td>{v.title}</td><td>{v.subtitle}</td><td>{v.subsrc}</td><td>{v.name}</td><td>{v.price}</td><td>{v.auther}</td>  
                  <td><a href='#' onClick={()=>dodel(v.id)}>delete</a></td>
                   <td><a href='#'>EDITE</a></td>
                  
                  
                  
              </tr>
                  )

                })
            }
        
           
           
        </tbody>
        <tfoot >
        
        </tfoot>
      </table>     

                
    </>
  )
}
