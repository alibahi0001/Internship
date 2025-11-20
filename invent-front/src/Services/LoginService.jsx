import axios from 'axios';
const LOGIN_URL = 'http://localhost:9191/invent/login'; // Replace with the actual login URL


    //for posting into the db
	export const registerNewUser = (user) => {
		return axios.post(LOGIN_URL, user);
	}
	
	//for pulling from the db and validating
	export const validateUser=(userId,password) =>{
		return axios.get(LOGIN_URL+"/"+userId+"/"+password);
	}
	
	
	export const getUserDetails=()=> {
		return axios.get(LOGIN_URL);
	}