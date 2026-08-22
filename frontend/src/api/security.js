import api from "./api";
export const getSessions=()=>api.get("/security/sessions");
export const registerSession=(data)=>api.post("/security/sessions/register",data);
export const revokeSession=(id)=>api.delete(`/security/sessions/${id}`);
export const exportAccount=()=>api.get("/security/export",{responseType:"blob"});
