import Axios  from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

export default function Updatenewspost() {
        const [image,setImage]=useState([]);
        const [number,setNumber]=useState("");
        const [month,setMonth]=useState("");
        const [title,setTitle]=useState("");
        const [subtitle,setSubtitle]=useState("");
        const [slash,setSlash]=useState("");
        const [comment,setComment]=useState("");
        const [para,setPara]=useState("");
        const [button,setButton]=useState("");
        const [category,setCategory]=useState("");

         const {id} = useParams();
    

    useEffect(()=>{
        Axios.get("https://website-course-j357.vercel.app/msinglenewspost/"+id, {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token")
      }
    })
        .then(res=> {
            // console.log(res.data)
            setImage(res.data.src)
            setNumber(res.data.number)
            setMonth(res.data.month)
            setTitle(res.data.title)
            setSubtitle(res.data.subtitle)
            setSlash(res.data.slash)
            setComment(res.data.comment)
            setPara(res.data.para)
            setButton(res.data.button)
            setCategory(res.data.category)
        })  
        },[id])

        const doadd=(e)=>{
          
         e.preventDefault()
        
        const data = new FormData();
        data.append("id",id)
        data.append("pic",image[0]);
        data.append("number",number);
        data.append("month",month);
        data.append("title",title);
        data.append("subtitle",subtitle);
        data.append("slash",slash);
        data.append("comment",comment);
        data.append("para",para);
        data.append("button",button);
        data.append("category",category);
       
        
     Axios.post("https://website-course-j357.vercel.app/updatenewspost",data,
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
                        <th><label>Course Image: </label></th><td><input type="file" onChange={(e)=>{setImage(e.target.files)}} /></td>
                    </tr>
                    <tr>
                        <th><label> NUMBER: </label></th><td><input type="text" value={number} onChange={(e)=>{setNumber(e.target.value)}} /></td>
                    </tr>
                    <tr>
                        <th><label> MONTH: </label></th><td><input type="text" value={month} onChange={(e)=>{setMonth(e.target.value)}} /></td>
                    </tr>

                      <tr>
                        <th><label> TITLE : </label></th><td><input type="text" value={title} onChange={(e)=>{setTitle(e.target.value)}} /></td>
                    </tr>
                    
                     <tr>
                        <th><label> SUBTITLE: </label></th><td><input type="text" value={subtitle} onChange={(e)=>{setSubtitle(e.target.value)}} /></td>
                    </tr>

                    <tr>
                        <th><label> SLASH: </label></th><td><input type="text" value={slash} onChange={(e)=>{setSlash(e.target.value)}} /></td>
                    </tr>
                   
                    <tr>
                        <th><label> COMMENT:  </label></th><td><input type="text" value={comment} onChange={(e)=>{setComment(e.target.value)}} /></td>
                    </tr>

                    <tr>
                        <th><label> PARA:  </label></th><td><textarea rows={3} type="textarea" value={para} onChange={(e)=>{setPara(e.target.value)}} /></td>
                    </tr>
                    <tr>
                        <th><label> BUTTON:  </label></th><td><input type="text" value={button} onChange={(e)=>{setButton(e.target.value)}} /></td>
                    </tr>
                    <tr>
                        <th><label> category:  </label></th><td><input type="text" value={category} onChange={(e)=>{setCategory(e.target.value)}} /></td>
                    </tr>

                  </tbody>
                 
                </table>
                 {/* <input type="submit" value="Add Record" /> */}
                 <button onClick={doadd} style={{width:"130px",height:"40px", color:"white",backgroundColor:"blueviolet", cursor:"pointer"}}> Add Course </button>
    

    </>
  )
}
