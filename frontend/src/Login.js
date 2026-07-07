import MenuContainer from "./MenuContainer";
import LoginPage from "./LoginPage";
// import Myhouse from "./Myhouse";


export default function Login(){
    return(
        <>
        
	{/* <!-- Header --> */}

	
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
                    <h1>Login</h1>
                </div>
            </div>

	{/* <!-- Contact --> */}

	<LoginPage />

	{/* <!-- Footer --> */}


        
        
        </>
    )
}