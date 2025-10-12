import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
// import { setUserData } from "../redux/userSlice";
import { setMyShopData } from "../redux/ownerSlice";
import axiosInstance from "../api/axios";

function useGetMyshop() {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.user);

  useEffect(() => {
    const fetchShop = async () => {
      try {
        const result = await axiosInstance.get(`/shop/get-my`, {
          withCredentials: true,
        });
        dispatch(setMyShopData(result.data));
      } catch (error) {
        console.log(error);
      }
    };
    fetchShop();
  }, [userData]);
}

export default useGetMyshop;
