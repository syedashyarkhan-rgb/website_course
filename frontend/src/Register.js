// import Regitem from "./Reg";
import { useState ,useEffect} from "react";
// import Search from "./Registersearch";
import Axios from "axios";
import { useNavigate } from 'react-router-dom';


export default function Register(){
	const [Regitem,setRegitem]=useState([]);
	const [search,setSearch]=useState("")
	

	  const navigate = useNavigate();


	useEffect(()=>{
        Axios.get("https://website-course-j357.vercel.app/mregister")
        .then(res => {setRegitem(res.data.data)})
        },[])


	function docall()
	{
		navigate('/searchpage/'+search); 
	}



    return(
		
        <>
		
        
        <div className="register">

		<div className="container-fluid">
			
			<div className="row row-eq-height">
				<div className="col-lg-6 nopadding">
					
					
					{/* <!-- Register --> */}

					{
						Regitem.map((val)=>{
							return <div className="register_section d-flex flex-column align-items-center justify-content-center">
						<div className="register_content text-center">
							<h1 className="register_title"> {val.title} </h1>
							<p className="register_text"> {val.paragraph} </p>
							<div className="button button_1 register_button mx-auto trans_200"><a href="/"> {val.address} </a></div>
						</div>
					</div>
						})
					}
					

					

				</div>

				<div className="col-lg-6 nopadding">
					
					

					
							 <div className="search_section d-flex flex-column align-items-center justify-content-center">
						<div className="searchbackground" style={{backgroundImage:"url(images/searchbackground.jpg)"}}></div>
						<div className="search_content text-center">
							<h1 className="search_title">Search for your course  </h1>
							{/* <form id="search_form" className="search_form" action="post"> */}
								<input id="search_form_name" className="input_field search_form_name" type="text" value={search}  onChange={(e)=>{setSearch(e.target.value)}} placeholder="Course Name" required="required" data-error="Course name is required." />
								<input id="search_form_category" className="input_field search_form_category" type="text" placeholder="Categor" />
								<input id="search_form_degree" className="input_field search_form_degree" type="text" placeholder=  "Degree" />
								<button onClick={docall} id="search_submit_button" type="submit" className="search_submit_button trans_200" value="Submit" > search course </button>
							
						</div> 
					</div>
						
					

				</div>
			</div>
		</div>
	</div>
        
        </>
    )
}