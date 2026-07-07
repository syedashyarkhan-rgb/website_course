import  Axios  from 'axios';
import React, { useState } from 'react'

export default function MongoReg() {
     const [title,setTitle]=useState("");
        const [para,setpara]=useState("");
        const [link,setLink]=useState("")
    
        const data=(e)=>{
            e.preventDefault();
          const data = new FormData();
            data.append("title",title);
            data.append("para",para);
            data.append("link",link);
            
           
            
         Axios.post("http://localhost:3000/regapi",data,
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
                        <th><label>title: </label></th><td><input type="text" value={title}  onChange={(e)=>{setTitle(e.target.value)}} /></td>
                    </tr>
                    <tr>
                        <th><label> para: </label></th><td><input type="text" value={para} onChange={(e)=>{setpara(e.target.value)}} /></td>
                    </tr>
                    <tr>
                        <th><label> link: </label></th><td><input type="text" value={link}  onChange={(e)=>{setLink(e.target.value)}} /></td>
                    </tr>

                  </tbody>
                 
                </table>
                 {/* <input type="submit" value="Add Record" /> */}
                 <button onClick={data} style={{width:"130px",height:"40px", color:"white",backgroundColor:"blueviolet", cursor:"pointer"}}> Add Course </button>
   </>
   
  )
}
