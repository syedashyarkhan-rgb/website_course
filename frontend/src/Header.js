export default function Header() {
    return (
        <>
           <header class="header d-flex flex-row">
		<div class="header_content d-flex flex-row align-items-center">
			{/* <!-- Logo --> */}
			<div class="logo_container">
				<div class="logo">
					{/* <img src="images/logo.png" alt=""/> */}
					<span>course</span>
				</div>
			</div>

			{/* <!-- Main Navigation --> */}
			<nav class="main_nav_container">
				<div class="main_nav">
					<ul class="main_nav_list">
						<li class="main_nav_item"><a href="/home">home</a></li>
						<li class="main_nav_item"><a href="/courses">courses</a></li>
						<li class="main_nav_item"><a href="/news">news</a></li>
						<li class="main_nav_item"><a href="/teacher">Teachers</a></li>
						<li class="main_nav_item"><a href="/contacts">contact</a></li>
					</ul>
				</div>
			</nav>
		</div>
		<div class="header_side d-flex flex-row justify-content-center align-items-center">
			 <div className="header_login">
                    <a href="/mlogin" className="login_btn">
                        Login
                    </a>
                </div>
		</div>

		{/* <!-- Hamburger --> */}
		<div class="hamburger_container">
			<i class="fas fa-bars trans_200"></i>
		</div>

	</header>
        </>
    );
}