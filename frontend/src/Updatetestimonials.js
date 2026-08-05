import  Axios  from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

export default function Updatetestimonials() {
     const [comma,setComma]=useState("");
        const [para,setPara]=useState("");
        const [pic,setPic]=useState([]);
        const [title,setTitle]=useState("");
        const [subtitle,setSubtitle]=useState("")

        const {id} = useParams();

        useEffect(()=>{
        Axios.get("https://website-course-j357.vercel.app/msingletestimonial/"+id, {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token")
      }
    })
        .then(res=> {
            // console.log(res.data)
            setComma(res.data.comma)
            setPara(res.data.para)
            setPic(res.data.src)
            setTitle(res.data.title)
            setSubtitle(res.data.subtitle)
        })  
        },[id])

        const  doadd=(e)=>{
    e.preventDefault();
      const data = new FormData();
      data.append("id",id)
        data.append("comma",comma);
        data.append("para",para);
        data.append("pic",pic[0]);
        data.append("title",title);
        data.append("subtitle",subtitle);
       console.log("Yes It's Working")
        
     Axios.post("https://website-course-j357.vercel.app/updatetestimonial",data,
        {
            headers:{"Content-Type":"multipart/form-data",
            Authorization: "Bearer " + localStorage.getItem("token") }
        })
        .then(response => {console.log(response.data)})
        .catch(err => {console.log(err)});
    }
  return (
    <>
    <table>
                  <tbody>
                    <tr>
                        <th><label>COMMA: </label></th><td><input type="text" value={comma} onChange={(e)=>{setComma(e.target.value)}} /></td>
                    </tr>
                    <tr>
                        <th><label> PARA: </label></th><td><input type="text" value={para} onChange={(e)=>{setPara(e.target.value)}} /></td>
                    </tr>
                    <tr>
                        <th><label> SRC: </label></th><td><input type="file"  onChange={(e)=>{setPic(e.target.files)}} /></td>
                    </tr>

                      <tr>
                        <th><label> TITLE: </label></th><td><input type="text" value={title} onChange={(e)=>{setTitle(e.target.value)}} /></td>
                    </tr>
                    
                     <tr>
                        <th><label> SUB TITLE: </label></th><td><input type="text" value={subtitle} onChange={(e)=>{setSubtitle(e.target.value)}} /></td>
                    </tr>

                  </tbody>
                 
                </table>
                 {/* <input type="submit" value="Add Record" /> */}
                 <button onClick={doadd} style={{width:"130px",height:"40px", color:"white",backgroundColor:"blueviolet", cursor:"pointer"}}> Add Course </button>
    </>
  )
}
