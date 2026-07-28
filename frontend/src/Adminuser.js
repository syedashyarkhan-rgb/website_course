import React from 'react'

import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthContext from "./AuthContext";

export default function Adminuser() {
  const navigate = useNavigate()
    const {logout} = useContext(AuthContext)

    const handleLogout = () => {
        logout()
        navigate("/mlogin")
    }

    return (
        <>
            <h2> Welcome to User Admin Dashboard</h2>
            {/* <Link to={"/mcourse"}>Course List</Link> */}
            <button onClick={handleLogout}>Logout</button>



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

          <section className="row g-3 mt-1" aria-label="Dashboard metrics">
            <div className="col-12 col-sm-6 col-xl-3">
              <article className="metric-card metric-primary">
                <div className="metric-top">
                  <span className="metric-label">Revenue</span>
                  <span className="metric-icon"><i className="bi bi-currency-dollar" aria-hidden="true"></i></span>
                </div>
                <div className="metric-value">$48,240</div>
                <div className="metric-meta">
                  <span className="text-success">+12.5%</span>
                  <span>from last month</span>
                </div>
              </article>
            </div>

            <div className="col-12 col-sm-6 col-xl-3">
              <article className="metric-card metric-success">
                <div className="metric-top">
                  <span className="metric-label">Orders</span>
                  <span className="metric-icon"><i className="bi bi-bag-check" aria-hidden="true"></i></span>
                </div>
                <div className="metric-value">1,284</div>
                <div className="metric-meta">
                  <span className="text-success">+8.2%</span>
                  <span>new orders</span>
                </div>
              </article>
            </div>

            <div className="col-12 col-sm-6 col-xl-3">
              <article className="metric-card metric-warning">
                <div className="metric-top">
                  <span className="metric-label">Customers</span>
                  <span className="metric-icon"><i className="bi bi-people" aria-hidden="true"></i></span>
                </div>
                <div className="metric-value">8,742</div>
                <div className="metric-meta">
                  <span className="text-success">+5.1%</span>
                  <span>active users</span>
                </div>
              </article>
            </div>

            <div className="col-12 col-sm-6 col-xl-3">
              <article className="metric-card metric-danger">
                <div className="metric-top">
                  <span className="metric-label">Tickets</span>
                  <span className="metric-icon"><i className="bi bi-life-preserver" aria-hidden="true"></i></span>
                </div>
                <div className="metric-value">36</div>
                <div className="metric-meta">
                  <span className="text-danger">3 urgent</span>
                  <span>need review</span>
                </div>
              </article>
            </div>
          </section>

        </div>
      </main>

     <footer className="admin-footer">
  <div className="container-fluid px-3 px-lg-4">
    <span>
      Copyright 2026 adminHMD. <br />
      Developed by <a href="https://github.com/HasanMahmudDev" target="_blank" rel="noreferrer" className="fw-bold text-success">Md. Hasan Mahmud</a>
      • Distributed by <a href="https://themewagon.com" target="_blank" rel="noreferrer" className="fw-bold text-success">ThemeWagon</a>
    </span>
    <span>Professional dashboard template.</span>
  </div>
</footer>
    </div>
  </div>
        </>
    );
}
