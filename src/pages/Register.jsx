import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Nav from "../Components/Nav";
import Footer from "../Components/Footer";
const Register = () => {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const navigate = useNavigate();
  const [value, setValue] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    // studentID: "",
    fullName: "",
    // faculty: "",
  });

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  const handleChange = (e) => {
    setValue({
      ...value,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (value.confirmPassword !== value.password) {
      alert("Passwords do not match!");
    } else {
      try {
        const register = await axios.post(
          import.meta.env.VITE_API_URI + "/register", //<----------------------backend
          value
        );
        alert(register.data);
        navigate("/login");
      } catch (error) {
        console.log("register error: " + error);
      }
    }
  };

  return (
    <div>
      <Nav />
      <div className=" pt-32 pb-32">
        <div
          className="flex flex-col h-screen items-center"
          style={{ fontFamily: "Poppins, sans-serif" }}
        >
          {/* <div className="flex justify-center items-center gap-4">
            <div className="font-bold text-4xl w-full hover:scale-105 drop-shadow-md transition-all">
              <a href="#" style={{ color: "#ffffff" }}>
                Dress
              </a>
              <a href="#" style={{ color: "#8b5cf6" }}>
                Sense
              </a>
            </div>
          </div> */}
          <div className="flex flex-col border-none rounded-3xl bg-slate-900 p-8 px-14 mt-4 ml-4 mr-4 items-center">
            <img
              src="whiteediticon.svg"
              alt=""
              className="flex w-20 bg-slate-900 border rounded-full p-4 mb-4"
            />
            <h2 className="text-lg font-normal text-center mb-6 text-white">
              CREATE ACCOUNT
            </h2>
            <form
              className="flex flex-col gap-4 border-none rounded-lg min-w-60"
              onSubmit={handleSubmit}
            >
              {/* <div>
              <label
                htmlFor="studentID"
                className="block text-sm font-medium font-[Inter] text-black"
                style={{ fontFamily : "Poppins, sans-serif"}}
              >
                Student ID
              </label>
              <input
                type="text"
                id="studentID"
                placeholder="Student ID"
                className="mt-2 block w-full px-4 py-2 border  rounded-md focus:ring-2 focus:ring-[#DFC209]"
                style={{ fontFamily : "Poppins, sans-serif"}}
                onChange={handleChange}
                required
                name="studentID"
              />
            </div> */}

              <div>
                <label
                  htmlFor="fullName"
                  className="block text-sm font-medium text-gray-200"
                >
                  Full Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="fullName"
                    placeholder="Enter full name"
                    className="mt-2 block w-full px-4 pl-16 py-3 bg-slate-800 rounded-xl text-white focus:ring-2 focus:ring-[#8b5cf6]"
                    onChange={handleChange}
                    required
                    name="fullName"
                  />
                  <img
                    className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-[#8b5cf6] rounded-xl p-3 h-[100%]"
                    src="userPic.svg"
                    alt="full name"
                  />
                </div>
              </div>

              {/* <div>
              <label
                htmlFor="faculty"
                className="block text-sm font-medium text-black"
                style={{ fontFamily : "Poppins, sans-serif"}}
              >
                Faculty
              </label>
              <select
                id="faculty"
                className="mt-2 block w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-[#DFC209]"
                style={{ fontFamily : "Poppins, sans-serif"}}
                onChange={handleChange}
                required
                name="faculty"
              > */}
              {/* ใส่ให้แหน่คับ */}
              {/* <option value="" disabled>
                  Select your faculty
                </option>
                <option value="Architecture">Architecture, Art and Design</option>
                <option value="AgriTech">Agricultural and Technology</option>
                <option value="Business">Business</option>
                <option value="Dentistry">Dentistry</option>
                <option value="Engineering">Engineering</option>
                <option value="FoodIndus">Food Industry</option>
                <option value="InformTech">Information Technology</option>
                <option value="IndusEdu">
                  Industrial Education and Technology
                </option>
                <option value="IntInnTech">Integrated Innovative Technology</option>
                <option value="LibArt">Liberal Arts</option>
                <option value="Medicine">Medicine</option>
                <option value="Nursing">Nursing</option>
                <option value="Science">Science</option>
              </select>
            </div> */}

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
                    src="mailicon.svg"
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
                    src="passwordPic.svg"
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

              <div>
                <label
                  htmlFor="conPass"
                  className="block text-sm font-medium font-[Inter] text-gray-200 py-1"
                  style={{ fontFamily: "Poppins, sans-serif" }}
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    className="mt-2 block w-full px-4 pl-16 py-3 bg-slate-800 rounded-xl text-white focus:ring-2 focus:ring-[#8b5cf6]"
                    style={{ fontFamily: "Poppins, sans-serif" }}
                    type={passwordVisible ? "text" : "password"}
                    id="conPass"
                    placeholder="Confirm password"
                    required
                    name="confirmPassword"
                    onChange={handleChange}
                  />
                  <img
                    className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-[#8b5cf6] rounded-xl p-3.5 h-[100%]"
                    src="passwordPic.svg"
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
                Create Account
              </button>
            </form>
          </div>

          <div className="mt-4 p-2 text-[#ffffff] text-sm items-center">
            Already have an account?
            <a href="./Login" className="text-[#8b5cf6] hover:opacity-70 cursor-pointer">
              Login here!
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Register;
