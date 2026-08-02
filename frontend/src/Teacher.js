import { useEffect, useState } from "react";
import Footer from "./Footer";
import Header from "./Header";
import MenuContainer from "./MenuContainer";
// import Myhouse from "./Myhouse";
import Axios  from "axios";

export default function Teacher(){
	const[teacher,setTeacher]=useState([]);
	const[become,setBecome]=useState([]);
	useEffect(()=>{
        Axios.get("https://website-course-j357.vercel.app/mteacher")
        .then(res => {setTeacher(res.data.data)})
        },[]) 
	useEffect(()=>{
        Axios.get("https://website-course-j357.vercel.app/mbecome")
        .then(res => {setBecome(res.data.data)})
        },[]) 
    return(
        <div className="super_container">

	{/* <!-- Header --> */}

	<Header />
	
	{/* <!-- Menu --> */}
	<MenuContainer />
	
	{/* <!-- Home --> */}

	<div class="home">
		<div className="home_background_container prlx_parent">
			<div className="home_background prlx" style={{backgroundImage:"url(images/teachers_background.jpg)"}}></div>
		</div>
		<div className="home_content">
			<h1>Teachers</h1>
		</div>
	</div>

	{/* <!-- Teachers --> */}

	<div className="teachers page_section">
		<div className="container">
			<div className="row">
				
				{/* <!-- Teacher --> */}
				{
					teacher.map((v)=>{
						return(
							<div className="col-lg-4 teacher">
					<div className="card">
						<div className="card_img">
							<div className="card_plus trans_200 text-center"><a href="/">{v.number}</a></div>
							<img className="card-img-top trans_200" src={"images/"+v.src} alt="https://unsplash.com/@michaeldam" />
						</div>
						<div className="card-body text-center">
							<div className="card-title"><a href="/">{v.title}</a></div>
							<div className="card-text">{v.name}</div>
							<div className="teacher_social">
								<ul className="menu_social">
									<li className="menu_social_item"><a href="/"><i className={""+v.icon1}></i></a></li>
									<li className="menu_social_item"><a href="/"><i className={""+v.icon2}></i></a></li>
									<li className="menu_social_item"><a href="/"><i className={""+v.icon3}></i></a></li>
									<li className="menu_social_item"><a href="/"><i className={""+v.icon4}></i></a></li>
									<li className="menu_social_item"><a href="/"><i className={""+v.icon5}></i></a></li>
								</ul>
							</div>
						</div>
					</div>
				</div>
						)
					})
				}

				
			</div>
		</div>
	</div>

	
	{/* <!-- Become --> */}

	<div className="become">
		<div className="container">
			<div className="row row-eq-height">

			{
				become.map((v)=>{
					return(
						<>
							<div className="col-lg-6 order-2 order-lg-1">
					<div className="become_title">
						<h1>{v.title}</h1>
					</div>
					<p className="become_text">{v.para}</p>
					<div className="become_button text-center trans_200">
						<a href="/">{v.button}</a>
					</div>
				</div>

				<div className="col-lg-6 order-1 order-lg-2">
					<div className="become_image">
						<img src={"images/"+v.src} alt="" />
					</div>
				</div>
						</>
					)
				})
			}
				
			
			</div>
		</div>
	</div>

	{/* <!-- Footer --> */}

	<Footer />
</div>
    )
}