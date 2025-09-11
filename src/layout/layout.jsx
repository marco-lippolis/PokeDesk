import { Outlet } from "react-router";
import Footer from "../components/Footer";
import Header from "../components/Header";
import HomePage from "../pages/homepage";


export default function Layout() {
    return (
        <div className="bg-gradient-to-b from-gray-200 via-slate-600 to-gray-200">
            <Header/>

            <div>
                <HomePage/>
                <Outlet/>
            </div>

            <Footer/>
        </div>
    );
};