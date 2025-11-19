import React, { useState, useEffect } from "react";
import ApiService from "../services/api-service";
import axios from "axios";
import './ManageReservationsTab.css'; 

function ManageReservationsTab() {
// Define the functional component using the arrow function syntax
  //const [foodItems, setFoodItems] = useState([]);
  const [Reservations, setReservations] = useState([]);
  const [editingItemId, setEditingItemId] = useState(null); // State to track which item is being edited
  const [editFormData, setEditFormData] = useState({ // State for the edit form data
    customer_id: "",
    reservation_date: "",
    time_slot: "",
    table_number: "",

  });
  
  const API_URL = 'http://localhost:5000/reservations'; // Backend API URL

  useEffect(() => {
    fetchReservations();
  }, []);
    
  const fetchReservations = async () => {
    try {
      const response = await axios.get(API_URL);
      setReservations(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleDelete = async (id) => {
    const userConfirmed = window.confirm("Are you sure you want to delete this item?");

    if (userConfirmed) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchReservations(); // Refresh the list after deletion
      } catch (error) {
        console.error("Error deleting item:", error);
      }
    } else {
      console.log("Deletion cancelled.");
    }
  };

 

 

    return (
        <div className="Admin-container">
      <h1>Manage Reservations</h1>
      
      {/* Table Structure */}
      <table className="food-table">
        <thead>
          <tr>
            <th>Reservation_ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Customer_ID</th>
            <th>Reservation _Date</th>
            <th>Time Slot</th>
            <th>Table Number</th>
            
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {Reservations.map((item) => (
            <tr key={item.reservation_id}>
              
                
                <>
                  <td>{item.reservation_id}</td>
                  <td>{item.customer_name}</td>
                  <td>{item.customer_email}</td>
                  <td>{item.customer_id}</td>
                  <td>{item.reservation_date}</td>
                  <td>{item.time_slot}</td>
                  <td>{item.table_number}</td>
                  
                  
                  <td>
                    
                    <button onClick={() => handleDelete(item.reservation_id)} className="delete-button">Delete</button>
                  </td>
                </>
              
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    );
}

export default ManageReservationsTab; // Export the function