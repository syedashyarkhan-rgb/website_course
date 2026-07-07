import Axios from 'axios'
import React, { useEffect, useState } from 'react'
import "./table.css"

export default function Newsposttable() {
     const [newspost, setNewspost] = useState([])

  useEffect(() => {
      Axios.get("http://localhost:3000/mnewspost")
        .then(res => { setNewspost(res.data.data) })
    }, [])

  const delnewspost = (ind) => {
      // alert("Working");
      const newlist = newspost.filter(item => item._id !== ind)
      setNewspost(newlist)
  
      Axios.delete("http://localhost:3000/delnewspost/" + ind, {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token")
      }
    })
        .then(console.log("record has been Deleted"));
    }
  return (
    <>
         <div className="admin-shell">
    <div className="sidebar-backdrop" data-sidebar-close></div>

    <aside className="admin-sidebar" id="adminSidebar" aria-label="Main navigation">
      <div className="sidebar-header">
        <a className="brand-mark" href="index.html" aria-label="adminHMD dashboard">
          <span className="brand-icon"><i className="bi bi-grid-1x2-fill" aria-hidden="true"></i></span>
          <span className="brand-copy">
            <span className="brand-title">adminHMD</span>
            <span className="brand-subtitle">Admin Template</span>
          </span>
        </a>
      </div>

      <nav className="sidebar-nav">
        <a className="nav-link active" href="index.html" aria-current="page">
          <span className="nav-icon"><i className="bi bi-speedometer2" aria-hidden="true"></i></span>
          <span className="nav-text">Dashboard</span>
        </a>
        <a className="nav-link" href="/listusers">
          <span className="nav-icon"><i className="bi bi-people" aria-hidden="true"></i></span>
          <span className="nav-text">Users</span>
        </a>
        <a className="nav-link" href="/herotable">
          <span className="nav-icon"><i className="bi bi-people" aria-hidden="true"></i></span>
          <span className="nav-text">hero</span>
        </a>
        <a className="nav-link" href="/coursetable">
          <span className="nav-icon"><i className="bi bi-people" aria-hidden="true"></i></span>
          <span className="nav-text">Course</span>
        </a>
        <a className="nav-link" href="/regtable">
          <span className="nav-icon"><i className="bi bi-people" aria-hidden="true"></i></span>
          <span className="nav-text">Register</span>
        </a>
        <a className="nav-link" href="/servicetable">
          <span className="nav-icon"><i className="bi bi-people" aria-hidden="true"></i></span>
          <span className="nav-text">Service</span>
        </a>
        <a className="nav-link" href="/testable">
          <span className="nav-icon"><i className="bi bi-people" aria-hidden="true"></i></span>
          <span className="nav-text">Testimonial</span>
        </a>
        <a className="nav-link" href="/eventtable">
          <span className="nav-icon"><i className="bi bi-people" aria-hidden="true"></i></span>
          <span className="nav-text">Event</span>
        </a>
        <a className="nav-link" href="/newsposttable">
          <span className="nav-icon"><i className="bi bi-people" aria-hidden="true"></i></span>
          <span className="nav-text">Newspost</span>
        </a>
        <a className="nav-link" href="/latestnewstable">
          <span className="nav-icon"><i className="bi bi-people" aria-hidden="true"></i></span>
          <span className="nav-text">Latestnews</span>
        </a>
        <a className="nav-link" href="/contacttable">
          <span className="nav-icon"><i className="bi bi-people" aria-hidden="true"></i></span>
          <span className="nav-text">Contact</span>
        </a>
        <a className="nav-link" href="/teachertable">
          <span className="nav-icon"><i className="bi bi-people" aria-hidden="true"></i></span>
          <span className="nav-text">Teacher</span>
        </a>
        <a className="nav-link" href="/becometable">
          <span className="nav-icon"><i className="bi bi-people" aria-hidden="true"></i></span>
          <span className="nav-text">Become</span>
        </a>
       
      </nav>

      <div className="sidebar-user">
        <img className="avatar-img avatar-md sidebar-user-avatar" src="../assets/images/avatar/avatar.jpg" alt="Admin Hasan"/>
        <strong>Admin Hasan</strong>
        <small>Active Workspace</small>
      </div>

      <div className="sidebar-footer">
        <span className="status-dot"></span>
        <span className="sidebar-footer-text">System running smoothly</span>
      </div>
    </aside>

    <div className="admin-main">
      <nav className="navbar admin-navbar navbar-expand bg-white">
        <div className="container-fluid px-3 px-lg-4">
          <button className="sidebar-toggle" type="button" data-sidebar-toggle aria-controls="adminSidebar" aria-expanded="true" aria-label="Toggle sidebar">
            <span></span>
            <span></span>
            <span></span>
          </button>

          <form className="d-none d-md-flex ms-3 flex-grow-1" role="search">
            <input className="form-control search-input" type="search" placeholder="Search users, orders, reports" aria-label="Search"/>
          </form>

          <div className="navbar-actions ms-auto">
            <button className="icon-button theme-toggle" type="button" data-theme-toggle aria-label="Switch color theme" title="Switch color theme">
              <i className="bi bi-moon-stars" data-theme-icon aria-hidden="true"></i>
            </button>
            <div className="dropdown">
              <button className="icon-button" type="button" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Notifications">
                <span className="notification-dot"></span>
                <i className="bi bi-bell" aria-hidden="true"></i>
              </button>
              <div className="dropdown-menu dropdown-menu-end notification-menu">
                <div className="dropdown-header fw-bold text-body">Notifications</div>
                <a className="dropdown-item" href="users.html">
                  <span className="notification-title">New user registered</span>
                  <span className="notification-time">4 minutes ago</span>
                </a>
                <a className="dropdown-item" href="charts.html">
                  <span className="notification-title">Revenue target reached</span>
                  <span className="notification-time">32 minutes ago</span>
                </a>
                <a className="dropdown-item" href="settings.html">
                  <span className="notification-title">Security review completed</span>
                  <span className="notification-time">1 hour ago</span>
                </a>
              </div>
            </div>

            <div className="dropdown">
              <button className="profile-button dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                <img className="avatar-img avatar-sm" src="../assets/images/avatar/avatar.jpg" alt="Admin Hasan"/>
                <span className="profile-name d-none d-sm-inline">Admin Hasan</span>
              </button>
              <ul className="dropdown-menu dropdown-menu-end">
                <li><a className="dropdown-item" href="profile.html">Profile</a></li>
                <li><a className="dropdown-item" href="settings.html">Account settings</a></li>
                <li><hr className="dropdown-divider"/></li>
                <li><a className="dropdown-item" href="login.html">Sign out</a></li>
              </ul>
            </div>
          </div>
        </div>
      </nav>
      <main className="dashboard-content">
        <div className="container-fluid px-3 px-lg-4 py-4">
          <div className="page-heading">
            <div className="page-heading-copy">
              <span className="page-icon"><i className="bi bi-speedometer2" aria-hidden="true"></i></span>
              <div>
                <p className="eyebrow mb-1">Overview</p>
                <h1 className="h3 mb-1">Dashboard</h1>
                <p className="text-muted mb-0">Monitor performance, sales, users, and support from one clean workspace.</p>
              </div>
            </div>
            <div className="heading-actions"><button className="btn btn-outline-secondary btn-sm" type="button"><i className="bi bi-download" aria-hidden="true"></i> Export</button><button className="btn btn-primary btn-sm" type="button"><i className="bi bi-file-earmark-plus" aria-hidden="true"></i> Create Report</button></div>
          </div>
          <section className="panel mt-3">
            <div className="panel-header">
              <div>
                <h2 className="h5 mb-1 section-title"><i className="bi bi-people" aria-hidden="true"></i><span>Recent Users</span></h2>
                <p className="text-muted mb-0">Latest account activity across the workspace.</p>
              </div>
              <a className="btn btn-outline-secondary btn-sm" href="users.html">Manage Users</a>
            </div>
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead ><tr ><th scope="col" style={{color:"white"}} >ID</th><th scope="col" style={{color:"white"}}>SRC</th><th scope="col" style={{color:"white"}}>NUMBER</th><th scope="col" style={{color:"white"}}>MONTH</th> <th scope="col" className="text-end" style={{color:"white"}}>TITLE</th> <th scope="col" className="text-end" style={{color:"white"}}>SUBTITLE</th> <th scope="col" className="text-end" style={{color:"white"}}>SLASH</th> <th scope="col" className="text-end" style={{color:"white"}}>COMMENT</th> <th scope="col" className="text-end" style={{color:"white"}}>PARA</th> <th scope="col" className="text-end" style={{color:"white"}}>BUTTON</th> <th scope="col" className="text-end" style={{color:"white"}}>CATEGORY</th> <th scope="col" className="text-end" style={{color:"white"}}>DELETE</th><th scope="col" className="text-end" style={{color:"white"}}>EDITE</th> </tr></thead>
                <tbody>
                  {
                    newspost.map((item)=>{
                  return <tr>
                <td>{item._id}</td>
                <td>{item.src}</td>
                <td>{item.number}</td>
                <td>{item.month}</td>
                <td>{item.title}</td>
                <td>{item.subtitle}</td>
                <td>{item.slash}</td>
                <td>{item.comment}</td>
                <td>{item.para}</td>
                <td>{item.button}</td>
                <td>{item.category}</td>
                <td><a href='#' onClick={() => delnewspost(item._id)}>delete</a></td>
                <td><a href={"/msinglenewspost/" + item._id}>Edit</a></td>
                    <td>Operations</td>
                    <td><span className="badge text-bg-success">Active</span></td>
                    <td>Jan 12, 2026</td>
                    <td className="text-end"><a className="btn btn-light btn-sm" href="user-details.html">View</a></td>
                  </tr>
                    })
                  }
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>

        {/* 
        //////////////// ================== COde Ending ====================== ////////////////////////
        */}
    <footer className="admin-footer">
        <div className="container-fluid px-3 px-lg-4">
          <span>Copyright 2026 adminHMD. <br/> Developed by <a target="_blank" className="fw-bold text-success" href="https://github.com/HasanMahmudDev">Md. Hasan Mahmud</a> • Distributed by <a target="_blank" className="fw-bold text-success" href="https://themewagon.com">ThemeWagon</a> </span>
          <span>Professional dashboard template.</span>
        </div>
      </footer>
    </div>
  </div>



    
    </>
  )
}
