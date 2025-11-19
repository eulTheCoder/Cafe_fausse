import React, { useState } from "react";
import ApiService from "../services/api-service";
import './Subscribe.css'; // Import the new CSS file

function Subscribe(){

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [message, setMessage] = useState("");
    const [messageColor, setMessageColor] = useState("error");
    const [signUp, setSignUp ] = useState(true);

    function onChangeName (event){
        setName(event.target.value);
    }
    function onChangeEmail(event){
        setEmail(event.target.value);
    }
     function onChangePhoneNumber(event){
        setPhoneNumber(event.target.value);
    }
    function onSubmit(event){
        event.preventDefault();
        //setSignUp(true);
        // Note: ApiService.register might need adjustment depending on how 'signUp' is used in the service
        ApiService.register(name, email, phoneNumber, signUp).then(
          (response) => {
            setMessageColor("success");
            setMessage(response.data.Message);
            setName("");
            setEmail("");
            setPhoneNumber("");
          },
          (error) => {
              setMessageColor("error");
              const errorMessage = error.response?.data?.Message || 'An error occurred. Please try again.';
              setMessage(errorMessage);
          }
        );
    }

 return(
  // Added class name for better styling control instead of just 'id'
  <div className="subscribe-card"> 
    <form  onSubmit={onSubmit}>
    <h2 className="subscribe-heading">Subscribe to Our Newsletter</h2>
    {/* Applied classes for success/error messages */}
    {message ? (<p className={`message ${messageColor}`}>{message}</p>):"" } 
    <div className="form-group">
      <label htmlFor="name">Full Name</label>
      <input type="text" id="name" value={name} onChange={onChangeName} placeholder="Enter Full Name..." required/>
    </div>
    <div className="form-group">
      <label htmlFor="email">Email</label>
      <input type="email" id="email" value={email} onChange={onChangeEmail} placeholder="Enter Email..." required/>
    </div>
    <div className="form-group">
      <label htmlFor="phoneNumber">Phone Number(optional)</label>
      <input type="text" id="phoneNumber" value={phoneNumber} onChange={onChangePhoneNumber}  placeholder="Phone Number..." />
    </div>

    <div className="form-group">
      <button type="submit" className="submit-btn">Subscribe</button>
    </div>
  </form>
  </div>
 )

}
export default Subscribe;