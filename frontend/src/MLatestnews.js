import React, { useState } from 'react'
import Axios from 'axios';

export default function MLatestnews() {
    const [pic,setPic]=useState([]);
    const [title,setTitle]=useState("")
    const [subtitle,setSubtitle]=useState("")
    const [comment,setComment]=useState("")

    const data=(e)=>{
         e.preventDefault()
        
        const data = new FormData();
        data.append("pic",pic[0]);
        data.append("title",title);
        data.append("subtitle",subtitle);
        data.append("comment",comment);
        
     Axios.post("http://localhost:3000/mlatestnews",data,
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
                        <th><label>IMAGE: </label></th><td><input type="file"  onChange={(e)=>{setPic(e.target.files)}} /></td>
                    </tr>
                    <tr>
                        <th><label> TITLE: </label></th><td><input type="text" value={title} onChange={(e)=>{setTitle(e.target.value)}} /></td>
                    </tr>
                    <tr>
                        <th><label> SUBTITLE: </label></th><td><input type="text" value={subtitle}  onChange={(e)=>{setSubtitle(e.target.value)}} /></td>
                    </tr>
                    <tr>
                        <th><label> COMMENT: </label></th><td><input type="text" value={comment}  onChange={(e)=>{setComment(e.target.value)}} /></td>
                    </tr>

                  </tbody>
                 
                </table>
                 {/* <input type="submit" value="Add Record" /> */}
                 <button onClick={data} style={{width:"130px",height:"40px", color:"white",backgroundColor:"blueviolet", cursor:"pointer"}} > Add Course </button>
    
    </>
  )
}
