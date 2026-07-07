
import MenuContainer from "./MenuContainer";
// import Myhouse from "./Myhouse";
import Popular from "./popular";

export default function Courses(){
    return (
     
        <>
        
	

	
	
	{/* <!-- Menu --> */}
	<MenuContainer />
	
	{/* <!-- Home --> */}

	{/* <Myhouse/> */}
	{/* ----------------------------------------- */}
	 <div className="home">
                <div className="home_background_container prlx_parent">
                    <div className="home_background prlx" style={{backgroundImage:"url(images/courses_background.jpg)"}}></div>
                </div>
                <div className="home_content">
                    <h1>Courses</h1>
                </div>
            </div>

	{/* <!-- Popular --> */}

	<Popular />

	{/* <!-- Footer --> */}

	
        
        </>
        
    )
}