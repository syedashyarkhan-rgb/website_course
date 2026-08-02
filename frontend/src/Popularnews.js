import { useState,useEffect } from "react";
// import NewLatestpost from "./NewLatestpost";
// import NewsNav from "./NewNav";
// import NewSlidebar from "./NewSlidebar";
// import Newspost from "./Newspost";
// import Newstag from "./newstag";
import Axios from "axios";

export default function Popularnews(){
	const [newspost,setnewspost]=useState([]);
	// const [categories,setcategories]=useState([]);
	const [latestnews,setlatestnews]=useState([]);
	// const [newstag,setnewstag]=useState([]);
	

	// const uniqueById = [];

	useEffect(()=>{
        Axios.get("https://website-course-j357.vercel.app/mnewspost")
        .then(res => {setnewspost(res.data.data)})
        },[])

		// useEffect(()=>{
        // Axios.get("http://localhost:3000/newslidebar")
        // .then(res => setnewslidebar(res.data))
        // },[])

		useEffect(()=>{
        Axios.get("https://website-course-j357.vercel.app/mlatestnews")
        .then(res => {setlatestnews(res.data.data)})
        },[])

    return (

        <>
        <div className="news">
		<div className="container">
			<div className="row">
				
				{/* <!-- News Column --> */}

				<div className="col-lg-8">
					
					<div className="news_posts">
						{/* <!-- News Post --> */}
						

                      {
						newspost.map((val)=>{
							return <div className="news_post">
							<div className="news_post_image">
								<img src={"images/"+val.src} alt="https://unsplash.com/@dsmacinnes" />
							</div>
							<div className="news_post_top d-flex flex-column flex-sm-row">
								<div className="news_post_date_container">
									<div className="news_post_date d-flex flex-column align-items-center justify-content-center">
										<div> {val.number} </div>
										<div> {val.month} </div>
									</div>
								</div>
								<div className="news_post_title_container">
									<div className="news_post_title">
										<a href="news_post.html"> {val.title} </a>
									</div>
									<div className="news_post_meta">
										<span className="news_post_author"><a href="/"> {val.subtitle} </a></span>
										<span> {val.slash} </span>
										<span className="news_post_comments"><a href="/"> {val.comment} </a></span>
									</div>
								</div>
							</div>
							<div className="news_post_text">
								<p> {val.para} </p>
							</div>
							<div className="news_post_button text-center trans_200">
								<a href="news_post.html"> {val.button} </a>
							</div>
						</div>
						})
					  }

					</div>

					{/* <!-- Page Nav --> */}

					
							 <div className="news_page_nav">
						<ul>
							<li className="active text-center trans_200"><a href="/"> 01</a></li>
							<li className="text-center trans_200"><a href="/"> 02 </a></li>
							<li className="text-center trans_200"><a href="/"> 03 </a></li>
						</ul>
					</div>
						
				</div>

				{/* <!-- Sidebar Column --> */}

				<div className="col-lg-4">
					<div className="sidebar">

						{/* <!-- Archives --> */}
						 
							<div className="sidebar_section">
							<div className="sidebar_section_title">
								<h3> Archives </h3>
							</div>
							<ul className="sidebar_list">{
								newspost.map((item)=>{
									return <li className="sidebar_list_item"><a href="/"> {item.category} </a></li>

								})
								// uniqueById = [...new Map(newspost.map(item => [item.id, item])).values()]
								// newspost.filter((value,index)=> newspost.indexOf(value)===index).map((value)=>{
								// 	// items.filter((value, index, self) => self.indexOf(value) === index);
								// 	// if(categories.indexOf(item.id)===-1){
								// 	// 	categories.push(item.id)
								// uniqueById.map((value)=>{
								// 		return <li className="sidebar_list_item"><a href="#"> {value.category} </a></li>

								// })
								// 	})
								}
							</ul>
						</div>
					
						

						{/* <!-- Latest Posts --> */}

						<div className="sidebar_section">
							<div className="sidebar_section_title">
								<h3>Latest posts</h3>
							</div>
							
							<div className="latest_posts">
								
								{/* <!-- Latest Post --> */}
								  
                                 {
									latestnews.map((ans)=>{
										return <div className="latest_post">
									<div className="latest_post_image">
										<img src={"images/"+ans.src} alt="https://unsplash.com/@dsmacinnes" />
									</div>
									<div className="latest_post_title"><a href="news_post.html"> {ans.title} </a></div>
									<div className="latest_post_meta">
										<span className="latest_post_author"><a href="/"> {ans.subtitle} </a></span>
										<span>|</span>
										<span className="latest_post_comments"><a href="/"> {ans.comment} </a></span>
									</div>
								</div>
									})
								 }
								
							</div>
								
						</div>

						{/* <!-- Tags --> */}

						<div className="sidebar_section">
							<div className="sidebar_section_title">
								<h3>Tags</h3>
							</div>
							 <div className="tags d-flex flex-row flex-wrap">
								<div className="tag"><a href="/"> Tags </a></div>
								<div className="tag"><a href="/">Course  </a></div>
								<div className="tag"><a href="/"> Design </a></div>
								<div className="tag"><a href="/"> FAQ </a></div>
								<div className="tag"><a href="/">Teachers </a></div>
								<div className="tag"><a href="/"> School </a></div>
								<div className="tag"><a href="/"> Graduate </a></div>
							</div>
								
						</div>

					</div>
				</div>
			</div>
		</div>
	</div>
        
        
        </>
    )
}