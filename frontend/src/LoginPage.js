
import { useState, useContext } from "react";   
import Axios from "axios";
import AuthContext from "./AuthContext";      
import { useNavigate } from "react-router-dom";


export default function LoginPage(){
	
	
	const [name,setName]=useState("")
	const [password,setPassword]=useState("")

	const {login} = useContext(AuthContext)
    const navigate = useNavigate()


	 const handleLogin = () => {
		Axios.post("https://website-course-j357.vercel.app/mlogin", {
            name,
            password
        })
        .then(res => {
            if (res.data.success) {
				

                login(res.data.token)   // ✅ TOKEN SAVE
				if (res.data.role === "admin") 
				{
                 navigate("/admin");
                } 
				else 
				{
                navigate("/dashboard");

				}
                alert("Login Success ✅");
                

            } else {
                alert("Wrong Credentials ❌");
            }
        });
	};

//     const handleLogin = () => {
// 		Axios.post("http://localhost:3000/mlogin", {
//   name,
//   password
// })
// .then(res => {
//   if (res.data.success) {
//     alert("Login Success ✅");
//   } else {
//     alert("Wrong Credentials ❌");
//   }
// });
// 	};

	

		
    return (

        <>
        <div className="contact">
		<div className="container">
			<div className="row">
				<div className="col-lg-12">
					
					{/* <!-- Contact Form --> */}
					 <div className="contact_form">
						<div className="contact_title"> Login </div>

						<div className="contact_form_container">
							<form action="post" >
								<input id="contact_form_name" className="input_field contact_form_name" type="text" value={name}  onChange={(e)=>{setName(e.target.value)}} placeholder= "Name" required="required" data-error="Name is required." />
								<input id="contact_form_name" className="input_field contact_form_name" value={password}  onChange={(e)=>{setPassword(e.target.value)}} type="password" placeholder= "Password" required="required" data-error="Password is required." />

								<button id="contact_send_btn" onClick={handleLogin} type="button" className="contact_send_btn trans_200" value="Submit"> Login </button>
							</form>
							<div className="card-body text-center">
							<div className="card-title"><a href="/mregister">Create an Account</a></div>
							
						
						</div>
						</div>
					</div>
						
						
				</div>
				{/* join corses */}
			</div>

			{/* <!-- Google Map --> */}

			

		</div>
	</div>
        
        
        </>
    )
}