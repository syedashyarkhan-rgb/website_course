// // import { useState,useEffect } from "react"
// // import Axios from "axios"

// // // import testimonialitems from "./testimonial.jsx"
// // export default function Testimonials(){
// // 	const [testimonials,settestimonials]=useState([])

// // 	useEffect(()=>{
// //         Axios.get("https://website-course-j357.vercel.app/mTestimonial")
// //         .then(res => {settestimonials(res.data.data)})
// //         },[])
// //     return(
// //         <>
// //         <div className="testimonials page_section">
// // 		<div className="testimonials_background" style={{backgroundImage:"url(images/testimonials_background.jpg)"}}></div>
// // 		<div className="testimonials_background_container prlx_parent">
// // 			<div className="testimonials_background prlx" style={{backgroundImage:"url(images/testimonials_background.jpg)"}}></div>
// // 		</div>
// // 		<div className="container">

// // 			<div className="row">
// // 				<div className="col">
// // 					<div className="section_title text-center">
// // 						<h1>What our students say</h1>
// // 					</div>
// // 				</div>
// // 			</div>

// // 			<div className="row">
// // 				<div className="col-lg-10 offset-lg-1">
					
// // 					<div className="testimonials_slider_container">

// // 						{/* <!-- Testimonials Slider --> */}
// // 						<div className="owl-carousel owl-theme testimonials_slider">
// // 							{ testimonials.map((val)=>{
// // 								return( <div className="owl-item">

// // 								<div className="testimonials_item text-center">
// // 									<div className="quote">{val.comma}</div>
// // 									<p className="testimonials_text">{val.para}</p>
// // 									<div className="testimonial_user">
// // 										<div className="testimonial_image mx-auto">
// // 											<img src={"images/" +val.src} alt="" />
// // 										</div>
// // 										<div className="testimonial_name"> {val.title} </div>
// // 										<div className="testimonial_title"> {val.subtitle} </div>
// // 									</div>
// // 								</div>
// // 							</div>
// // 								)
// // 							})}
// // 							{/* <!-- Testimonials Item --> */}
							

// // 							{/* <!-- Testimonials Item --> */}
// // 							{/* <div className="owl-item">
// // 								<div className="testimonials_item text-center">
// // 									<div className="quote">“</div>
// // 									<p className="testimonials_text">In aliquam, augue a gravida rutrum, ante nisl fermentum nulla, vitae tempor nisl ligula vel nunc. Proin quis mi malesuada, finibus tortor fermentum.In aliquam, augue a gravida rutrum, ante nisl fermentum nulla, vitae tempor nisl ligula vel nunc. Proin quis mi malesuada, finibus tortor fermentum.</p>
// // 									<div className="testimonial_user">
// // 										<div className="testimonial_image mx-auto">
// // 											<img src="images/testimonials_user.jpg" alt="" />
// // 										</div>
// // 										<div className="testimonial_name">james cooper</div>
// // 										<div className="testimonial_title">Graduate Student</div>
// // 									</div>
// // 								</div>
// // 							</div> */}

// // 							{/* <!-- Testimonials Item --> */}
// // 							{/* <div className="owl-item">
// // 								<div className="testimonials_item text-center">
// // 									<div className="quote">“</div>
// // 									<p className="testimonials_text">In aliquam, augue a gravida rutrum, ante nisl fermentum nulla, vitae tempor nisl ligula vel nunc. Proin quis mi malesuada, finibus tortor fermentum.In aliquam, augue a gravida rutrum, ante nisl fermentum nulla, vitae tempor nisl ligula vel nunc. Proin quis mi malesuada, finibus tortor fermentum.</p>
// // 									<div className="testimonial_user">
// // 										<div className="testimonial_image mx-auto">
// // 											<img src="images/testimonials_user.jpg" alt="" />
// // 										</div>
// // 										<div className="testimonial_name">james cooper</div>
// // 										<div className="testimonial_title">Graduate Student</div>
// // 									</div>
// // 								</div>
// // 							</div> */}

// // 						</div>

// // 					</div>
// // 				</div>
// // 			</div>

// // 		</div>
// // 	</div>
        
// //         </>
// //     )
// // }


// import { useState, useEffect } from "react";
// import Axios from "axios";

// export default function Testimonials() {

//     const [testimonials, settestimonials] = useState([]);

//     useEffect(() => {
//         Axios.get("https://website-course-j357.vercel.app/mTestimonial")
//             .then(res => {
//                 settestimonials(res.data.data);
//             })
//             .catch(err => {
//                 console.log(err);
//             });
//     }, []);

//     return (
//         <>
//             <div className="testimonials page_section">

//                 <div className="testimonials_background_container prlx_parent">
//                     <div
//                         className="testimonials_background prlx"
//                         style={{
//                             backgroundImage: "url(images/testimonials_background.jpg)"
//                         }}
//                     ></div>
//                 </div>

//                 <div className="container">

//                     <div className="row">
//                         <div className="col">
//                             <div className="section_title text-center">
//                                 <h1>What our students say</h1>
//                             </div>
//                         </div>
//                     </div>

//                     <div className="row">
//                         <div className="col-lg-10 offset-lg-1">

//                             <div className="testimonials_slider_container">

//                                 <div className="owl-carousel owl-theme testimonials_slider">

//                                     {testimonials.map((val, index) => (

//                                         <div key={index}>
                                            
//                                             <div className="testimonials_item text-center">

//                                                 <div className="quote">
//                                                     {val.comma}
//                                                 </div>

//                                                 <p className="testimonials_text">
//                                                     {val.para}
//                                                 </p>

//                                                 <div className="testimonial_user">

//                                                     <div className="testimonial_image mx-auto">
//                                                         <img
//                                                             src={"images/" + val.src}
//                                                             alt={val.title}
//                                                         />
//                                                     </div>

//                                                     <div className="testimonial_name">
//                                                         {val.title}
//                                                     </div>

//                                                     <div className="testimonial_title">
//                                                         {val.subtitle}
//                                                     </div>

//                                                 </div>

//                                             </div>

//                                         </div>

//                                     ))}

//                                 </div>

//                             </div>

//                         </div>
//                     </div>

//                 </div>

//             </div>
//         </>
//     );
// }



import { useState, useEffect } from "react";
import Axios from "axios";
import "./Testimonials.css"

export default function Testimonials() {

    const [testimonials, settestimonials] = useState([]);
    const [current, setCurrent] = useState(0);

    useEffect(() => {

        Axios.get("https://website-course-j357.vercel.app/mTestimonial")
            .then(res => {
                settestimonials(res.data.data || []);
            })
            .catch(err => {
                console.log(err);
            });

    }, []);

    const nextTestimonial = () => {
        setCurrent((prev) =>
            prev === testimonials.length - 1 ? 0 : prev + 1
        );
    };

    const previousTestimonial = () => {
        setCurrent((prev) =>
            prev === 0 ? testimonials.length - 1 : prev - 1
        );
    };

    if (testimonials.length === 0) {
        return null;
    }

    const testimonial = testimonials[current];

    return (
        <>
            <div className="testimonials page_section">

                <div
                    className="testimonials_background"
                    style={{
                        backgroundImage:
                            "url(images/testimonials_background.jpg)"
                    }}
                ></div>

                <div className="testimonials_background_container prlx_parent">
                    <div
                        className="testimonials_background prlx"
                        style={{
                            backgroundImage:
                                "url(images/testimonials_background.jpg)"
                        }}
                    ></div>
                </div>

                <div className="container">

                    {/* Heading */}
                    <div className="row">
                        <div className="col">
                            <div className="section_title text-center">
                                <h1>What Our Students Say</h1>
                            </div>
                        </div>
                    </div>

                    {/* Testimonial */}
                    <div className="row">
                        <div className="col-lg-10 offset-lg-1">

                            <div className="testimonial_slider_box">

                                {/* Previous Button */}
                                <button
                                    className="testimonial_arrow testimonial_prev"
                                    onClick={previousTestimonial}
                                    aria-label="Previous testimonial"
                                >
                                    &#10094;
                                </button>

                                <div className="testimonials_item text-center">

                                    {/* Quote */}
                                    <div className="quote">
                                        {testimonial.comma || "“"}
                                    </div>

                                    {/* Text */}
                                    <p className="testimonials_text">
                                        {testimonial.para}
                                    </p>

                                    {/* User */}
                                    <div className="testimonial_user">

                                        <div className="testimonial_image mx-auto">
                                            <img
                                                src={"images/" + testimonial.src}
                                                alt={testimonial.title}
                                            />
                                        </div>

                                        <div className="testimonial_name">
                                            {testimonial.title}
                                        </div>

                                        <div className="testimonial_title">
                                            {testimonial.subtitle}
                                        </div>

                                    </div>

                                </div>

                                {/* Next Button */}
                                <button
                                    className="testimonial_arrow testimonial_next"
                                    onClick={nextTestimonial}
                                    aria-label="Next testimonial"
                                >
                                    &#10095;
                                </button>

                            </div>

                            {/* Dots */}
                            <div className="testimonial_dots">

                                {testimonials.map((_, index) => (

                                    <button
                                        key={index}
                                        className={
                                            index === current
                                                ? "testimonial_dot active"
                                                : "testimonial_dot"
                                        }
                                        onClick={() => setCurrent(index)}
                                        aria-label={`Go to testimonial ${index + 1}`}
                                    ></button>

                                ))}

                            </div>

                        </div>
                    </div>

                </div>

            </div>
        </>
    );
}




