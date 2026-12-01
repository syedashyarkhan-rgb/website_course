

export default function MenuContainer()
{
    return (
        <>
            <div className="menu_container menu_mm">

		{/* <!-- Menu Close Button --> */}
		<div className="menu_close_container">
			<div className="menu_close"></div>
		</div>

		{/* <!-- Menu Items --> */}
		<div className="menu_inner menu_mm">
			<div className="menu menu_mm">
				<ul className="menu_list menu_mm">
					<li className="menu_item menu_mm"><a href="/home">Home</a></li>
					<li className="menu_item menu_mm"><a href="/courses">Courses</a></li>
					<li className="menu_item menu_mm"><a href="/teacher">Teachers</a></li>
					{/* <li className="menu_item menu_mm"><a href="elements.html">Elements</a></li> */}
					<li className="menu_item menu_mm"><a href="/news">News</a></li>
					<li className="menu_item menu_mm"><a href="/contacts">Contact</a></li>
				</ul>

				{/* <!-- Menu Social --> */}
				
				<div className="menu_social_container menu_mm">
					<ul className="menu_social menu_mm">
						<li className="menu_social_item menu_mm"><a href="/"><i className="fab fa-pinterest"></i></a></li>
						<li className="menu_social_item menu_mm"><a href="/"><i className="fab fa-linkedin-in"></i></a></li>
						<li className="menu_social_item menu_mm"><a href="/"><i className="fab fa-instagram"></i></a></li>
						<li className="menu_social_item menu_mm"><a href="/"><i className="fab fa-facebook-f"></i></a></li>
						<li className="menu_social_item menu_mm"><a href="/"><i className="fab fa-twitter"></i></a></li>
					</ul>
				</div>

				<div className="menu_copyright menu_mm">Colorlib All rights reserved</div>
			</div>

		</div>

	</div>
        </>
    );
}