import { apiClient } from "."

export const getReq = async(path)=>{
    try{
        const res = await apiClient.get(path);
        return res
    }catch(error){
        throw new Error(`Axios catch error: ${error}`);
        
    }
}

export const postReq = async(path,data)=>{
    try{
        const res = await apiClient.post(path,data);
        return res
    }catch(error){
        throw new Error(`Axios catch error: ${error}`);
        
    }
}
export const deleteReq = async(path)=>{
    try{
        const res = await apiClient.delete(path);
        return res
    }catch(error){
        throw new Error(`Axios catch error: ${error}`);
        
    }
}
export const putReq = async(path,data)=>{
    try{
        const res = await apiClient.put(path,data);
        return res
    }catch(error){
        throw new Error(`Axios catch error: ${error}`);
        
    }
}