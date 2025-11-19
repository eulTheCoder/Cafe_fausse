import React, { useState, useEffect } from 'react';
import ApiService from "../services/api-service";
import './ToggleSwitch.css';
import './Reservations.css'; 

function Reserve(){

    const [numGuest, setNumGuest] = useState("");
    const [timeSlot, setTimeSlot] = useState("");
    const [customerName, setCustomerName] = useState("");
    const [customerEmail, setCustomerEmail] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [message, setMessage] = useState("");
    const [reservationDate, setReservationDate] = useState("");
    const [newsLetterSignUp, setNewsLetterSignUp] = useState(false);
    const [messageColor, setMessageColor] = useState("error");
    const [newLayoutEnabled, setNewLayoutEnabled] = useState(false);
    const [isChecked, setIsChecked] = useState(false);
    const [isTimeSlotDisabled, setIsTimeSlotDisabled] = useState(true);
    let weekDay = "";
    //const timeChooser = document.getElementById('timeSlot');
    

    function onChangeNumGuest (event){
        setNumGuest(event.target.value);
    }
     function onChangeTimeSlot (event){
        setTimeSlot(event.target.value);
        
    }
    function onChangeCustomerName (event){
        setCustomerName(event.target.value);
    }
    function onChangeCustomerEmail(event){
        setCustomerEmail(event.target.value);
    }
    function onChangePhoneNumber(event){
        setPhoneNumber(event.target.value);
    }
    
    
    const handleToggleSwitchClick = () => {
        setIsChecked(!isChecked);
        //setNewLayoutEnabled(!newLayoutEnabled);
        //alert("Staus of switch: " + isChecked)
    };

   const ToggleSwitch = ({ label }) => {
        //const [isChecked, setIsChecked] = useState(false);

        /*const toggleSwitch = () => {
            setIsChecked(!isChecked);
            alert("Staus of switch: " + isChecked)
        };*/

        return (
            <div className="toggle-container">
            {label && <span className="label-text">{label}</span>}
            <label className="toggle-switch-label" htmlFor="toggle-checkbox">
                <input
                type="checkbox"
                id="toggle-checkbox"
                checked={isChecked}
                onChange={handleToggleSwitchClick}
                className="toggle-switch-checkbox"
                />
                <span className="toggle-switch-slider" />
            </label>
            </div>
        );
    };

    function DatePickerWithDisabledPast() {
      const [minDate, setMinDate] = useState('');
      
    
      useEffect(() => {
        // Get today's date
        const today = new Date();
        const year = today.getFullYear();
        const month = (today.getMonth() + 1).toString().padStart(2, '0'); // Month is 0-indexed
        const day = today.getDate().toString().padStart(2, '0');
        
        // Format as YYYY-MM-DD
        const formattedToday = `${year}-${month}-${day}`;
        setMinDate(formattedToday);
         
      }, []); // Run once on component mount
    
      return (
        <div>
          <input
            type="date"
            id="reservationDate"
            min={minDate} // Disable dates before minDate
            onChange={onChangereservationDate} 
            required
          />
        </div>
      );
    }
    
    
  
    function onChangereservationDate(event){
        setReservationDate(event.target.value);
        const inputElement = document.getElementById('reservationDate');
        const timeChooser = document.getElementById('timeSlot');
        
        const dateString = inputElement.value; // Value is in YYYY-MM-DD format
        /*alert(dateString);*/

        if (dateString) {
            // Create a Date object from the input value
            // Use the UTC day method to avoid timezone issues
            const selectedDate = new Date(dateString); 
            const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
            const dayIndex = selectedDate.getUTCDay(); // Get weekday index (0-6)
            const dayName = weekdays[dayIndex];
        
            weekDay = dayName;
        } else {
            alert("Nothing selected");
        }
        /*alert(weekDay);*/
        setIsTimeSlotDisabled(false);
        if(weekDay === "Sunday"){
            timeChooser.options[5].disabled = true;
            timeChooser.options[6].disabled = true;
            
        }
        else{
            timeChooser.options[5].disabled = false;
            timeChooser.options[6].disabled = false;
        }
        
        

    }    
    function onSubmit(event){
           
        event.preventDefault();
        
        /*alert(numGuest + "\n" + reservationDate + "\n" + timeSlot + "\n" 
            + customerName + "\n" + customerEmail + "\n" + phoneNumber 
            + "\n" + newsLetterSignUp + "\n switch status=" + isChecked);*/
       
        /*.selectedIndex = 0;*/

       
     
        

        ApiService.reserve(numGuest,reservationDate, timeSlot, customerName, customerEmail, phoneNumber,isChecked).then(
          (response) => {
            /*alert("actual from server is" + response.data.Message);*/
            /*setMessageColor("success");*/
            setMessage(response.data.Message);
            if(response.data.Message==="Success"){
                /*alert(response.data.Message);*/
                alert("Reservation successful\n\tYour reservation detail is:" 
                + "\n      Date: " + reservationDate + "\n      Time Slot: " + timeSlot
                + "\n      Number of Guests: " + numGuest
                + "\n      Customer Name: " + customerName
                + "\n      Phone Number: " + phoneNumber
                + "\n\n      Same is emailed to you via, " + customerEmail
                );
                setMessageColor("success");
            }
            else{
                alert("No available tables for the selected date and time slot. Please choose a different time.");
                setMessageColor("error");
                
            }
          },
          (error) => {
              setMessageColor("error");
              setMessage(error.toString());
          }
        );
        document.getElementById('reservationForm').reset();
        setCustomerName("");
        setCustomerEmail("");
        setPhoneNumber("");
        setIsChecked(false);
        //setNumGuest("");
        const numGuestStatus = document.getElementById('numGuest');
        numGuestStatus.value="";
        //const timeSlotStatus = document.getElementById('timeSlot');
        setTimeSlot("");
        setIsTimeSlotDisabled(true);
        const reservationDateStatus = document.getElementById('reservationDate').value;
        
        const dateString = toString(reservationDateStatus.value);
      
    }

    /*# ---Customers should have a “Customer ID”, “Customer
        # Name”, “Customer Email”, “Phone Number” and “Newsletter Signup”. Reservations
        # should have a “Reservation ID”, “Customer ID”, “Time Slot” (date and time), and “Table
        # Number”.---
    */

 return(
  <div id="card">
    <form  onSubmit={onSubmit} id="reservationForm">
    <h2 >Reserve a table at Cafe Fausse</h2>
    {message ? (<p className={messageColor}>{message}</p>):"" }
    
    
    <div class="form-row-flex"> 
        <label htmlFor="numGuest"><b>No of Guests</b></label>
        <select id="numGuest" onChange={onChangeNumGuest} required>
          <option value="" disabled selected>No of guest</option>
          <option value="4">{'< 4'}</option>
          <option value="8">4 to 8</option>
          <option value="12">8 to 12</option>
        </select>
    </div>
    
    <div class="form-row-flex">
        <label htmlFor="reservationDate"><b>Reservation Date</b></label>
        
        <div class="date-picker-wrapper">
            {DatePickerWithDisabledPast() }
        </div>
    </div>
   
    <div class="form-row-flex">
        <label htmlFor="timeSlot"><b>Pick a Time</b></label>
        <select id="timeSlot" disabled={isTimeSlotDisabled} value={timeSlot} onChange={onChangeTimeSlot} required>
            <option value="" disabled selected>Pick a time slot</option>
            <option value="56Slot">5 PM - 6 PM</option>
            <option value="67Slot">6 PM - 7 PM</option>
            <option value="78Slot">7 PM - 8 PM</option>
            <option value="89Slot">8 PM - 9 PM</option>
            <option value="89Slot">9 PM - 10 PM</option>
            <option value="1011Slot">10 PM - 11 PM</option>
        </select>
    </div>
    
    <div class="form-row-flex">
        <label htmlFor="customerName"><b>Name</b></label>
        <input type="text" id="customerName" value={customerName} onChange={onChangeCustomerName} placeholder="Enter your name..." required/>
    </div>
    
    <div class="form-row-flex">
        <label htmlFor="customerEmail"><b>Email Address</b></label>
        <input type="email" id="customerEmail" value={customerEmail} onChange={onChangeCustomerEmail} placeholder="Enter your email..." required/>
    </div>
    
    <div class="form-row-flex">
        <label htmlFor="phoneNumber"><b>Phone Number(optional)</b></label>
        <input type="text" id="phoneNumber" value={phoneNumber} onChange={onChangePhoneNumber} placeholder="Enter your phone number..."/>      
    </div>     
    
    <div class="form-row-flex">
        {/* The ToggleSwitch part might need specific adjustments depending on its internal code, 
           but we apply the flex class to the wrapper div here too. */}
        <div> 
            <ToggleSwitch
                label="Subscribe to a newsletter feed"
                handleToggle={handleToggleSwitchClick}
            />
        </div>
    </div>

    <div >
      <button type="submit">Reserve</button>
    </div>
  </form>
  </div>
 )

}
export default Reserve;
