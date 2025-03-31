import React, { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { login } from "../store/UserSlice";
import { useNavigate } from "react-router-dom";
import Nav from "../Components/Nav";
import Footer from "../Components/Footer";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [passwordVisible, setPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  const [value, setValue] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setValue({
      ...value,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const loginserver = await axios.post(
        import.meta.env.VITE_API_URI + "/Login",
        value
      );
      dispatch(
        login({
          email: loginserver.data.payload.user.email,
          token: loginserver.data.token,
        })
      );
      localStorage.setItem("token", loginserver.data.token);
      navigate("/");
    } catch (error) {
      console.log("login error: " + error);
      alert("Email or Password Invalid");
    }
  };

  return (
    // <div
    //   className="flex flex-col h-screen items-center"
    //   style={{ fontFamily: "Poppins, sans-serif" }}
    // >
    <div>
      <Nav />
      {/* <div className="flex justify-center items-center gap-4 pt-24">
        <div className="font-bold text-4xl w-full hover:scale-105 drop-shadow-md transition-all">
          <a href="#" style={{ color: "#ffffff" }}>
            Dress
          </a>
          <a href="#" style={{ color: "#8b5cf6" }}>
            Sense
          </a>
        </div>
      </div> */}
      <div className="flex flex-col items-center pt-32 pb-32">

        <div className="flex flex-col border-none rounded-3xl bg-slate-900 p-8 px-14 mt-4 ml-4 mr-4 items-center">
          <img
            src="/usericon2.svg"
            alt=""
            className="flex w-20 bg-slate-200 rounded-full p-4 mb-4"
          />
          <h2 className="text-lg font-normal text-center mb-6 text-white">
            LOGIN
          </h2>
          <form
            className="flex flex-col gap-4 border-none rounded-lg min-w-60"
            onSubmit={handleSubmit}
          >
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium font-[Inter] text-gray-200 py-1"
                style={{ fontFamily: "Poppins, sans-serif" }}
              >
                Email
              </label>
              <div className="relative">
                <input
                  className="mt-2 block w-full px-4 pl-16 py-3 bg-slate-800 rounded-xl text-white focus:ring-2 focus:ring-[#8b5cf6]"
                  style={{ fontFamily: "Poppins, sans-serif" }}
                  type="email"
                  id="email"
                  placeholder="Enter e-mail"
                  required
                  name="email"
                  onChange={handleChange}
                />
                <img
                  className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-[#8b5cf6] rounded-xl p-3 h-[100%]"
                  src="/mailicon.svg"
                  alt=""
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium font-[Inter] text-gray-200 py-1"
                style={{ fontFamily: "Poppins, sans-serif" }}
              >
                Password
              </label>
              <div className="relative">
                <input
                  className="mt-2 block w-full px-4 pl-16 py-3 bg-slate-800 rounded-xl text-white focus:ring-2 focus:ring-[#8b5cf6]"
                  style={{ fontFamily: "Poppins, sans-serif" }}
                  type={passwordVisible ? "text" : "password"}
                  id="password"
                  placeholder="Enter password"
                  required
                  name="password"
                  onChange={handleChange}
                />
                <img
                  className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-[#8b5cf6] rounded-xl p-3.5 h-[100%]"
                  src="/passwordPic.svg"
                  alt="Lock Icon"
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white rounded-3xl p-0.5"
                >
                  {passwordVisible ? (
                    <img src="/closeeye.svg" alt="Hide Password" />
                  ) : (
                    <img src="/eye.svg" alt="Show Password" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="mt-4 bg-[#8b5cf6] hover:opacity-70 text-white transition-all py-2 px-4 rounded-lg cursor-pointer"
            >
              Login
            </button>
          </form>
        </div>

        <div className="mt-4 p-2 text-[#ffffff] text-sm items-center">
          Have an account yet?
          <a href="./Register" className="text-[#8b5cf6] hover:opacity-70 cursor-pointer">
            Register here!
          </a>
        </div>

      </div>
      <Footer />
    </div>
  );
}
export default Login;
