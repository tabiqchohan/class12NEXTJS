"use client"
import { signIn } from "next-auth/react";
export default function SignInPage(){
    return(
        <div>
            <h1 className="pl-5 pr-5 ml-5 mr-5 font-bold text-4xl">Sign In</h1>
            <button onClick={()=>signIn('github')} className="bg-blue-900 text-center text-white flex justify-between pl-5 pr-5 ml-5 mr-5 mt-5 text-4xl border-collapse border-rounded-sm">Sign In with Github</button>
        </div>
    )
}