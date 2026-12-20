import { signOut } from "next-auth/react";
export default function SignOutPage(){
    return(
        <div>
            <h1 className="pl-5 pr-5 ml-5 mr-5 font-bold text-4xl">Sign Out</h1>
            <button onClick={()=>signOut()}className="bg-blue-900 text-center text-white flex justify-between text-4xl pl-5 pr-5 ml-5 mr-5 mt-5">Sign Out</button>
        </div>
    )
}