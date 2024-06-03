import React, { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { LoginValidationSchema } from "../Helper/ValidationSchema";
import { FaRegEyeSlash, FaRegEye } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import apis from "../services";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../redux/slice/userSlice";
import { setStation } from "../redux/slice/stationSlice";
import { setCoordinator } from "../redux/slice/CoordinatorSlice";

const Login = () => {
  let { user } = useSelector((store) => store.user);
  console.log("user store", user?.type);
  const [pass, setPass] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    console.log("Checking user state");

    if (user) {
      if (user.type === "Station") {
        navigate("/station");
        console.log("Navigating to /station");
      } else if (user.type === "Coordinator") {
        navigate("/coordinator");
        console.log("Navigating to /coordinator");
      }
    } else {
      navigate("/login");
      console.log("Navigating to /login");
    }
  }, [user, navigate]);

  // LOGIN INTEGRATION
  const { mutate, isPending } = useMutation({
    mutationFn: apis.authLogin,
    onError: function ({ message }) {
      console.log("MESAAGE", message);
      toast.error(message, { id: 1 });
    },
    onSuccess: ({ data: user, status }) => {
      console.log("DATA-USER-Login:", user);
      if (status === 200) {
        dispatch(setUser(user?.data?.user));
        toast.success(user?.message, { id: 1 });
        localStorage.setItem("token", user?.data?.token);
        if (user?.data?.user?.type === "Station") {
          navigate("/station");
          dispatch(setStation(user?.data?.user?.station));
        } else {
          console.log("user?.data?.user?.store", user?.data?.user?.store);
          dispatch(setCoordinator(user?.data?.user?.store));
          navigate("/coordinator");
        }
      }
    },
  });
  // LOGIN INTEGRATION END

  const handleSubmit = async (values) => {
    // console.log("VALUES:", values);
    mutate(values);
  };

  return (
    <React.Fragment>
      <Formik
        initialValues={{ email: "", password: "" }}
        onSubmit={handleSubmit}
        validationSchema={LoginValidationSchema}
      >
        {({ errors, touched }) => (
          <div className="login-wrapper">
            <div className="login-left">
              <div className="login-logo">
                <Link to="/login">
                  <img
                    src="./assets/images/infyom.png"
                    alt="logo"
                    className="logimg"
                  />
                </Link>
              </div>
              <div className="left">
                <Form className="form-log" id="loginForm">
                  <h4>WELCOME BACK!</h4>
                  <p>Welcome back to JTC</p>
                  <label className="email-label">
                    Email
                    {/* <span className="red">Phone</span> */}
                  </label>
                  <div className="input-container">
                    <Field
                      id="emailInput"
                      type="email"
                      name="email"
                      placeholder="Enter Email"
                      autoComplete="email"
                      className={
                        errors.email && touched.email ? "error-input" : ""
                      }
                    />
                    {/* <Field
                type="tel"
                id="phoneInput"
                style={{ display: "none" }}
                placeholder=" phone"
              /> */}
                    <img
                      src="/assets/images/icons/mail-icon.png"
                      className="one"
                      alt=""
                      id="email-img"
                    />
                    <ErrorMessage
                      name="email"
                      component="div"
                      className="error-message"
                    />

                    {/* <span id="email-error" className="error-message" /> */}
                  </div>

                  <label className="pass">
                    Password <span className="red" />{" "}
                  </label>

                  <div className="input-container">
                    <Field
                      id="password"
                      type={pass ? "text" : "password"}
                      placeholder="Enter Password"
                      name="password"
                      required=""
                      autoComplete="current-password"
                      className={
                        errors.password && touched.password ? "error-input" : ""
                      }
                    />
                    <img
                      src="/assets/images/icons/pass-icon.png"
                      className="pass-icon"
                      alt=""
                    />
                    {pass ? (
                      <span>
                        <FaRegEye
                          className="eye"
                          onClick={() => {
                            setPass(!pass);
                          }}
                        />
                      </span>
                    ) : (
                      <span>
                        <FaRegEyeSlash
                          className="eye"
                          onClick={() => {
                            setPass(!pass);
                          }}
                        />
                      </span>
                    )}
                  </div>
                  <ErrorMessage
                    name="password"
                    component="div"
                    className="error-message"
                  />

                  {/* <div className="container-forgot">
                
                    <div className="forgot">
                      <Link to="/forgot-password">
                        {" "}
                        <p>Forget Password?</p>
                      </Link>
                    </div>
                  </div> */}
                  <div className="container-social">
                    {/* <div className="one">
                    <img src="/assets/images/icons/apple.png" alt="" />
                  </div> */}
                    {/* <div onClick={() => login()}>
                      <div className="two">
                        <img src="/assets/images/icons/google.png" alt="" />
                      </div>
                    </div> */}

                    {/* <div className="three">
                    <img src="/assets/images/icons/fb.png" alt="" />
                  </div> */}
                  </div>
                  <div className="row mt-3">
                    <div className="col-12 text-center">
                      <button
                        disabled={isPending}
                        type="submit"
                        className="logbtn"
                        id="login-form"
                      >
                        {isPending ? "Loading..." : "Login"}
                      </button>
                    </div>
                    {/* <div className="col-12 my-2 dont-account">
                        <p className="p-item">
                          Don’t have account?{" "}
                          <Link
                            to="/signup"
                            style={{ textDecoration: "none", fontSize: "0.9em" }}
                          >
                            Sign Up
                          </Link>
                        </p>
                      </div> */}
                  </div>
                </Form>
              </div>
            </div>
          </div>
        )}
      </Formik>
    </React.Fragment>
  );
};

export default Login;
