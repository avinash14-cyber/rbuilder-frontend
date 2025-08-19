import { serverURL } from "./serverURL";
import { commonAPI } from "./commonAPI";

// 1. To add resume details to server -POST -reqbody

export const addResumeAPI=async(reqBody)=>{
    return await commonAPI('post',`${serverURL}/resumes`,reqBody)
}

//2. history added to the server-

export const addResumeHistoryAPI=async(reqBody)=>{
    return await commonAPI('post',`${serverURL}/history`,reqBody)
}

//3. get history from server using GET method

export const getResumeHistoryAPI=async()=>{
    return await commonAPI('get',`${serverURL}/history`,"")
}

//4.Remove from history ,delete method


export const deleteResumeHistoryAPI=async(id)=>{
    return await commonAPI('delete',`${serverURL}/history/${id}`,"")
}

//5. get resume for edit from the server

export const getResumeAPI=async(id)=>{
    return await commonAPI('get',`${serverURL}/history/${id}`,"")
}

//6.Get resume edit from server
export const getResumeEditHistoryAPI=async(id)=>{
    return await commonAPI('get',`${serverURL}/history/${id}`,"")
}

//

export const updateHistoryAPI=async(id,reqbody)=>{
    return await commonAPI('put',`${serverURL}/history/${id}`,reqbody)
}