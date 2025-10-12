import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setMyOrders } from "../redux/userSlice";
import axiosInstance from "../api/axios";
// import { setMyShopData } from "../redux/ownerSlice";

function useGetMyOrders() {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.user);
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const result = await axiosInstance.get(`/order/my-orders`, {
          withCredentials: true,
        });
        dispatch(setMyOrders(result.data));
      } catch (error) {
        console.log(error);
      }
    };
    fetchOrders();
  }, [userData]);
}

export default useGetMyOrders;
