import axios from "axios";

const API_URL = "http://localhost:5000";

function register(name, email, phoneNumber, signUp) {
  return axios.post(API_URL+"/register", {
    name,
    email,
    phoneNumber,
    signUp
  });
};

function reserve(numGuest,reservationDate, timeSlot, customerName, customerEmail, phoneNumber,isChecked) {
    return axios.post(API_URL+"/reserve", {
      numGuest,
      reservationDate,
      timeSlot, 
      customerName,
      customerEmail,
      phoneNumber,
      isChecked
    });
  };

 function getSubscribers() {
    return axios.get(API_URL + '/getSubscribers');
  }

  // Method to send the newsletter content to the backend
  function sendNewsletter(subject, content) {
    return axios.post(API_URL + '/send-newsletter', {
      subject,
      content
      // Backend should retrieve the email list internally
    });
  }

function login(username, password) {
    return axios.post(API_URL+"/login", {
      username,
      password,
     
    });
  };

function getAdmin(){
    return axios.get(API_URL+"/admin");
};

/*export function getMenu() {
  return fetch(API_URL+"/menu")
    .then((response) => response.json())
    .then((data) => data);
}*/

function getMenu(){
    return axios.get(API_URL+"/menu");
};


/*function fetchFoodItems(){
    return axios.get(API_URL+"/food");
};*/


const ApiService = {
    register,
    getAdmin,
    reserve,
    getMenu,
    login,
    getSubscribers,
    sendNewsletter
    //fetchFoodItems
}


export default ApiService
