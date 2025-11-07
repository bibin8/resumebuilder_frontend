import { commonAPI } from "./commonAPI";
import { serverURL } from "./serverURL";


//ADD RESUME API CALL - POST (reqBody)
export const addResumeAPI = async (reqBody) => {
  return await commonAPI("POST", `${serverURL}/resume`, reqBody);
};


//Add resume history API CALL - POST (reqBody)
export const addHistoryAPI =async (reqBody)=> {
  return await commonAPI ('POST',`${serverURL}/history`, reqBody);
}


//get all resume history API CALL - GET
export const getHistoryAPI =async () =>{
  return await commonAPI ('GET', `${serverURL}/history`,{});
}

//delete resume history API CALL - DELETE (id)
export const deleteHistoryAPI =async (id)=>{
return await commonAPI ('DELETE', `${serverURL}/history/${id}`,{});
}

//get resume details by id API CALL - GET (id)
export const getResumeAPI =async (id)=>{
  return await commonAPI ('GET', `${serverURL}/history/${id}`,{});
}


//Add resume history API CALL - POST (reqBody)
export const updateResumeAPI =async (id,reqBody)=> {
  return await commonAPI ('PUT',`${serverURL}/history/${id}`, reqBody);
}