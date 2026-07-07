import Axios  from 'axios'
import React, { useState } from 'react'

export default function MTeacherBecome() {
    const [title,setTitle]=useState("")
    const [para,setPara]=useState("")
    const [button,setButton]=useState("")
    const [src,setSrc]=useState([])
    const doadd = (e) => {
        e.preventDefault();
        // console.log(title);

        const data = new FormData();
        data.append("title",title);
        data.append("para",para);
        data.append("button",button);
        data.append("src",src[0]);
       
       

        // console.log(pic[0]);
        // console.log(subpic[0]);
        // console.log(data.get("mainimage"));

        // const data = {minimage:pic,coursename:title,subcoursename:subtitle,author:author,price:price,subimage:subpic};
        // const data = {coursename:title,subcoursename:subtitle,name:name,price:price,mainimage:pic,author:author,subimage:subpic};
        Axios.post("http://localhost:3000/mbecome",data,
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
