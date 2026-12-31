import React from "react";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Routes } from "react-router-dom";
import OrdersTable from "./components/OrdersTable";
import Navbar from "host/Navbar";

function DashboardApp() {

    const user = useSelector((state)=>state.auth.user)
    const [orders,setOrders] = useState([])
    const [error,setError] = useState("")
    const [loading,setLoading] = useState(true)

    useEffect(()=>{
        const fetchOrders = async ()=>{
            try{

                const response = await fetch("http://localhost:4000/orders")
    
                if(!response.ok){
                    throw new Error("Failed to fetch orders");
                }

                const data = await response.json()

                setOrders(data)

            }catch(error){
                console.error(error)
                setError("Unable to load orders")
            }finally{
                setLoading(false)
            }


        }

        fetchOrders()
    },[])
  return (
    <div className="dashboard">
      <header>
        <h1>Welcome, {user?.name || "User"}!</h1>
        <Navbar />
        <p>Dashboard Overview</p>
      </header>

      <section>
        {loading && <p>Loading orders...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && <OrdersTable orders={orders} />}
      </section>
    </div>
  );
}
export default DashboardApp