import Axios from "axios";
import { useState } from "react"


export default function MCourse()
{

    const [pic,setPIc] = useState([]);
    const [name,setName] = useState("");
    const [title,setTitle] = useState("");
    const [subtitle,setSubTitle] = useState("");
    const [price,setPrice] = useState("");
    const [subpic,setSUBPIC] = useState([]);
    
    const [author,setAuthor]=useState("")

    const doadd = (e) => {
        e.preventDefault();
        // console.log(title);

        const data = new FormData();
        data.append("title",title);
        data.append("subtitle",subtitle);
        data.append("name",name);
        data.append("price",price);
        data.append("author",author);
        data.append("pic",pic[0]);
        data.append("img",subpic[0]);

        // console.log(pic[0]);
        // console.log(subpic[0]);
        // console.log(data.get("mainimage"));

        // const data = {minimage:pic,coursename:title,subcoursename:subtitle,author:author,price:price,subimage:subpic};
        // const data = {coursename:title,subcoursename:subtitle,name:name,price:price,mainimage:pic,author:author,subimage:subpic};
        Axios.post("http://localhost:3000/mcourse",data,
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
            {/* <form onSubmit={doadd}> */}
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
            {/* </form> */}
        </>
    )
}