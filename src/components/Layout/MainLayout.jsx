import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../Sidebar/Sidebar';
import './MainLayout.css';

const MainLayout = () => {
    console.log("MainLayout rendering");
    return (
        <div className="main-layout">
            <Sidebar />
            <main className="content-area">
                <div style={{ padding: 20 }}>
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default MainLayout;
