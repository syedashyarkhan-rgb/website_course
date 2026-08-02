import Footer from "./Footer";
import Header from "./Header";
import MenuContainer from "./MenuContainer";
import Popularcontact from "./Popularcontact";
// import Myhouse from "./Myhouse";


export default function Contact(){
    return(
        <>
          <div className="super_container">
	{/* <!-- Header --> */}

	<Header/>
	{/* <!-- Menu --> */}
	<MenuContainer />
	
	{/* <!-- Home --> */}

	{/* < Myhouse/> */}
	
	{/* /////////////////////////////////// */}
	 <div className="home">
                <div className="home_background_container prlx_parent">
                    <div className="home_background prlx" style={{backgroundImage:"url(images/courses_background.jpg)"}}></div>
                </div>
                <div className="home_content">
                    <h1>Contact</h1>
                </div>
            </div>

	{/* <!-- Contact --> */}

	<Popularcontact />

	{/* <!-- Footer --> */}
     <Footer/>
    </div>
        
        
        </>
    )
}