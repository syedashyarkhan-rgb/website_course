// import { useState,useEffect } from "react"
// import Axios from "axios"

// // import testimonialitems from "./testimonial.jsx"
// export default function Testimonials(){
// 	const [testimonials,settestimonials]=useState([])

// 	useEffect(()=>{
//         Axios.get("https://website-course-j357.vercel.app/mTestimonial")
//         .then(res => {settestimonials(res.data.data)})
//         },[])
//     return(
//         <>
//         <div className="testimonials page_section">
// 		<div className="testimonials_background" style={{backgroundImage:"url(images/testimonials_background.jpg)"}}></div>
// 		<div className="testimonials_background_container prlx_parent">
// 			<div className="testimonials_background prlx" style={{backgroundImage:"url(images/testimonials_background.jpg)"}}></div>
// 		</div>
// 		<div className="container">

// 			<div className="row">
// 				<div className="col">
// 					<div className="section_title text-center">
// 						<h1>What our students say</h1>
// 					</div>
// 				</div>
// 			</div>

// 			<div className="row">
// 				<div className="col-lg-10 offset-lg-1">
					
// 					<div className="testimonials_slider_container">

// 						{/* <!-- Testimonials Slider --> */}
// 						<div className="owl-carousel owl-theme testimonials_slider">
// 							{ testimonials.map((val)=>{
// 								return( <div className="owl-item">

// 								<div className="testimonials_item text-center">
// 									<div className="quote">{val.comma}</div>
// 									<p className="testimonials_text">{val.para}</p>
// 									<div className="testimonial_user">
// 										<div className="testimonial_image mx-auto">
// 											<img src={"images/" +val.src} alt="" />
// 										</div>
// 										<div className="testimonial_name"> {val.title} </div>
// 										<div className="testimonial_title"> {val.subtitle} </div>
// 									</div>
// 								</div>
// 							</div>
// 								)
// 							})}
// 							{/* <!-- Testimonials Item --> */}
							

// 							{/* <!-- Testimonials Item --> */}
// 							{/* <div className="owl-item">
// 								<div className="testimonials_item text-center">
// 									<div className="quote">“</div>
// 									<p className="testimonials_text">In aliquam, augue a gravida rutrum, ante nisl fermentum nulla, vitae tempor nisl ligula vel nunc. Proin quis mi malesuada, finibus tortor fermentum.In aliquam, augue a gravida rutrum, ante nisl fermentum nulla, vitae tempor nisl ligula vel nunc. Proin quis mi malesuada, finibus tortor fermentum.</p>
// 									<div className="testimonial_user">
// 										<div className="testimonial_image mx-auto">
// 											<img src="images/testimonials_user.jpg" alt="" />
// 										</div>
// 										<div className="testimonial_name">james cooper</div>
// 										<div className="testimonial_title">Graduate Student</div>
// 									</div>
// 								</div>
// 							</div> */}

// 							{/* <!-- Testimonials Item --> */}
// 							{/* <div className="owl-item">
// 								<div className="testimonials_item text-center">
// 									<div className="quote">“</div>
// 									<p className="testimonials_text">In aliquam, augue a gravida rutrum, ante nisl fermentum nulla, vitae tempor nisl ligula vel nunc. Proin quis mi malesuada, finibus tortor fermentum.In aliquam, augue a gravida rutrum, ante nisl fermentum nulla, vitae tempor nisl ligula vel nunc. Proin quis mi malesuada, finibus tortor fermentum.</p>
// 									<div className="testimonial_user">
// 										<div className="testimonial_image mx-auto">
// 											<img src="images/testimonials_user.jpg" alt="" />
// 										</div>
// 										<div className="testimonial_name">james cooper</div>
// 										<div className="testimonial_title">Graduate Student</div>
// 									</div>
// 								</div>
// 							</div> */}

// 						</div>

// 					</div>
// 				</div>
// 			</div>

// 		</div>
// 	</div>
        
//         </>
//     )
// }


import { useState, useEffect } from "react";
import Axios from "axios";

export default function Testimonials() {

    const [testimonials, settestimonials] = useState([]);

    useEffect(() => {
        Axios.get("https://website-course-j357.vercel.app/mTestimonial")
            .then(res => {
                settestimonials(res.data.data);
            })
            .catch(err => {
                console.log(err);
            });
    }, []);

    return (
        <>
            <div className="testimonials page_section">

                <div className="testimonials_background_container prlx_parent">
                    <div
                        className="testimonials_background prlx"
                        style={{
                            backgroundImage: "url(images/testimonials_background.jpg)"
                        }}
                    ></div>
                </div>

                <div className="container">

                    <div className="row">
                        <div className="col">
                            <div className="section_title text-center">
                                <h1>What our students say</h1>
                            </div>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-lg-10 offset-lg-1">

                            <div className="testimonials_slider_container">

                                <div className="owl-carousel owl-theme testimonials_slider">

                                    {testimonials.map((val, index) => (

                                        <div key={index}>
                                            
                                            <div className="testimonials_item text-center">

                                                <div className="quote">
                                                    {val.comma}
                                                </div>

                                                <p className="testimonials_text">
                                                    {val.para}
                                                </p>

                                                <div className="testimonial_user">

                                                    <div className="testimonial_image mx-auto">
                                                        <img
                                                            src={"images/" + val.src}
                                                            alt={val.title}
                                                        />
                                                    </div>

                                                    <div className="testimonial_name">
                                                        {val.title}
                                                    </div>

                                                    <div className="testimonial_title">
                                                        {val.subtitle}
                                                    </div>

                                                </div>

                                            </div>

                                        </div>

                                    ))}

                                </div>

                            </div>

                        </div>
                    </div>

                </div>

            </div>
        </>
    );
}
