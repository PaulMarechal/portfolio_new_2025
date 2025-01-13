import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import UserChart from './components/UserChart';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {


    return (
        <Router>
            <div className="app-container">
                

                <header className="header">

                    <img src="" alt="Test logo" />

                    <nav className="nav-header">
                        <NavLink to="/" className="nav-link"> Home </NavLink>
                        <NavLink to="/users" className="nav-link"> User List </NavLink>
                        <NavLink to="/add-user" className="nav-link"> Add User </NavLink>
                        <NavLink to="/chart" className="nav-link"> User Chart </NavLink>
                    </nav>
                </header>

                <main className="main_content">
                    <Routes>
                        <Route
                            path="/users"
                            element={
                                <div className="display_charts">
                                    <div className="user-chart-container">
                                        <UserList />
                                    </div>
                                </div>
                            }
                        />
                        <Route
                            path="/add-user"
                            element={
                                <div className="display_users_form">
                                    <div className="user-list-container">
                                        <UserForm />
                                    </div>
                                </div>
                            }
                        />
                        <Route
                            path="/chart"
                            element={
                                <div className="display_users_form">
                                    <div className="user-list-scrollable">
                                        <UserChart />
                                    </div>
                                </div>
                            }
                        />
                        <Route
                            path="*"
                            element={
                                <div className="homepage_display">
                                    <h2>Home page</h2>
                                </div>
                            }
                        />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
