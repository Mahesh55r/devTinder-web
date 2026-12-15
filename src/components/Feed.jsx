import axios from "axios";
import React, { useEffect } from "react";
import { BASE_URL } from "../constants";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../utils/feedReducer";
import UserCard from "./UserCard";

const Feed = () => {
  const dispatch = useDispatch();
  const feed = useSelector((store) => store.feed);

  const fetchFeed = async () => {
    if (feed) return;
    try {
      const res = await axios.get(BASE_URL + "/feed", {
        withCredentials: true,
      });
      dispatch(addFeed(res.data.data));
    } catch (err) {}
  };

  useEffect(() => {
    fetchFeed();
  }, []);

  if(feed && feed.length === 0) {
    return (
      <div className="flex items-center justify-center">
        <p>No more users to show</p>
      </div>
    );
  }

  return (
    feed && (
      <div className="flex items-center justify-center">
        <UserCard data={feed[0]} />
      </div>
    )
  );
};

export default Feed;
