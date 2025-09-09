import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "../layout/layout";
import HomePage from "../pages/homepage";
import ErrorPage from "../pages/error";

export function Routing() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout/>}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="*" element={ <ErrorPage/> } />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}