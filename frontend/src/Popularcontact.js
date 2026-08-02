import { useState, useEffect } from "react";
// import Contactform from "./Contactform";
// import Contactcorsesitem from "./Contactformcorses";
import Axios from "axios";

export default function Popularcontact() {
	// const [contactform,setcontactform]=useState([]);
	const [contactformcourses, setcontactformcourses] = useState([]);
	// useEffect(()=>{
	//     Axios.get("http://localhost:3000/contactform")
	//     .then(res => 
	// 		setcontactform(res.data))
	//     },[])
	useEffect(() => {
		Axios.get("https://website-course-j357.vercel.app/mcontact")
			.then(res => { setcontactformcourses(res.data.data) })
	}, [])
	return (

		<>
			<div className="contact">
				<div className="container">
					<div className="row">
						<div className="col-lg-8">

							{/* <!-- Contact Form --> */}
							<div className="contact_form">
								<div className="contact_title"> Get in touch </div>

								<div className="contact_form_container">
									<form action="post" >
										<input id="contact_form_name" className="input_field contact_form_name" type="text" placeholder="Name" required="required" data-error="Name is required." />
										<input id="contact_form_email" className="input_field contact_form_email" type="email" placeholder="E-mail" required="required" data-error="Valid email is required." />
										<textarea id="contact_form_message" className="text_field contact_form_message" name="message" placeholder="Message" required="required" data-error="Please, write us a message." ></textarea>
										<button id="contact_send_btn" type="button" className="contact_send_btn trans_200" value="Submit"> send message </button>
									</form>
								</div>
							</div>


						</div>
						{/* join corses */}

						{
							contactformcourses.map((ans) => {
								return <div className="col-lg-4">
									<div className="about">
										<div className="about_title"> {ans.heading} </div>
										<p className="about_text"> {ans.para} </p>

										<div className="contact_info">
											<ul>
												<li className="contact_info_item">
													<div className="contact_info_icon">
														<img src={"images/" + ans.icon1} alt="https://www.flaticon.com/authors/lucy-g" />
													</div>
													{ans.location}
												</li>
												<li className="contact_info_item">
													<div className="contact_info_icon">
														<img src={"images/" + ans.icon2} alt="https://www.flaticon.com/authors/lucy-g" />
													</div>
													{ans.number}
												</li>
												<li className="contact_info_item">
													<div className="contact_info_icon">
														<img src={"images/" + ans.icon3} alt="https://www.flaticon.com/authors/lucy-g" />
													</div> {ans.message}
												</li>
											</ul>
										</div>

									</div>
								</div>
							})
						}

					</div>

					{/* <!-- Google Map --> */}

					<div className="row">
						<div className="col">
							<div id="google_map">
								<div className="map_container">
									{/* <div id="map"></div> */}
									<iframe
										src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3307.553762200253!2d71.504493!3d34.003994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38d91719040e6af1%3A0xe967e0847b26ca4b!2sITSAWK%20IT%20Training%20Center!5e0!3m2!1sen!2s!4v1771405510172!5m2!1sen!2s"
										width="1260"
										height="650"
										style={{ border: 0 }}
										title="ITSAWK IT Training Center Location Map"
										allowFullScreen
										loading="lazy"
										referrerPolicy="no-referrer-when-downgrade"
									></iframe>
								</div>
							</div>
						</div>
					</div>

				</div>
			</div>


		</>
	)
}