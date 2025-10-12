import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setItemsInMyCity,
  // setShopsInMyCity,
  // setUserData,
} from "../redux/userSlice";
import axiosInstance from "../api/axios";

function useGetItemsByCity() {
  const dispatch = useDispatch();
  const { currentCity } = useSelector((state) => state.user);
  useEffect(() => {
    const fetchItems = async () => {
      try {
        const result = await axiosInstance.get(
          `/item/get-by-city/${currentCity}`,
          { withCredentials: true }
        );
        dispatch(setItemsInMyCity(result.data));
        console.log(result.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchItems();
  }, [currentCity]);
}

export default useGetItemsByCity;
