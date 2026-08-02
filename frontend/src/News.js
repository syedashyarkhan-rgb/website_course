
import Footer from "./Footer";
import Header from "./Header";
import MenuContainer from "./MenuContainer";
// import Myhouse from "./Myhouse";
import Popularnews from "./Popularnews";


export default function News(){
    return(
    <>
    

    <div className="super_container">

	{/* <!-- Header --> */}
       <Header/>
	
	
	{/* <!-- Menu --> */}
	<MenuContainer />
	
	{/* <!-- Home --> */}

	{/* <Myhouse /> */}
	{/* __________________________________________________ */}
	 <div className="home">
                <div className="home_background_container prlx_parent">
                    <div className="home_background prlx" style={{backgroundImage:"url(images/courses_background.jpg)"}}></div>
                </div>
                <div className="home_content">
                    <h1>News</h1>
                </div>
            </div>

	{/* <!-- News --> */}

	<Popularnews/>

	{/* <!-- Footer --> */}

	<Footer/>

</div>
    
    
    
    </>

    )
}