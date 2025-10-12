import React, { useEffect } from "react";
import { useSelector } from "react-redux";
// import {
//   setCurrentAddress,
//   setCurrentCity,
//   setCurrentState,
//   // setUserData,
// } from "../redux/userSlice";
// import { setAddress, setLocation } from "../redux/mapSlice";
import axiosInstance from "../api/axios";

function useUpdateLocation() {
  // const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.user);

  useEffect(() => {
    const updateLocation = async (lat, lon) => {
      const result = await axiosInstance.post(
        `/user/update-location`,
        { lat, lon },
        { withCredentials: true }
      );
      console.log(result.data);
    };

    navigator.geolocation.watchPosition((pos) => {
      updateLocation(pos.coords.latitude, pos.coords.longitude);
    });
  }, [userData]);
}

export default useUpdateLocation;
