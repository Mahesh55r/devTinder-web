import axios from "axios";
import React from "react";
import { BASE_URL } from "../constants";
import { useDispatch } from "react-redux";
import { removeFeed } from "../utils/feedReducer";

const UserCard = ({ data }) => {
  const dispatch = useDispatch()
  const {firstName, lastName, photoUrl, age, gender, about, _id} = data || {}

  const handleSendRequest = async(status, userId) => {
    try {
const res = await axios.post(BASE_URL + "/request/send/" + status + userId, {}, {
        withCredentials: true,
      });
      dispatch(removeFeed(userId))
    } catch(err) {

    }
  }
  return (
    <div className="card bg-base-300 w-96 shadow-sm">
      <figure>
        <img
          // src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
          src={photoUrl}
          alt="Shoes"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{firstName + " " + lastName}</h2>
        {gender && age && (
          <div>{age + "," + gender}</div>
        )}
        {about && <p>{about}</p>}
        <div className="card-actions justify-center my-2">
          <button className="btn btn-primary" onClick={() => handleSendRequest("ignored", _id)}>
            Ignore
          </button>
          <button className="btn btn-secondary" onClick={() => handleSendRequest("interested", _id)}>
            Interested
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
