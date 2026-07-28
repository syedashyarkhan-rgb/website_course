// import Axios from 'axios'
// import React, { useEffect, useState } from 'react'
// import "./table.css"


// export default function Tables() {
//   const [hero, setHero] = useState([])
//   const [courses, setCourses] = useState([])
//   const [register, setRegister] = useState([])
//   const [services, setServices] = useState([])
//   const [testimonial, setTestimonial] = useState([])
//   const [event, setEvent] = useState([])
//   const [progressbar, setProgressbar] = useState([])
//   const [accordion, setAccordion] = useState([])
//   const [loader, setLoader] = useState([])
//   const [milestone, setMilestone] = useState([])
//   const [iconbox, setIconbox] = useState([])
//   const [newspost, setNewspost] = useState([])
//   const [latestnews, setlatestnew] = useState([])
//   const [contact, setContact] = useState([])
//   const [teacher, setTeacher] = useState([])
//   const [become, setBecome] = useState([])

//   useEffect(() => {
//     Axios.get("http://localhost:3000/mallheros")
//       .then(res => { setHero(res.data.data) })
//   }, [])
//   useEffect(() => {
//     Axios.get("http://localhost:3000/allcourses")
//       .then(res => { setCourses(res.data.data) })
//   }, [])

//   useEffect(() => {
//     Axios.get("http://localhost:3000/mregister")
//       .then(res => { setRegister(res.data.data) })
//   }, [])
//   useEffect(() => {
//     Axios.get("http://localhost:3000/mservice")
//       .then(res => { setServices(res.data.data) })
//   }, [])
//   useEffect(() => {
//     Axios.get("http://localhost:3000/mTestimonial")
//       .then(res => { setTestimonial(res.data.data) })
//   }, [])
//   useEffect(() => {
//     Axios.get("http://localhost:3000/mevent")
//       .then(res => { setEvent(res.data.data) })
//   }, [])

//   useEffect(() => {
//     Axios.get("http://localhost:3000/mprogressbar")
//       .then(res => { setProgressbar(res.data.data) })
//   }, [])
//   useEffect(() => {
//     Axios.get("http://localhost:3000/maccordion")
//       .then(res => { setAccordion(res.data.data) })
//   }, [])
//   useEffect(() => {
//     Axios.get("http://localhost:3000/mloader")
//       .then(res => { setLoader(res.data.data) })
//   }, [])
//   useEffect(() => {
//     Axios.get("http://localhost:3000/Mmilestone")
//       .then(res => { setMilestone(res.data.data) })
//   }, [])
//   useEffect(() => {
//     Axios.get("http://localhost:3000/miconbox")
//       .then(res => { setIconbox(res.data.data) })
//   }, [])
//   useEffect(() => {
//     Axios.get("http://localhost:3000/mnewspost")
//       .then(res => { setNewspost(res.data.data) })
//   }, [])
//   useEffect(() => {
//     Axios.get("http://localhost:3000/mlatestnews")
//       .then(res => { setlatestnew(res.data.data) })
//   }, [])
//   useEffect(() => {
//     Axios.get("http://localhost:3000/mcontact")
//       .then(res => { setContact(res.data.data) })
//   }, [])
//   useEffect(() => {
//     Axios.get("http://localhost:3000/mteacher")
//       .then(res => { setTeacher(res.data.data) })
//   }, [])
//   useEffect(() => {
//     Axios.get("http://localhost:3000/mbecome")
//       .then(res => { setBecome(res.data.data) })
//   }, [])




//   // DELETE API ////////////////////////////////////////////////////

//   ////////////////////////////////hero //////////////////////////////

//   // const dodel = (ind) => {
//   //   // alert("Working");
//   //   const newlist = hero.filter(item => item._id !== ind)
//   //   setHero(newlist)

//   //   Axios.delete("http://localhost:3000/herodel/" + ind)
//   //     .then(console.log("record has been Deleted"));

//   // }

//   const dodel = (ind) => {
//   const newlist = hero.filter(item => item._id !== ind);
//   setHero(newlist);

//   Axios.delete("http://localhost:3000/herodel/" + ind, {
//     headers: {
//       Authorization: "Bearer " + localStorage.getItem("token")
//     }
//   })
//   .then(() => console.log("Record has been Deleted"))
//   .catch(err => console.log(err));
// }
//   /////////////////////////////////////////end /////////////////////////

//   ////////////////////////////////////////course /////////////////////////////
//   const delcourse = (ind) => {
//     // alert("Working");
//     const newlist = courses.filter(v => v._id !== ind)
//     setCourses(newlist)

//     Axios.delete("http://localhost:3000/coursedel/" + ind, {
//     headers: {
//       Authorization: "Bearer " + localStorage.getItem("token")
//     }
//   })
//       .then(console.log("record has been Deleted"));
//   }
//   /////////////////////////////////////////end /////////////////////
//   ////////////////////////////////reegister ///////////////////////////
//   const delregister = (ind) => {
//     // alert("Working");
//     const newlist = register.filter(item => item._id !== ind)
//     setRegister(newlist)

//     Axios.delete("http://localhost:3000/registerdel/" + ind, {
//     headers: {
//       Authorization: "Bearer " + localStorage.getItem("token")
//     }
//   })
//       .then(console.log("record has been Deleted"));
//   }

//   /////////////////////////////////end //////////////////////////
//   /////////////////////////////////////service ///////////////////
//   const delservice = (ind) => {
//     // alert("Working");
//     const newlist = services.filter(item => item._id !== ind)
//     setServices(newlist)

//     Axios.delete("http://localhost:3000/servicedel/" + ind, {
//     headers: {
//       Authorization: "Bearer " + localStorage.getItem("token")
//     }
//   })
//       .then(console.log("record has been Deleted"));
//   }

//   //////////////////////////////////////end ///////////////////
//   //////////////////////////////////testimonial //////////////
//   const deltestimonial = (ind) => {
//     // alert("Working");
//     const newlist = testimonial.filter(item => item._id !== ind)
//     setTestimonial(newlist)

//     Axios.delete("http://localhost:3000/delTestimonial/" + ind, {
//     headers: {
//       Authorization: "Bearer " + localStorage.getItem("token")
//     }
//   })
//       .then(console.log("record has been Deleted"));
//   }
//   /////////////////////////////////////////end ////////////////////////
//   //////////////////////////////////////event ///////////////////////
//   const delevent = (ind) => {
//     // alert("Working");
//     const newlist = event.filter(item => item._id !== ind)
//     setEvent(newlist)

//     Axios.delete("http://localhost:3000/delevent/" + ind, {
//     headers: {
//       Authorization: "Bearer " + localStorage.getItem("token")
//     }
//   })
//       .then(console.log("record has been Deleted"));
//   }

//   ////////////////////////////////////element ///////////////////////

//   //////////////////////////////////progressbar //////////////////////
//   const delprogressbar = (ind) => {
//     // alert("Working");
//     const newlist = progressbar.filter(item => item._id !== ind)
//     setProgressbar(newlist)

//     Axios.delete("http://localhost:3000/delprogress/" + ind)
//       .then(console.log("record has been Deleted"));
//   }
//   /////////////////////////////////end /////////////////////////
//   //////////////////////////////////accordion //////////////////
//   const delaccordion = (ind) => {
//     // alert("Working");
//     const newlist = accordion.filter(item => item._id !== ind)
//     setAccordion(newlist)

//     Axios.delete("http://localhost:3000/delaccordion/" + ind)
//       .then(console.log("record has been Deleted"));
//   }

//   ///////////////////////////////////end ///////////////////////////
//   ////////////////////////////////////loader ////////////////////////
//   const delloader = (ind) => {
//     // alert("Working");
//     const newlist = loader.filter(item => item._id !== ind)
//     setLoader(newlist)

//     Axios.delete("http://localhost:3000/delloader/" + ind)
//       .then(console.log("record has been Deleted"));
//   }
//   ///////////////////////////////////////////end ///////////////////
//   ///////////////////////////////////////////milestone /////////////////
//   const delmilestone = (ind) => {
//     // alert("Working");
//     const newlist = milestone.filter(item => item._id !== ind)
//     setMilestone(newlist)

//     Axios.delete("http://localhost:3000/delmilestone/" + ind)
//       .then(console.log("record has been Deleted"));
//   }
//   /////////////////////////////////////////////end //////////////////////////////
//   ///////////////////////////////////////////iconbox /////////////////////////////
//   const deliconbox = (ind) => {
//     // alert("Working");
//     const newlist = iconbox.filter(item => item._id !== ind)
//     setIconbox(newlist)

//     Axios.delete("http://localhost:3000/deliconbox/" + ind)
//       .then(console.log("record has been Deleted"));
//   }
//   ///////////////////////////////////////////end ////////////////////////////////////
//   /////////////////////////////////////////////news ///////////////////////////////////
//   //////////////////////////////////////////////newspost ////////////////////////////////
//   const delnewspost = (ind) => {
//     // alert("Working");
//     const newlist = newspost.filter(item => item._id !== ind)
//     setNewspost(newlist)

//     Axios.delete("http://localhost:3000/delnewspost/" + ind, {
//     headers: {
//       Authorization: "Bearer " + localStorage.getItem("token")
//     }
//   })
//       .then(console.log("record has been Deleted"));
//   }

//   //////////////////////////////////////end /////////////////////////
//   /////////////////////////////////////latestnews ////////////////////
//   const delLatestnews = (ind) => {
//     // alert("Working");
//     const newlist = latestnews.filter(item => item._id !== ind)
//     setlatestnew(newlist)

//     Axios.delete("http://localhost:3000/delLatestnews/" + ind, {
//     headers: {
//       Authorization: "Bearer " + localStorage.getItem("token")
//     }
//   })
//       .then(console.log("record has been Deleted"));
//   }

//   //////////////////////////////////end ////////////////////////////////
//   /////////////////////////////////////contact /////////////////////////
//   const delcontact = (ind) => {
//     // alert("Working");
//     const newlist = contact.filter(item => item._id !== ind)
//     setContact(newlist)

//     Axios.delete("http://localhost:3000/delcontact/" + ind, {
//     headers: {
//       Authorization: "Bearer " + localStorage.getItem("token")
//     }
//   })
//       .then(console.log("record has been Deleted"));
//   }
//   ////////////////////////////////////end ////////////////////////
//   ////////////////////////////teacher ///////////////////////////////

//   const delteacher = (ind) => {
//     // alert("Working");
//     const newlist = teacher.filter(item => item._id !== ind)
//     setTeacher(newlist)

//     Axios.delete("http://localhost:3000/delteacher/" + ind, {
//     headers: {
//       Authorization: "Bearer " + localStorage.getItem("token")
//     }
//   })
//       .then(console.log("record has been Deleted"));
//   }
//   //////////////////////////////////////////end //////////////////////////
//   ////////////////////////////teacher become /////////////////////////////
//   const delbecome = (ind) => {
//     // alert("Working");
//     const newlist = become.filter(item => item._id !== ind)
//     setBecome(newlist)

//     Axios.delete("http://localhost:3000/delbecome/" + ind, {
//     headers: {
//       Authorization: "Bearer " + localStorage.getItem("token")
//     }
//   })
//       .then(console.log("record has been Deleted"));
//   }
//   //////////////////////////////////////////////////////////////////////////////

//   return (
//     <>
//       <div className='main'></div>
//       <table style={{ borderSpacing: "15px" }}>
//         <thead style={{ background: "teal", color: "white" }}>
//           <tr>
//             <th>ID</th><th>TITLE</th><th>ICON</th><th>DELETE</th><th>EDIT</th>
//           </tr>
//         </thead>
//         <tbody style={{ background: "crimson", color: "white" }}>
//           {
//             hero.map((item) => {
//               return <tr>
//                 <td>{item._id}</td>
//                 <td>{item.title}</td>
//                 <td>{item.icon}</td>
//                 <td><a href='#' onClick={() => dodel(item._id)}>delete</a></td>
//                 <td><a href={"/updatehero/" + item._id}>Edit</a></td>
//               </tr>
//             })
//           }
//         </tbody>
//         <tfoot style={{ background: "gray", color: "black" }}>

//         </tfoot>
//       </table>


//       {/* //////////////////////////////POPLAR COURSES /////////////////////////////////// */}


//       <table style={{ borderSpacing: "15px" }}>
//         <thead style={{ background: "teal", color: "white" }}>
//           <tr>
//             <th>ID</th><th>SRC</th> <th>TITLE</th> <th>SUBTITLE</th><th>SUBSRC</th> <th>NAME</th><th>PRICE</th><th>AUTHOR</th><th>DELETE</th><th>EDITE</th>

//           </tr>
//         </thead>

//         <tbody style={{ background: "crimson", color: "white" }}>

//           {
//             courses.map((v) => {
//               return (

//                 <tr>
//                   <td> {v._id} </td><td>{v.src}</td><td>{v.title}</td><td>{v.subtitle}</td><td>{v.subsrc}</td><td>{v.name}</td><td>{v.price}</td><td>{v.author}</td>
//                   <td><a href='#' onClick={() => delcourse(v._id)}>delete</a></td>
//                   <td><a href={"/updatecourse/" + v._id}>Edit</a></td>



//                 </tr>
//               )

//             })
//           }



//         </tbody>
//         <tfoot >

//         </tfoot>
//       </table>

//       {/* /////////////////////////////register /////////////////////     */}
//       {/* <div  className='main'></div>  */}
//       <table style={{ borderSpacing: "15px" }}>
//         <thead style={{ background: "teal", color: "white" }}>
//           <tr>
//             <th>ID</th><th>TITLE</th><th>PARAGRAPH</th><th>LINK</th> <th>DELETE</th><th>EDIT</th>
//           </tr>
//         </thead>
//         <tbody style={{ background: "crimson", color: "white" }}>
//           {
//             register.map((item) => {
//               return <tr>
//                 <td>{item._id}</td>
//                 <td>{item.title}</td>
//                 <td>{item.paragraph}</td>
//                 <td>{item.address}</td>
//                 <td><a href='#' onClick={() => delregister(item._id)}>delete</a></td>
//                  <td><a href={"/msingleregister/" + item._id}>Edit</a></td>

//               </tr>
//             })
//           }
//         </tbody>
//         <tfoot style={{ background: "gray", color: "black" }}>

//         </tfoot>
//       </table>


//       {/* //////////////////////////////SERVICES //////////////////////////// */}
//       {/* <div  className='main'></div>  */}
//       <table style={{ borderSpacing: "15px" }}>
//         <thead style={{ background: "teal", color: "white" }}>
//           <tr>
//             <th>ID</th><th>SRC</th><th>TITLE</th><th>PARAGRAPH</th> <th>DELETE</th><th>EDIT</th>
//           </tr>
//         </thead>
//         <tbody style={{ background: "crimson", color: "white" }}>
//           {
//             services.map((item) => {
//               return <tr>
//                 <td>{item._id}</td>
//                 <td>{item.src}</td>
//                 <td>{item.title}</td>
//                 <td>{item.para}</td>
//                 <td><a href='#' onClick={() => delservice(item._id)}>delete</a></td>
//                 <td><a href={"/msingleservice/" + item._id}>Edit</a></td>
//               </tr>
//             })
//           }
//         </tbody>
//         <tfoot style={{ background: "gray", color: "black" }}>

//         </tfoot>
//       </table>


//       {/* /////////////////////// TESTIMONIALS ./////////////////////////    */}
//       {/* <div  className='main'></div>  */}
//       <table style={{ borderSpacing: "15px" }}>
//         <thead style={{ background: "teal", color: "white" }}>
//           <tr>
//             <th>ID</th><th>COMMA</th><th>PARA</th><th>SRC</th> <th>TITLE</th><th>SUBTITLE</th><th>DELETE</th><th>EDITE</th>
//           </tr>
//         </thead>
//         <tbody style={{ background: "crimson", color: "white" }}>
//           {
//             testimonial.map((item) => {
//               return <tr>
//                 <td>{item._id}</td>
//                 <td>{item.comma}</td>
//                 <td>{item.para}</td>
//                 <td>{item.src}</td>
//                 <td>{item.title}</td>
//                 <td>{item.subtitle}</td>
//                 <td><a href='#' onClick={() => deltestimonial(item._id)}>delete</a></td>
//                 <td><a href={"/msingletestimonial/" + item._id}>Edit</a></td>
//               </tr>
//             })
//           }
//         </tbody>
//         <tfoot style={{ background: "gray", color: "black" }}>

//         </tfoot>
//       </table>
//       {/* /////////////////////EVENT //////////////////////// */}
//       {/* <div  className='main'></div>  */}
//       <table style={{ borderSpacing: "15px" }}>
//         <thead style={{ background: "teal", color: "white" }}>
//           <tr>
//             <th>ID</th><th>NUMBER</th><th>MONTH</th><th>TITLE</th> <th>SUBTITLE</th><th>PARA</th><th>SRC</th><th>DELETE</th><th>EDITE</th>
//           </tr>
//         </thead>
//         <tbody style={{ background: "crimson", color: "white" }}>
//           {
//             event.map((item) => {
//               return <tr>
//                 <td>{item._id}</td>
//                 <td>{item.number}</td>
//                 <td>{item.month}</td>
//                 <td>{item.title}</td>
//                 <td>{item.subtitle}</td>
//                 <td>{item.para}</td>
//                 <td>{item.src}</td>
//                 <td><a href='#' onClick={() => delevent(item._id)}>delete</a></td>
//                 <td><a href={"/msingleevent/" + item._id}>Edit</a></td>
//               </tr>
//             })
//           }
//         </tbody>
//         <tfoot style={{ background: "gray", color: "black" }}>

//         </tfoot>
//       </table>

//       {/* /////////////////////////////ELEMENT PROGRESSBAR ///////////////////// */}
//       <table style={{ borderSpacing: "15px" }}>
//         <thead style={{ background: "teal", color: "white" }}>
//           <tr>
//             <th>ID</th><th>TITLE</th><th>NUMBER</th><th>DELETE</th><th>EDITE</th>
//           </tr>
//         </thead>
//         <tbody style={{ background: "crimson", color: "white" }}>
//           {
//             progressbar.map((item) => {
//               return <tr>
//                 <td>{item._id}</td>
//                 <td>{item.title}</td>
//                 <td>{item.number}</td>
//                 <td><a href='#' onClick={() => delprogressbar(item._id)}>delete</a></td>
//                 <td><a href='#'>EDITE</a></td>
//               </tr>
//             })
//           }
//         </tbody>
//         <tfoot style={{ background: "gray", color: "black" }}>

//         </tfoot>
//       </table>

//       {/* ////////////////////////////ACCORDION .//////////////////////////// */}

//       <table style={{ borderSpacing: "15px" }}>
//         <thead style={{ background: "teal", color: "white" }}>
//           <tr>
//             <th>ID</th><th>TITLE</th><th>PARAGRAPH</th><th>DELETE</th><th>EDITE</th>
//           </tr>
//         </thead>
//         <tbody style={{ background: "crimson", color: "white" }}>
//           {
//             accordion.map((item) => {
//               return <tr>
//                 <td>{item._id}</td>
//                 <td>{item.title}</td>
//                 <td>{item.para}</td>
//                 <td><a href='#' onClick={() => delaccordion(item._id)}>delete</a></td>
//                 <td><a href='#'>EDITE</a></td>
//               </tr>
//             })
//           }
//         </tbody>
//         <tfoot style={{ background: "gray", color: "black" }}>

//         </tfoot>
//       </table>

//       {/* ////////////////////////////////LOADERS ////////////////////////  */}
//       <table style={{ borderSpacing: "15px" }}>
//         <thead style={{ background: "teal", color: "white" }}>
//           <tr>
//             <th>ID</th><th>TITLE</th><th>SUBTITLE</th><th>NUMBER</th><th>DELETE</th><th>EDITE</th>
//           </tr>
//         </thead>
//         <tbody style={{ background: "crimson", color: "white" }}>
//           {
//             loader.map((item) => {
//               return <tr>
//                 <td>{item._id}</td>
//                 <td>{item.title}</td>
//                 <td>{item.subtitle}</td>
//                 <td>{item.number}</td>
//                 <td><a href='#' onClick={() => delloader(item._id)}>delete</a></td>
//                 <td><a href='#'>EDITE</a></td>
//               </tr>
//             })
//           }
//         </tbody>
//         <tfoot style={{ background: "gray", color: "black" }}>

//         </tfoot>
//       </table>

//       {/* ///////////////////MILESTONE ////////////////////// */}
//       <table style={{ borderSpacing: "15px" }}>
//         <thead style={{ background: "teal", color: "white" }}>
//           <tr>
//             <th>ID</th><th>SRC</th><th>NUMBER</th><th>TITLE</th><th>DELETE</th><th>EDITE</th>
//           </tr>
//         </thead>
//         <tbody style={{ background: "crimson", color: "white" }}>
//           {
//             milestone.map((item) => {
//               return <tr>
//                 <td>{item._id}</td>
//                 <td>{item.src}</td>
//                 <td>{item.number}</td>
//                 <td>{item.title}</td>
//                 <td><a href='#' onClick={() => delmilestone(item._id)}>delete</a></td>
//                 <td><a href='#'>EDITE</a></td>
//               </tr>
//             })
//           }
//         </tbody>
//         <tfoot style={{ background: "gray", color: "black" }}>

//         </tfoot>
//       </table>

//       {/* ////////////////////ICONBOX //////////////////// */}
//       <table style={{ borderSpacing: "15px" }}>
//         <thead style={{ background: "teal", color: "white" }}>
//           <tr>
//             <th>ID</th><th>SRC</th><th>HEADING</th><th>PARAGRAPH</th><th>DELETE</th><th>EDITE</th>
//           </tr>
//         </thead>
//         <tbody style={{ background: "crimson", color: "white" }}>
//           {
//             iconbox.map((item) => {
//               return <tr>
//                 <td>{item._id}</td>
//                 <td>{item.src}</td>
//                 <td>{item.heading}</td>
//                 <td>{item.para}</td>
//                 <td><a href='#' onClick={() => deliconbox(item._id)}>delete</a></td>
//                 <td><a href='#'>EDITE</a></td>
//               </tr>
//             })
//           }
//         </tbody>
//         <tfoot style={{ background: "gray", color: "black" }}>

//         </tfoot>
//       </table>

//       {/* ////////////////////////////NEWSPOST ////////////////////// */}
//       <table style={{ borderSpacing: "2px" }}>
//         <thead style={{ background: "teal", color: "white" }}>
//           <tr>
//             <th>ID</th><th>SRC</th><th>NUMBER</th><th>MONTH</th><th>TITLE</th><th>SUBTITLE</th><th>SLASH</th><th>COMMENT</th><th>PARAGRAPH</th><th>BUTTON</th><th>CATEGORY</th><th>DELETE</th><th>EDIT</th>
//           </tr>
//         </thead>
//         <tbody style={{ background: "crimson", color: "white", fontSize: "15px" }}>
//           {
//             newspost.map((item) => {
//               return <tr>
//                 <td>{item._id}</td>
//                 <td>{item.src}</td>
//                 <td>{item.number}</td>
//                 <td>{item.month}</td>
//                 <td>{item.title}</td>
//                 <td>{item.subtitle}</td>
//                 <td>{item.slash}</td>
//                 <td>{item.comment}</td>
//                 <td>{item.para}</td>
//                 <td>{item.button}</td>
//                 <td>{item.category}</td>
//                 <td><a href='#' onClick={() => delnewspost(item._id)}>delete</a></td>
//                 <td><a href={"/msinglenewspost/" + item._id}>Edit</a></td>
//               </tr>
//             })
//           }
//         </tbody>
//         <tfoot style={{ background: "gray", color: "black" }}>

//         </tfoot>
//       </table>

//       {/* ////////////////////////////////LATESTNEWS ////////////////////////// */}

//       <table style={{ borderSpacing: "15px" }}>
//         <thead style={{ background: "teal", color: "white" }}>
//           <tr>
//             <th>ID</th><th>SRC</th><th>TITLE</th><th>SUBTITLE</th><th>COMMENT</th><th>DELETE</th><th>EDITE</th>
//           </tr>
//         </thead>
//         <tbody style={{ background: "crimson", color: "white" }}>
//           {
//             latestnews.map((item) => {
//               return <tr>
//                 <td>{item._id}</td>
//                 <td>{item.src}</td>
//                 <td>{item.title}</td>
//                 <td>{item.subtitle}</td>
//                 <td>{item.comment}</td>
//                 <td><a href='#' onClick={() => delLatestnews(item._id)}>delete</a></td>
//                  <td><a href={"/msinglelatestnews/" + item._id}>Edit</a></td>
//               </tr>
//             })
//           }
//         </tbody>
//         <tfoot style={{ background: "gray", color: "black" }}>

//         </tfoot>
//       </table>

//       {/* //////////////////////////CONTACT //////////////////////// */}
//       <table style={{ borderSpacing: "3px" }}>
//         <thead style={{ background: "teal", color: "white" }}>
//           <tr>
//             <th>ID</th><th>HEADING</th><th>PARAGRAPH</th><th>ICON</th><th>LOCATION</th><th>ICON</th><th>NUMBER</th><th>ICON</th><th>MESSAGE</th><th>DELETE</th><th>EDIT</th>
//           </tr>
//         </thead>
//         <tbody style={{ background: "crimson", color: "white" }}>
//           {
//             contact.map((item) => {
//               return <tr>
//                 <td>{item._id}</td>
//                 <td>{item.heading}</td>
//                 <td>{item.para}</td>
//                 <td>{item.icon1}</td>
//                 <td>{item.location}</td>
//                 <td>{item.icon2}</td>
//                 <td>{item.number}</td>
//                 <td>{item.icon3}</td>
//                 <td>{item.message}</td>
//                 <td><a href='#' onClick={() => delcontact(item._id)}>delete</a></td>
//                  <td><a href={"/msinglecontact/" + item._id}>Edit</a></td>
//               </tr>
//             })
//           }
//         </tbody>
//         <tfoot style={{ background: "gray", color: "black" }}>

//         </tfoot>
//       </table>
//       {/* ////////////////////////////////////////////teacher ///////////////////////// */}
//       <table style={{ borderSpacing: "10px" }}>
//         <thead style={{ background: "teal", color: "white" }}>
//           <tr>
//             <th>ID</th><th>NUMBER</th><th>SRC</th><th>TITLE</th><th>NAME</th><th>ICON</th><th>ICON</th><th>ICON</th><th>ICON</th><th>ICON</th><th>DELETE</th><th>EDIT</th>
//           </tr>
//         </thead>
//         <tbody style={{ background: "crimson", color: "white" }}>
//           {
//             teacher.map((item) => {
//               return <tr>
//                 <td>{item._id}</td>
//                 <td>{item.number}</td>
//                 <td>{item.src}</td>
//                 <td>{item.title}</td>
//                 <td>{item.name}</td>
//                 <td>{item.icon1}</td>
//                 <td>{item.icon2}</td>
//                 <td>{item.icon3}</td>
//                 <td>{item.icon4}</td>
//                 <td>{item.icon5}</td>
//                 <td><a href='#' onClick={() => delteacher(item._id)}>delete</a></td>
//                 <td><a href={"/msingleteacher/" + item._id}>Edit</a></td>
//               </tr>
//             })
//           }
//         </tbody>
//         <tfoot style={{ background: "gray", color: "black" }}>

//         </tfoot>
//       </table>
//       {/* ///////////////////////////////////teacher become ///////////////////////////// */}
//       <table style={{ borderSpacing: "10px" }}>
//         <thead style={{ background: "teal", color: "white" }}>
//           <tr>
//             <th>ID</th><th>TITLE</th><th>PARAGRAPH</th><th>BUTTON</th><th>SRC</th><th>DELETE</th><th>EDIT</th>
//           </tr>
//         </thead>
//         <tbody style={{ background: "crimson", color: "white" }}>
//           {
//             become.map((item) => {
//               return <tr>
//                 <td>{item._id}</td>
//                 <td>{item.title}</td>
//                 <td>{item.para}</td>
//                 <td>{item.button}</td>
//                 <td>{item.src}</td>

//                 <td><a href='#' onClick={() => delbecome(item._id)}>delete</a></td>
//                 <td><a href={"/msinglebecome/" + item._id}>Edit</a></td>
//               </tr>
//             })
//           }
//         </tbody>
//         <tfoot style={{ background: "gray", color: "black" }}>

//         </tfoot>
//       </table>

//     </>
//   )
// }
