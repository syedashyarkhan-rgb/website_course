export default function Header() {
    return (
        <>
            <header className="header d-flex flex-row">

                <div className="header_content d-flex flex-row align-items-center">

                    {/* Logo */}
                    <div className="logo_container">
                        <div className="logo">
                            <img src="images/logo.png" alt="" />
                            <span>course</span>
                        </div>
                    </div>

                    {/* Main Navigation */}
                    <nav className="main_nav_container">
                        <div className="main_nav">
                            <ul className="main_nav_list">
                                <li className="main_nav_item"><a href="/">home</a></li>
                                <li className="main_nav_item"><a href="/about">about us</a></li>
                                <li className="main_nav_item"><a href="/courses">courses</a></li>
                                <li className="main_nav_item"><a href="/news">news</a></li>
                                <li className="main_nav_item"><a href="/teacher">Teacher</a></li>
                                <li className="main_nav_item"><a href="/contacts">contact</a></li>
                            </ul>
                        </div>
                    </nav>

                </div>

                {/* Login Button */}
                <div className="header_login">
                    <a href="/mlogin" className="login_btn">
                        Login
                    </a>
                </div>

            </header>
        </>
    );
}