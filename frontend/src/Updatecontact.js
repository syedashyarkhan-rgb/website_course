import  Axios  from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

export default function Updatecontact() {
      const [heaading,setHeading]=useState("");
        const [para,setPara]=useState("");
        const [icon1,setIcon1]=useState([]);
        const [location,setLocation]=useState("");
        const [icon2,setIcon2]=useState([]);
        const [number,setNumber]=useState("")
        const [icon3,setIcon3]=useState([])
        const [message,setMessage]=useState("")

          const {id} = useParams();
    

    useEffect(()=>{
        Axios.get("https://website-course-j357.vercel.app/msinglecontact/"+id, {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token")
      }
    })
        .then(res=> {
            // console.log(res.data)
            setHeading(res.data.heading)
            setPara(res.data.para)
            setIcon1(res.data.icon1)
            setLocation(res.data.location)
            setIcon2(res.data.icon2)
            setNumber(res.data.number)
            setIcon3(res.data.icon3)
            setMessage(res.data.message)
        })  
        },[id])

        const add=(e)=>{
        
        e.preventDefault()
        
        const data = new FormData();
        data.append("id",id)
        data.append("heading",heaading);
        data.append("para",para);
        data.append("icon1",icon1[0]);
        data.append("location",location);
        data.append("icon2",icon2[0]);
        data.append("number",number);
        data.append("icon3",icon3[0]);
        data.append("message",message);
        console.log("Yes It's Working")
       
        
     Axios.post("https://website-course-j357.vercel.app/updatecontact",data,
        {
            headers:{"Content-Type":"multipart/form-data",
            Authorization: "Bearer " + localStorage.getItem("token")} 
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
