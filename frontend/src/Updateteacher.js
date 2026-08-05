import Axios  from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

export default function Updateteacher() {
        const [number,setNumber] = useState("");
        const [src,setSrc] = useState([]);
        const [title,setTitle] = useState("");
        const [name,setName] = useState("");
        const [icon1,setIcon1] = useState("");
        const [icon2,setIcon2] = useState("");
        const [icon3,setIcon3] = useState("");
        const [icon4,setIcon4] = useState("");
        const [icon5,setIcon5] = useState("");

         const {id} = useParams();
    

    useEffect(()=>{
        Axios.get("https://website-course-j357.vercel.app/msingleteacher/"+id, {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token")
      }
    })
        .then(res=> {
            // console.log(res.data)
            setNumber(res.data.number)
            setSrc(res.data.src)
            setTitle(res.data.title)
            setName(res.data.name)
            setIcon1(res.data.icon1)
            setIcon2(res.data.icon2)
            setIcon3(res.data.icon3)
            setIcon4(res.data.icon4)
            setIcon5(res.data.icon5)
        })  
        },[id])

        const doadd = (e) => {
        e.preventDefault();
        // console.log(title);

        const data = new FormData();
        data.append("id",id)
        data.append("number",number);
        data.append("src",src[0]);
        data.append("title",title);
        data.append("name",name);
        data.append("icon1",icon1);
        data.append("icon2",icon2);
        data.append("icon3",icon3);
        data.append("icon4",icon4);
        data.append("icon5",icon5);
       

        // console.log(pic[0]);
        // console.log(subpic[0]);
        // console.log(data.get("mainimage"));

        // const data = {minimage:pic,coursename:title,subcoursename:subtitle,author:author,price:price,subimage:subpic};
        // const data = {coursename:title,subcoursename:subtitle,name:name,price:price,mainimage:pic,author:author,subimage:subpic};
        Axios.post("https://website-course-j357.vercel.app/updateteacher",data,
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
                        <th><label>NUMBER: </label></th><td><input type="text" value={number} onChange={(e) => { setNumber(e.target.value) }} /></td>
                    </tr>
                    <tr>
                        <th><label> IMAGE: </label></th><td><input type="file" onChange={(e) => { setSrc(e.target.files) }} /></td>
                    </tr>
                    <tr>
                        <th><label> TITLE: </label></th><td><input type="text" value={title} onChange={(e) => { setTitle(e.target.value) }} /></td>
                    </tr>

                    <tr>
                        <th><label> NAME: </label></th><td><input type="text" value={name} onChange={(e) => { setName(e.target.value) }} /></td>
                    </tr>

                    <tr>
                        <th><label> ICON: </label></th><td><input type="text" value={icon1} onChange={(e) => { setIcon1(e.target.value) }} /></td>
                    </tr>

                    <tr>
                        <th><label> ICON: </label></th><td><input type="text" value={icon2} onChange={(e) => { setIcon2(e.target.value) }} /></td>
                    </tr>



                    <tr>
                        <th><label> ICON:  </label></th><td><input type="text" value={icon3} onChange={(e) => { setIcon3(e.target.value) }} /></td>
                    </tr>
                    <tr>
                        <th><label> ICON:  </label></th><td><input type="text" value={icon4} onChange={(e) => { setIcon4(e.target.value) }} /></td>
                    </tr>
                    <tr>
                        <th><label> ICON:  </label></th><td><input type="text" value={icon5} onChange={(e) => { setIcon5(e.target.value) }} /></td>
                    </tr>
                </tbody>

            </table>
            {/* <input type="submit" value="Add Record" /> */}
            <button onClick={doadd} style={{ width: "130px", height: "40px", color: "white", backgroundColor: "blueviolet", cursor: "pointer" }}> Add Course </button>
        </>
    )
}
