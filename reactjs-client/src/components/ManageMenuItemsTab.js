import React, { useState, useEffect } from "react";
import ApiService from "../services/api-service";
import axios from "axios";
import './ManageMenuItemsTab.css'; 

function ManageMenuItemsTab() {
// Define the functional component using the arrow function syntax
  const [foodItems, setFoodItems] = useState([]);
  const [editingItemId, setEditingItemId] = useState(null); // State to track which item is being edited
  const [editFormData, setEditFormData] = useState({ // State for the edit form data
    category: "",
    name: "",
    recipe: "",
    price: "",
    image: ""
  });

  const handleEditFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
        setEditSelectedFile(file);
        // Save ONLY the file name/path string into the edit form data state
        const imagePath = `/static/images/${file.name}`;
        setEditFormData(prevData => ({ ...prevData, image: imagePath })); 
    }
  };
  const [selectedFile, setSelectedFile] = useState(null); // State to hold the actual file object for NEW item
  const [editSelectedFile, setEditSelectedFile] = useState(null); // State to hold the actual file object for EDIT mode

  const [isAddingNewItem, setIsAddingNewItem] = useState(false); // New state for visibility
  const [newFoodItemData, setNewFoodItemData] = useState({ // New state for form inputs
    category: "",
    name: "",
    recipe: "",
    price: "",
    image: ""
  });
  const API_URL = 'http://localhost:5000/food'; // Backend API URL

  useEffect(() => {
    fetchFoodItems();
  }, []);

  const fetchFoodItems = async () => {
    try {
      const response = await axios.get(API_URL);
      setFoodItems(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleDelete = async (id) => {
    const userConfirmed = window.confirm("Are you sure you want to delete this item?");

    if (userConfirmed) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchFoodItems(); // Refresh the list after deletion
      } catch (error) {
        console.error("Error deleting item:", error);
      }
    } else {
      console.log("Deletion cancelled.");
    }
  };

  // --- handleEdit Implementation ---

  // 1. Function to start editing
  const handleEdit = (item) => {
    setEditingItemId(item.id);
    setEditFormData({
      category: item.category,
      name: item.name,
      recipe: item.recipe,
      price: item.price,
      image: item.image
    });
  };

  // 2. Function to handle input changes in the edit form
  const handleEditFormChange = (event) => {
    const { name, value } = event.target;
    setEditFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  // 3. Function to submit the updated data
  const handleUpdateSubmit = async (event) => {
    event.preventDefault();
    try {
      // Send a PUT request to update the item
      await axios.put(`${API_URL}/${editingItemId}`, editFormData);
      setEditingItemId(null); // Exit edit mode
      fetchFoodItems(); // Refresh the list
      setEditSelectedFile(null);
    } catch (error) {
      console.error("Error updating item:", error);
      alert("Failed to update item. Check console for details.");
    }
  };

  // 4. Function to cancel editing
  const handleCancelEdit = () => {
    setEditingItemId(null);
    setEditSelectedFile(null); // Clear selected file on cancel
  };

  const handleAddNewItem = () => {
    setIsAddingNewItem(true);
    setNewFoodItemData({ // Reset form when opening
            category: "", name: "", recipe: "", price: "", image: ""
    });
    setSelectedFile(null); // Clear selected file for new item
  };
  const handleNewFormChange = (event) => {
    const { name, value } = event.target;
    setNewFoodItemData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleNewItemSubmit = async (event) => {
    event.preventDefault();
    try {
        // Ensure price is a number before sending if required by backend schema
        const dataToSend = {
            ...newFoodItemData,
            price: parseFloat(newFoodItemData.price) || 0
        };

        // Use axios.post to send data to the API_URL
        await axios.post(API_URL, dataToSend); 
        
        setIsAddingNewItem(false); // Close the form
        fetchFoodItems(); // Refresh the list
        setSelectedFile(null); // Clear file state
        alert("New item added successfully!");

    } catch (error) {
        console.error("Error adding new item:", error.response ? error.response.data : error.message);
        alert("Failed to add new item. Check console for details.");
    }
  };

  const handleFileChange = (e) => {
        // Get the first file selected
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            // Save ONLY the file name/path string into the form data state
            // This is what will be sent to the backend as the 'image' field
            const imagePath = `/static/images/${file.name}`;
            setNewFoodItemData(prevData => ({ ...prevData, image: imagePath })); 
        }
    };

  const handleCancelNewItem = () => {
      setIsAddingNewItem(false);
      setSelectedFile(null);
    };


    /* 
        ============================================================
        IMPLEMENTATION AREA: MANAGE RESERVATIONS 
        
        Replace this with your React code for:
        - Displaying a list or calendar of reservations
        - Functionality to confirm, cancel, or add reservations
        - API calls to your Python backend (e.g., axios.get('/reservations'))
        ============================================================
    */
    // This is the necessary return statement for the component:
    return (
        <div className="Admin-container">
      <h1>Manage Menu Items</h1>

      {/* Add New Item Button */}
       <div className="admin-controls">
        {!isAddingNewItem && (
             <button className="add-button" onClick={handleAddNewItem}>
                + Add New MenuItem
             </button>
        )}
      </div>
       {/* Add New Item Form Section */}
       {/* Add New Item Form Section */}
            {isAddingNewItem && (
                <div className="add-form-container">
                    <h2>Add New Food Item</h2>
                    <form onSubmit={handleNewItemSubmit}>
                        <input type="text" name="category" placeholder="Category" value={newFoodItemData.category} onChange={handleNewFormChange} required />
                        <input type="text" name="name" placeholder="Name" value={newFoodItemData.name} onChange={handleNewFormChange} required />
                        <input type="text" name="recipe" placeholder="Recipe" value={newFoodItemData.recipe} onChange={handleNewFormChange} required />
                        
                        <div className="form-row-pair">
                            {/* Input for file selection */}
                            <input 
                                type="file" 
                                name="imageFile" 
                                accept="image/*" 
                                onChange={handleFileChange} 
                                className="file-input-style" // Add a class for specific styling if needed
                            />
                            {/* Display the selected filename beside the input (optional) */}
                            {/* {selectedFile && <span className="filename-display">{selectedFile.name}</span>} */}
                            <input type="number" name="price" placeholder="Price ($)" step="0.01" value={newFoodItemData.price} onChange={handleNewFormChange} required />
                        </div>
                        
                        <button type="submit" className="save-button">Submit New Item</button>
                        <button type="button" onClick={handleCancelNewItem} className="cancel-button">Cancel</button>
                    </form>
                </div>
            )}
            
            {/* Table Structure */}
            <table className="food-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Category</th>
                        <th>Name</th>
                        <th>Recipe</th>
                        <th>Price</th>
                        <th>Image Path</th> {/* Updated header name */}
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {foodItems.map((item) => (
                        <tr key={item.id}>
                            {editingItemId === item.id ? (
                                // Render an input form when editing
                                <>
                                    <td>{item.id}</td>
                                    <td><input type="text" name="category" value={editFormData.category} onChange={handleEditFormChange} className="edit-input" /></td>
                                    <td><input type="text" name="name" value={editFormData.name} onChange={handleEditFormChange} className="edit-input" /></td>
                                    <td><input type="text" name="recipe" value={editFormData.recipe} onChange={handleEditFormChange} className="edit-input" /></td>
                                    <td><input type="number" name="price" value={editFormData.price} onChange={handleEditFormChange} className="edit-input" /></td>
                                    <td>
                                        {/* Input for file selection in edit mode */}
                                        <input 
                                            type="file" 
                                            name="imageFile" 
                                            accept="image/*" 
                                            onChange={handleEditFileChange} 
                                            className="file-input-style" 
                                        />
                                        {/* Display current path if no new file selected in edit mode */}
                                        {!editSelectedFile && <span className="current-image-path">{editFormData.image}</span>}
                                    </td>
                                    <td>
                                        <div className="action-buttons-wrapper">
                                            <button onClick={handleUpdateSubmit} className="save-button">Save</button>
                                            <button onClick={handleCancelEdit} className="cancel-button">Cancel</button>
                                        </div>
                                    </td>
                                </>
                            ) : (
                                // Render regular table cells otherwise
                                <>
                                    <td>{item.id}</td>
                                    <td>{item.category}</td>
                                    <td>{item.name}</td>
                                    <td>{item.recipe}</td>
                                    <td>${item.price.toFixed(2)}</td>
                                     {/* Displaying the path string */}
                                    <td>{item.image}</td> 
                                    <td>
                                        <div className="action-buttons-wrapper">
                                            <button onClick={() => handleEdit(item)} className="edit-button">Edit</button>
                                            <button onClick={() => handleDelete(item.id)} className="delete-button">Delete</button>
                                        </div>
                                    </td>
                                </>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ManageMenuItemsTab; // Export the function