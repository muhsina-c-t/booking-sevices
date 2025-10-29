import commonAPI from "./commonAPI"
import SERVER_URL from "./serverURL"

//API call for Adding users
export const addUsersAPI = async(reqBody)=>{
   return await commonAPI("POST",`${SERVER_URL}/add`,reqBody)
}

export const getAllUsersAPI = async(searchKey)=>{
   return await commonAPI("GET",`${SERVER_URL}/get?search=${searchKey}`,{})
}

export const deletUserAPI = async(id)=>{
   return await commonAPI("DELETE",`${SERVER_URL}/delete/:id${id}`,{})
}



