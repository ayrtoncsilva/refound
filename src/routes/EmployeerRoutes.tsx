import { Route, Routes } from "react-router-dom";
import { Refund } from "../pages/Refund";
import { NotFound } from "../pages/NotFound";

export function EmployeerRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Refund />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}