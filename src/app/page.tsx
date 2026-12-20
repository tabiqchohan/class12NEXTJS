"use client"
import { SessionWrapper } from "./components/SessionWrapper";
import SignInPage from "./components/login/LoginComponent";
import SignOutPage from "./components/login/SignOutComponent";
import { auth } from "../../lib/auth";
export default async function Home(){
  const session =await auth()
  const isAuthenticated = !!session?.user
  return(
    <div className=" flex justify-between-center font-bold mt-56 ml-56 items-center mr56 ">
      <SessionWrapper>
        {isAuthenticated}
        <SignInPage/>
        <SignOutPage/>
      </SessionWrapper>
    </div>
  )
}