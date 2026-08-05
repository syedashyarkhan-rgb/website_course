import  Axios  from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

export default function Updatecourse() {
      const [pic,setPIc] = useState([]);
      const [name,setName] = useState("");
      const [title,setTitle] = useState("");
      const [subtitle,setSubTitle] = useState("");
      const [price,setPrice] = useState("");
      const [subpic,setSUBPIC] = useState([]);
      const [author,setAuthor]=useState("")

      const {id} = useParams();

      useEffect(()=>{
        Axios.get("https://website-course-j357.vercel.app/msinglecourse/"+id, {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token")
      }
    })
        .then(res=> {
            // console.log(res.data)
            setPIc(res.data.src)
           setTitle(res.data.title)
           setSubTitle(res.data.subtitle)
           setSUBPIC(res.data.subsrc)
           setName(res.data.name)
           setPrice(res.data.price)
           setAuthor(res.data.author)
           
           
        })  
        },[id])
       
         const doadd=(e)=>{

      e.preventDefault()
        
        const data = new FormData();
        data.append("id",id)
        data.append("pic",pic[0]);
        data.append("title",title);
        data.append("subtitle",subtitle);
        data.append("img",subpic[0]);
        data.append("name",name);
        data.append("price",price);
        data.append("author",author);

        console.log("Yes It's Working")
    
        Axios.post("https://website-course-j357.vercel.app/updatecourse",data, {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token")
      }
    } )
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
                        <th><label>Course Image: </label></th><td><input type="file" onChange={(e)=>{setPIc(e.target.files)}} /></td>
                    </tr>
                    <tr>
                        <th><label> Title: </label></th><td><input type="text" value={title} onChange={(e)=>{setTitle(e.target.value)}} /></td>
                    </tr>
                    <tr>
                        <th><label> Subtitle: </label></th><td><input type="text" value={subtitle} onChange={(e)=>{setSubTitle(e.target.value)}} /></td>
                    </tr>

                      <tr>
                        <th><label> Author Image: </label></th><td><input type="file" onChange={(e)=>{setSUBPIC(e.target.files)}} /></td>
                    </tr>
                    
                     <tr>
                        <th><label> Name: </label></th><td><input type="text" value={name} onChange={(e)=>{setName(e.target.value)}} /></td>
                    </tr>

                    <tr>
                        <th><label> Price: </label></th><td><input type="text" value={price} onChange={(e)=>{setPrice(e.target.value)}} /></td>
                    </tr>
                   
                  

                    <tr>
                        <th><label> Author Corporate:  </label></th><td><input type="text" value={author} onChange={(e)=>{setAuthor(e.target.value)}} /></td>
                    </tr>
                  </tbody>
                 
                </table>
                 {/* <input type="submit" value="Add Record" /> */}
                 <button onClick={doadd} style={{width:"130px",height:"40px", color:"white",backgroundColor:"blueviolet", cursor:"pointer"}}> Add Course </button>
  
  </>
  )
}
