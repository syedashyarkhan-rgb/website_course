import { useState ,useEffect} from "react";
// import Mainitem from "./Service";
import Axios from "axios";

export default function Services(){
	const [services,setservices]=useState([]);
	useEffect(()=>{
        Axios.get("https://website-course-j357.vercel.app/mservice")
        .then(res => {setservices(res.data.data)})
        },[])

    return(
        <>
        <div className="services page_section">
		
		<div className="container">
			<div className="row">
				<div className="col">
					<div className="section_title text-center">
						<h1>Our Services</h1>
					</div>
				</div>
			</div>

			

			<div className="row services_row">
                   
				   {
				services.map((val)=>{
                   return<div className="col-lg-4 service_item text-left d-flex flex-column align-items-start justify-content-start">
					<div className="icon_container d-flex flex-column justify-content-end">
						<img src={"images/"+val.src} alt="" />
					</div>
					<h3>{val.title}</h3>
					<p> {val.para} </p>
				</div>

				})
			}
				

				{/* <div className="col-lg-4 service_item text-left d-flex flex-column align-items-start justify-content-start">
					<div className="icon_container d-flex flex-column justify-content-end">
						<img src="images/exam.svg" alt="" />
					</div>
					<h3>Indoor Courses</h3>
					<p>In aliquam, augue a gravida rutrum, ante nisl fermentum nulla, vitae tempor nisl ligula vel nunc. Proin quis mi malesuada, finibus tortor fermentum.</p>
				</div> */}

				{/* <div className="col-lg-4 service_item text-left d-flex flex-column align-items-start justify-content-start">
					<div className="icon_container d-flex flex-column justify-content-end">
						<img src="images/books.svg" alt="" />
					</div>
					<h3>Amazing Library</h3>
					<p>In aliquam, augue a gravida rutrum, ante nisl fermentum nulla, vitae tempor nisl ligula vel nunc. Proin quis mi malesuada, finibus tortor fermentum.</p>
				</div> */}

				{/* <div className="col-lg-4 service_item text-left d-flex flex-column align-items-start justify-content-start">
					<div className="icon_container d-flex flex-column justify-content-end">
						<img src="images/professor.svg" alt="" />
					</div>
					<h3>Exceptional Professors</h3>
					<p>In aliquam, augue a gravida rutrum, ante nisl fermentum nulla, vitae tempor nisl ligula vel nunc. Proin quis mi malesuada, finibus tortor fermentum.</p>
				</div> */}

				{/* <div className="col-lg-4 service_item text-left d-flex flex-column align-items-start justify-content-start">
					<div className="icon_container d-flex flex-column justify-content-end">
						<img src="images/blackboard.svg" alt="" />
					</div>
					<h3>Top Programs</h3>
					<p>In aliquam, augue a gravida rutrum, ante nisl fermentum nulla, vitae tempor nisl ligula vel nunc. Proin quis mi malesuada, finibus tortor fermentum.</p>
				</div> */}

				{/* <div className="col-lg-4 service_item text-left d-flex flex-column align-items-start justify-content-start">
					<div className="icon_container d-flex flex-column justify-content-end">
						<img src="images/mortarboard.svg" alt="" />
					</div>
					<h3>Graduate Diploma</h3>
					<p>In aliquam, augue a gravida rutrum, ante nisl fermentum nulla, vitae tempor nisl ligula vel nunc. Proin quis mi malesuada, finibus tortor fermentum.</p>
				</div> */}

			</div>
		</div>
	</div>
        
        </>
    )
}