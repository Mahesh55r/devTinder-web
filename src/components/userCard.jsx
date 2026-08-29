import React from "react";

const UserCard = ({ data }) => {
  const {firstName, lastName, photoUrl, age, gender, about} = data || {}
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
          <button className="btn btn-primary">Ignore</button>
          <button className="btn btn-secondary">Interested</button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
