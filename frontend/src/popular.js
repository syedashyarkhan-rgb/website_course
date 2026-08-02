// import Popularitem from "./Popularcourses.jsx"

import { useEffect, useState } from "react";
import Axios from "axios";

export default function Popular(){

	const [courses,setCourses] = useState([]);
	useEffect(()=>{
        Axios.get("https://website-course-j357.vercel.app/allcourses")
        .then(res => setCourses(res.data.data))
        },[])

    return(
        <>
       
        <div className="popular page_section">
		<div className="container">
			<div className="row">
				<div className="col">
					<div className="section_title text-center">
						<h1>Popular Courses</h1>
					</div>
				</div>
			</div>
			

			<div className="row course_boxes">
			
				{/* <!-- Popular Course Item --> */}
				{
				// 	Popularitem.map((val)=>{
                //     return <div className="col-lg-4 course_box">
				// 	<div className="card">
				// 		<img className="card-img-top" src={"images/"+val.src} alt="https://unsplash.com/@kellybrito" />
				// 		<div className="card-body text-center">
				// 			<div className="card-title"><a href="courses.html">{val.title}</a></div>
				// 			<div className="card-text">{val.subtitle}</div>
				// 		</div>
				// 		<div className="price_box d-flex flex-row align-items-center">
				// 			<div className="course_author_image">
				// 				<img src={"images/"+ val.subsrc} alt="https://unsplash.com/@mehdizadeh" />
				// 			</div>
				// 			<div className="course_author_name">{val.name} <span>{val.auther}</span></div>
				// 			<div className="course_price d-flex flex-column align-items-center justify-content-center"><span>$29</span></div>
				// 		</div>
				// 	</div>
				// </div>
				// 	
				courses.map((val)=>{
                    return <div className="col-lg-4 course_box">
						<div className="card">
							<img className="card-img-top" src={"images/"+val.src} alt="https://unsplash.com/@kellybrito" />
							<div className="card-body text-center">
								<div className="card-title"><a href="courses.html">{val.title}</a></div>
								<div className="card-text">{val.subtitle}</div>
							</div>
							<div className="price_box d-flex flex-row align-items-center">
								<div className="course_author_image">
									<img src={"images/"+ val.subsrc} alt="https://unsplash.com/@mehdizadeh" />
								</div>
								<div className="course_author_name">{val.name} <span>{val.auther}</span></div>
								<div className="course_price d-flex flex-column align-items-center justify-content-center"><span>{val.price} </span></div>
							</div>
						</div>
					</div>
						
					})
				}
			</div>
		</div>		
	</div>
        
        
        </>
    )
}