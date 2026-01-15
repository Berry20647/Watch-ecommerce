import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";

const backendURL = "http://localhost:3000";

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const token = localStorage.getItem("token");

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`${backendURL}/api/bookings/my-bookings`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOrders(res.data);
    } catch (error) {
      console.error("Error fetching bookings", error);
      toast.error("Failed to load orders");
    }
  };

  const handleCancel = async (id) => {
    try {
      await axios.put(
        `${backendURL}/api/bookings/${id}/cancel`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success("Order cancelled");
      fetchOrders();
    } catch (error) {
      console.error("Failed to cancel order", error);
      toast.error("Unable to cancel order");
    }
  };

  const canCancel = (createdAt) => {
    const hoursSince =
      (Date.now() - new Date(createdAt).getTime()) / (1000 * 60 * 60);
    return hoursSince <= 24;
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="min-h-screen bg-white px-4 md:px-10 py-16">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-semibold text-gradient mb-3">Order History</h2>
        <p className="text-base text-light-300 mb-6">Track and manage your orders here.</p>

        <div className="bg-gold/10 border-l-4 border-gold p-5 rounded-xl mb-8 glass border border-gold/20">
          <p className="text-gold font-medium">
            Note: Orders cannot be cancelled after 24 hours of placement.
          </p>
        </div>

        <div className="overflow-x-auto bg-white rounded-lg border border-dark-600 shadow-sm">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-dark-800/50 text-light-200 text-sm md:text-base border-b border-dark-600/50">
              <tr>
                <th className="px-5 py-4">Image</th>
                <th className="px-5 py-4">Name</th>
                <th className="px-5 py-4">Price</th>
                <th className="px-5 py-4">Qty</th>
                <th className="px-5 py-4">Address</th>
                <th className="px-5 py-4">Band Color</th>
                <th className="px-5 py-4">Dial Color</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {orders
                .filter(
                  (order) =>
                    order.addressOne && order.addressOne.trim() !== ""
                )
                .map((order) => (
                  <tr
                    key={order._id}
                    className="border-b border-dark-600/50 hover:bg-dark-800/30 transition-all duration-200"
                  >
                    <td className="px-5 py-4">
                      <img
                        src={
                          order.productImage.startsWith("/")
                            ? `${backendURL}${order.productImage}`
                            : order.productImage
                        }
                        alt={order.productShortName}
                        className="w-14 h-14 object-contain rounded-lg"
                      />
                    </td>
                    <td className="px-5 py-4 font-medium text-light-100">{order.productShortName}</td>
                    <td className="px-5 py-4 text-gradient font-semibold">Rs {order.price}</td>
                    <td className="px-5 py-4 text-light-200">{order.quantity}</td>
                    <td className="px-5 py-4 text-light-300">{order.addressOne}</td>
                    <td className="px-5 py-4 text-light-300">{order.bandColor || "—"}</td>
                    <td className="px-5 py-4 text-light-300">{order.dialColor || "—"}</td>
                    <td className="px-5 py-4">
                      <span className={`capitalize px-3 py-1 rounded-full text-xs font-medium ${
                        order.status === "pending" 
                          ? "bg-gold/20 text-gold border border-gold/30"
                          : order.status === "completed"
                          ? "bg-green-500/20 text-green-400 border border-green-500/30"
                          : "bg-red-500/20 text-red-400 border border-red-500/30"
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      {order.status === "pending" &&
                      canCancel(order.createdAt) ? (
                        <button
                          onClick={() => handleCancel(order._id)}
                          className="px-4 py-1.5 border border-accent/50 text-accent rounded-lg hover:bg-accent/10 transition-all duration-200"
                        >
                          Cancel
                        </button>
                      ) : (
                        <span className="text-dark-500">—</span>
                      )}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {orders.length === 0 && (
          <div className="mt-10 text-center text-light-300 text-base">
            No orders found.
          </div>
        )}
      </div>
    </div>
  );
}
