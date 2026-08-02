import { useState } from "react";
import Axios from "axios";

export default function UserRegister(){
	const[name,setName]=useState("")
	const[email,setEmail]=useState("")
	const[password,setPassword]=useState("")

	const handleRegister = () => {
		Axios.post("https://website-course-j357.vercel.app/userregister", {
			name,
			password,
			email
		})
		.then(res => {
			if (res.data.success) {
				alert("Registered ✅");
			}
		});
	};

	
    return (

        <>
        <div className="contact">
		<div className="container">
			<div className="row">
				<div className="col-lg-12">
					
					{/* <!-- Contact Form --> */}
					 <div className="contact_form"> <br/><br/>
						<div className="contact_title"> Register </div>

						<div className="contact_form_container">
							<form action="post" >
								<input id="contact_form_name" className="input_field contact_form_name" value={name}  onChange={(e)=>{setName(e.target.value)}} type="text" placeholder= "Name" required="required" data-error="Name is required." />
								<input id="contact_form_name" className="input_field contact_form_name" value={password}  onChange={(e)=>{setPassword(e.target.value)}} type="password" placeholder= "Password" required="required" data-error="Password is required." />
								<input id="contact_form_email" className="input_field contact_form_email" value={email}  onChange={(e)=>{setEmail(e.target.value)}} type="email" placeholder="Email Address" required="required" data-error="Valid email is required." />

								<button id="contact_send_btn" type="button" className="contact_send_btn trans_200"onClick={handleRegister} value="Submit"> Create Account </button>
							</form>
							<div className="card-body text-center">
							<div className="card-title"><a href="/mlogin">Alrady have an Account</a></div>
							
						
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