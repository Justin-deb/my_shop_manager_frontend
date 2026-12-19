import { loginDto } from "@/models/auth/LoginDto"
import { RegisterDto } from "@/models/auth/RegisterDto"


//UserContext should have: userId, sessionToken. Maybe email
export const register = async (user:RegisterDto) =>{
    const res = await fetch('/api/user/register',{
        method:"POST",
        credentials:"include",
        headers:{
            'Content-Type':'application/json'
        },
        body:JSON.stringify(user)
    });

    if(!res.ok){
        throw new Error(`Failed registration: ${res.status}`);
    }

    const sessionToken = res.headers.get('authorization');
}

export const login = async (user:loginDto) =>{
    const res = await fetch(`/api/user/login?email=${user.email}&password=${user.password}`,{
        method:"POST",
        credentials:"include",
        headers:{
            'Content-Type':'application/json'
        }
    });

    if(!res.ok){
        throw new Error(`Failed registration: ${res.status}`);
    }

    const sessionToken = res.headers.get('authorization');
}

export const logout = async () =>{}