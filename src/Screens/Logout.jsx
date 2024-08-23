import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import apis from "../services";
import { logout } from "../redux/slice/userSlice";

const Logout = () => {
    const dispatch = useDispatch();
   
  let { user } = useSelector((store) => store.user);
    useEffect(() => {
        const logoutAndRedirect = async () => {
            try {
                dispatch(logout());
                
                await apis.authLogout({ user_id: user?.id });
                setTimeout(()=>{
                    window.location.href = "/login"
                },2000)
            } catch (error) {
                console.error("Logout failed:", error);
               setTimeout(()=>{
                    window.location.href = "/login"
                },2000)
            }
        };

        logoutAndRedirect();
    }, []);

    return (
        <>
            <div className="w-100 min-vh-100 d-flex justify-content-center align-items-center">
            <div className="loaderWrapper-cart">
            <div className="loader"></div>
          </div>
            </div>
        </>
    );
};

export default Logout;
