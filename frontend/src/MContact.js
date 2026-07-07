import React, { useState } from 'react'
import Axios from 'axios';

export default function MContact() {
    const [heaading,setHeading]=useState("");
    const [para,setPara]=useState("");
    const [icon1,setIcon1]=useState([]);
    const [location,setLocation]=useState("");
    const [icon2,setIcon2]=useState([]);
    const [number,setNumber]=useState("")
    const [icon3,setIcon3]=useState([])
    const [message,setMessage]=useState("")

    const add=(e)=>{
        
        e.preventDefault()
        
        const data = new FormData();
        data.append("heading",heaading);
        data.append("para",para);
        data.append("icon1",icon1[0]);
        data.append("location",location);
        data.append("icon2",icon2[0]);
        data.append("number",number);
        data.append("icon3",icon3[0]);
        data.append("message",message);
       
        
     Axios.post("http://localhost:3000/mcontact",data,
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
                        <th><label>HEADING: </label></th><td><input type="text" value={heaading} onChange={(e)=>{setHeading(e.target.value)}} /></td>
                    </tr>
                    <tr>
                        <th><label> PARA: </label></th><td><input type="text" value={para} onChange={(e)=>{setPara(e.target.value)}} /></td>
                    </tr>
                    <tr>
                        <th><label> ICON: </label></th><td><input type="file" onChange={(e)=>{setIcon1(e.target.files)}} /></td>
                    </tr>

                      <tr>
                        <th><label> LOCATION: </label></th><td><input type="text" value={location} onChange={(e)=>{setLocation(e.target.value)}} /></td>
                    </tr>
                    
                     <tr>
                        <th><label> ICON: </label></th><td><input type="file"  onChange={(e)=>{setIcon2(e.target.files)}} /></td>
                    </tr>
                     <tr>
                        <th><label> NUMBER: </label></th><td><input type="text" value={number}  onChange={(e)=>{setNumber(e.target.value)}} /></td>
                    </tr>
                     <tr>
                        <th><label> ICON: </label></th><td><input type="file"  onChange={(e)=>{setIcon3(e.target.files)}} /></td>
                    </tr>
                     <tr>
                        <th><label> MESSAGE: </label></th><td><input type="text" value={message} onChange={(e)=>{setMessage(e.target.value)}} /></td>
                    </tr>

                  </tbody>
                 
                </table>
                 {/* <input type="submit" value="Add Record" /> */}
                 <button onClick={add} style={{width:"130px",height:"40px", color:"white",backgroundColor:"blueviolet", cursor:"pointer"}}> Add Course </button>
    
    </>
  )
}
