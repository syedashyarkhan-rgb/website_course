import Axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

export default function Updateregister() {
     const [title,setTitle]=useState("");
    const [para,setpara]=useState("");
     const [link,setLink]=useState("")

       const {id} = useParams();
    

    useEffect(()=>{
        Axios.get("https://website-course-j357.vercel.app/msingleregister/"+id, {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token")
      }
    })
        .then(res=> {
            // console.log(res.data)
            setTitle(res.data.title)
            setpara(res.data.paragraph)
            setLink(res.data.address)
        })  
        },[id])

       const data=(e)=>{

      e.preventDefault()
        
        const data = new FormData();
        data.append("id",id)
        data.append("title",title);
        data.append("para",para);
        data.append("link",link);

        console.log("Yes It's Working")
    
        Axios.post("https://website-course-j357.vercel.app/updateregister",data, {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token")
      }
    })
        // {
        //     headers:{"Content-Type":"multipart/form-data"}
        // })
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
