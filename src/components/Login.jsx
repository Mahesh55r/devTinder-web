import React, { useState } from "react";
import axios from "axios";
import { BASE_URL } from "../constants";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../utils/userReducers";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [emailId, setEmailId] = useState("mahesh@gmail.com");
  const [password, setPassword] = useState("Mahesh@123");
  const [error, setError] = useState('')
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((store) => store.user);

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/login",
        {
          email: emailId,
          password,
        },
        { withCredentials: true },
      );
      dispatch(addUser(res.data));
      return navigate("/");
    } catch (err) {
      setError(err.response.data)
    }
  };

  return (
    <div className="flex items-center justify-center my-8">
      <div className="card card-dash bg-base-300 w-96">
        <div className="card-body">
          <h2 className="card-title w-full justify-center">Login</h2>

          <div className="flex flex-col gap-2 my-2">
            <fieldset className="fieldset">
              <label className="label" htmlFor="name">
                Email
              </label>
              <input
                type="text"
                id="name"
                className="input"
                placeholder="Enter Email"
                value={emailId}
                onChange={(e) => setEmailId(e.target.value)}
              />
            </fieldset>
            <fieldset className="fieldset">
              <label className="label" htmlFor="name">
                Password
              </label>
              <input
                type="text"
                id="name"
                className="input"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </fieldset>
          </div>
          <div className="text-[14px] text-[#DC2626] font-normal">{error}</div>
          <div className="card-actions justify-center">
            <button className="btn btn-primary" onClick={handleLogin}>
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
