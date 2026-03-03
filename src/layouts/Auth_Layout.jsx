import { Outlet } from "react-router-dom";

const Auth_Layout = () => {
    return (
        <div>
            Auth Layout
            <Outlet></Outlet>
        </div>
    );
};

export default Auth_Layout