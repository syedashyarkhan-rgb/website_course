import React, { useState } from 'react'
import Axios from 'axios';

export default function MService() {
    const [src,setSrc]=useState([]);
    const [title,setTitle]=useState("");
    const [para,setPara]=useState("");

    const data=(e)=>{
    
     e.preventDefault();
      const data = new FormData();
        data.append("pic",src[0]);
        data.append("heading",title);
        data.append("para",para);
        
       
        
     Axios.post("http://localhost:3000/mservice",data,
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
                        <th><label>SRC: </label></th><td><input type="file"  onChange={(e)=>{setSrc(e.target.files)}} /></td>
                    </tr>
                    <tr>
                        <th><label> TITLE: </label></th><td><input type="text" value={title} onChange={(e)=>{setTitle(e.target.value)}} /></td>
                    </tr>
                    <tr>
                        <th><label> PARA: </label></th><td><input type="text" value={para}  onChange={(e)=>{setPara(e.target.value)}} /></td>
                    </tr>

                  </tbody>
                 
                </table>
                 {/* <input type="submit" value="Add Record" /> */}
                 <button onClick={data} style={{width:"130px",height:"40px", color:"white",backgroundColor:"blueviolet", cursor:"pointer"}} > Add Course </button>
   </>
  )
}
