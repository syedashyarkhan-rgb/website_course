import  Axios  from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function Updateteacherbecome() {
        const [title,setTitle]=useState("")
        const [para,setPara]=useState("")
        const [button,setButton]=useState("")
        const [src,setSrc]=useState([])

         const {id} = useParams();
    

    useEffect(()=>{
        Axios.get("https://website-course-j357.vercel.app/msinglebecome/"+id, {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token")
      }
    })
        .then(res=> {
            // console.log(res.data)
            setTitle(res.data.title)
            setPara(res.data.para)
            setButton(res.data.button)
            setSrc(res.data.src)
        })  
        },[id])

       const doadd = (e) => {
        e.preventDefault();
        // console.log(title);

        const data = new FormData();
        data.append("id",id)
        data.append("title",title);
        data.append("para",para);
        data.append("button",button);
        data.append("src",src[0]);
       
        Axios.post("https://website-course-j357.vercel.app/updateteacherbecome",data,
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
                        <th><label>TITLE: </label></th><td><input type="text" value={title} onChange={(e)=>{setTitle(e.target.value)}} /></td>
                    </tr>
                    <tr>
                        <th><label> paragraph: </label></th><td><input type="text" value={para}  onChange={(e)=>{setPara(e.target.value)}} /></td>
                    </tr>
                    <tr>
                        <th><label> BUTTON: </label></th><td><input type="text" value={button} onChange={(e)=>{setButton(e.target.value)}} /></td>
                    </tr>

                      <tr>
                        <th><label> SRC: </label></th><td><input type="file" onChange={(e)=>{setSrc(e.target.files)}} /></td>
                    </tr>
                    
                     
                   
                  </tbody>
                 
                </table>
                 {/* <input type="submit" value="Add Record" /> */}
                 <button onClick={doadd} style={{width:"130px",height:"40px", color:"white",backgroundColor:"blueviolet", cursor:"pointer"}}> Add Course </button>
            {/* </form> */}
   </>
  )
}
