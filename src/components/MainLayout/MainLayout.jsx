import { Outlet } from "react-router";
import Header from "./Header/Header.jsx";

export default function MainLayout() {  

  return (
        <div className="flex flex-col">
            <div className="w-full">
                <Header />
            </div>
            <div className="mr-auto ml-auto max-w-[95%] w-full mt-3 md:mt-6">
                <Outlet />
            </div>
        </div>
  )
}