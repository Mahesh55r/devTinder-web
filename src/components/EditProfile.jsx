import React, { useState } from "react";

import axios from "axios";
import { BASE_URL } from "../constants";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userReducers";
import UserCard from './UserCard'

const EditProfile = ({ user }) => {
    console.log({user})
  const dispatch = useDispatch();
  const [firstName, setFirstName] = useState(user?.firstName);
  const [lastName, setLastName] = useState(user?.lastName);
  const [photoUrl, setPhotoUrl] = useState(user?.photoUrl);
  const [age, setAge] = useState(user?.age);
  const [gender, setGender] = useState(user?.gender);
  const [about, setAbout] = useState(user?.about);
  const [error, setError] = useState("");
  const [showToast, setShowToast] = useState(false);

  const saveChanges = async () => {
    try {
      setError("");
      const res = await axios.patch(
        BASE_URL + "/profile/edit",
        {
          firstName,
          lastName,
          photoUrl,
          age,
          gender,
          about,
        },
        {
          withCredentials: true,
        },
      );
      dispatch(addUser(res.data.data));
      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
      }, 3000);
    } catch (err) {
    //   setError(err.response.data);
    }
  };

  return (
    <>
      <div className="flex justify-center my-8 gap-4">
        <div className="card card-dash bg-base-300 w-96">
          <div className="card-body">
            <h2 className="card-title w-full justify-center">Login</h2>

            <div className="flex flex-col gap-2 my-2">
              <fieldset className="fieldset">
                <label className="label" htmlFor="name">
                  First Name:
                </label>
                <input
                  type="text"
                  id="name"
                  className="input"
                  placeholder="Enter First Name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </fieldset>
              <fieldset className="fieldset">
                <label className="label" htmlFor="name">
                  Last Name:
                </label>
                <input
                  type="text"
                  id="name"
                  className="input"
                  placeholder="Enter Last Name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </fieldset>
              <fieldset className="fieldset">
                <label className="label" htmlFor="name">
                  Photo Url:
                </label>
                <input
                  type="text"
                  id="name"
                  className="input"
                  placeholder="Enter PhotoUrl"
                  value={photoUrl}
                  onChange={(e) => setPhotoUrl(e.target.value)}
                />
              </fieldset>
              <fieldset className="fieldset">
                <label className="label" htmlFor="name">
                  Age:
                </label>
                <input
                  type="text"
                  id="name"
                  className="input"
                  placeholder="Enter Age"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                />
              </fieldset>
              <fieldset className="fieldset">
                <label className="label" htmlFor="name">
                  Gender:
                </label>
                <input
                  type="text"
                  id="name"
                  className="input"
                  placeholder="Enter gender"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                />
              </fieldset>
              <fieldset className="fieldset">
                <label className="label" htmlFor="name">
                  About:
                </label>
                <input
                  type="text"
                  id="name"
                  className="input"
                  placeholder="Enter About"
                  value={about}
                  onChange={(e) => setAbout(e.target.value)}
                />
              </fieldset>
            </div>
            <div className="tetx-[14px] font-normal text-[#DC2626]">
              {error}
            </div>

            <div className="card-actions justify-center">
              <button className="btn btn-primary" onClick={saveChanges}>
                Save Profile
              </button>
            </div>
          </div>
        </div>
        <UserCard
          data={{ firstName, lastName, photoUrl, age, gender, about }}
        />
      </div>
      {showToast && (
        <div className="toast toast-top toast-center">
          <div className="alert alert-success">
            <span>Profile Saved Successfully.</span>
          </div>
        </div>
      )}
    </>
  );
};

export default EditProfile;
