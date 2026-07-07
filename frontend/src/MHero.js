import React, { useState } from 'react'
import Axios from 'axios';

export default function MHero() {
    
    const [title,setTitle]=useState("");
    const [icon,setIcon]=useState([]);

    const data=(e)=>{

      e.preventDefault()
        
        const data = new FormData();
        data.append("title",title);
        data.append("iconpic",icon[0]);
        
       
        
     Axios.post("http://localhost:3000/mheros",data,
        {
            headers:{"Content-Type":"multipart/form-data",
             Authorization: `Bearer ${localStorage.getItem("token")}`  
            }
        })
        .then(response => {console.log(response.data)})
        .catch(err => {console.log(err)});

    }
  return (
    <>
      <table>
                  <tbody>
                    <tr>
                        <th><label>TITLE: </label></th><td><input type="text" value={title}  onChange={(e)=>{setTitle(e.target.value)}} /></td>
                    </tr>
                    <tr>
                        <th><label> ICON: </label></th><td><input type="file"  onChange={(e)=>{setIcon(e.target.files)}} /></td>
                    </tr>
                    

                  </tbody>
                 
                </table>
                 {/* <input type="submit" value="Add Record" /> */}
                 <button onClick={data} style={{width:"130px",height:"40px", color:"white",backgroundColor:"blueviolet", cursor:"pointer"}} > Add Course </button>
    </>
  )
}

