import { Outlet } from 'react-router-dom';

import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';

export default function DashboardLayout() {

    return (

        <div className="app-layout">

            <Sidebar />

            <div className="main-layout">

                <Header />

                <main className="page-content">
                    <Outlet />
                </main>

            </div>

        </div>

    );
}