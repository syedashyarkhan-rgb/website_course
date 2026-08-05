import Axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from "react-router-dom";

export default function UpdateHero() {
  const [title, setTitle] = useState("");
  const [icon, setIcon] = useState([]);
  // const [hero,setHero]=useState([])


  const { id } = useParams();


  // useEffect(()=>{
  //     Axios.get("http://localhost:3000/msinglehero/"+id)
  //     .then(res=> {
  //         // console.log(res.data)
  //         setIcon(res.data.icon)
  //         setTitle(res.data.title)
  //     })  
  //     },[])
  useEffect(() => {
    Axios.get("https://website-course-j357.vercel.app/msinglehero/" + id, {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token")
      }
    })
      .then(res => {
        setIcon(res.data.icon);
        setTitle(res.data.title);
      });
  }, [id]);

  const data = (e) => {

    e.preventDefault()

    const data = new FormData();
    data.append("id", id)
    data.append("title", title);
    data.append("iconpic", icon[0]);

    console.log("Yes It's Working")

    // Axios.post("http://localhost:3000/updatehero", data)
    //   // {
    //   //     headers:{"Content-Type":"multipart/form-data"}
    //   // })
    //   .then(response => { console.log(response.data) })
    //   .catch(err => { console.log(err) });

    Axios.post("https://website-course-j357.vercel.app/updatehero", data, {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token")
      }
    })
      .then(response => console.log(response.data))
      .catch(err => console.log(err));

  }
  return (
    <>
      <table>
        <tbody>
          <tr>
            <th><label>TITLE: </label></th><td><input type="text" value={title} onChange={(e) => { setTitle(e.target.value) }} /></td>
          </tr>
          <tr>
            <th><label> ICON: </label></th><td><input type="file" onChange={(e) => { setIcon(e.target.files) }} /></td>
          </tr>


        </tbody>

      </table>
      {/* <input type="submit" value="Add Record" /> */}
      <button onClick={data} style={{ width: "130px", height: "40px", color: "white", backgroundColor: "blueviolet", cursor: "pointer" }} > UPdate Course </button>
    </>
  )
}
