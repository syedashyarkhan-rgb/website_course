import Axios  from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

export default function Updateevent() {
        const [number,setNumber]=useState("");
        const [month,setMonth]=useState("");
        const [title,setTitle]=useState("");
        const [subtitle,setSubTitle]=useState("");
        const [para,setPara]=useState("");
        const [picture,setpicture]=useState([])

        const {id} = useParams();
         useEffect(()=>{
        Axios.get("https://website-course-j357.vercel.app/msingleevent/"+id, {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token")
      }
    })
        .then(res=> {
            // console.log(res.data)
            setNumber(res.data.number)
            setMonth(res.data.month)
            setTitle(res.data.title)
            setSubTitle(res.data.subtitle)
            setPara(res.data.para)
            setpicture(res.data.src)
        })  
        },[id])
        
       const add=(e)=>{
        
        e.preventDefault()
        
        const data = new FormData();
        data.append("id",id)
        data.append("number",number);
        data.append("month",month);
        data.append("title",title);
        data.append("subtitle",subtitle);
        data.append("para",para);
        data.append("pic",picture[0]);
       
        
     Axios.post("https://website-course-j357.vercel.app/updateevent",data,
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
                        <th><label>NUMBER: </label></th><td><input type="text" value={number} onChange={(e)=>{setNumber(e.target.value)}} /></td>
                    </tr>
                    <tr>
                        <th><label> MONTH: </label></th><td><input type="text" value={month} onChange={(e)=>{setMonth(e.target.value)}} /></td>
                    </tr>
                    <tr>
                        <th><label> TITLE: </label></th><td><input type="text" value={title} onChange={(e)=>{setTitle(e.target.value)}} /></td>
                    </tr>

                      <tr>
                        <th><label> SUBTITLE: </label></th><td><input type="text" value={subtitle} onChange={(e)=>{setSubTitle(e.target.value)}} /></td>
                    </tr>
                    
                     <tr>
                        <th><label> PARA: </label></th><td><input type="text" value={para} onChange={(e)=>{setPara(e.target.value)}} /></td>
                    </tr>
                     <tr>
                        <th><label> IMAGE: </label></th><td><input type="file"  onChange={(e)=>{setpicture(e.target.files)}} /></td>
                    </tr>

                  </tbody>
                 
                </table>
                 {/* <input type="submit" value="Add Record" /> */}
                 <button onClick={add} style={{width:"130px",height:"40px", color:"white",backgroundColor:"blueviolet", cursor:"pointer"}}> Add Course </button>
    </>
  )
}
