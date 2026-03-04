'use client'

import React, { useState } from 'react'
import {Input} from '@/components/ui/input'
import { Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { UserRound } from 'lucide-react';
import { registerClient } from '@/services/auth';


function Register() {

    const[name, setName] = useState(""); 
    const[Email, setEmail] = useState(""); 

      const btnFunc = async() =>{
      const response = await registerClient(name,Email);
      
      if(response !== "Client already exists" && response !== "Failed to register client"){
        const token = response;
        localStorage.setItem("accessToken",token);

        console.log(localStorage.getItem("accessToken"));
        localStorage.setItem("clientName",name);

        alert("Client Registered Successfully");
    }else{
        alert(response);}

    }
  return (
    <div className='text-white flex flex-col gap-8'>
    <h1 className='text-center text-4xl font-bold mb-[20px]'>Create an Account</h1>
   <div className='flex gap-4 m-auto'>
    <UserRound/>
    <Input 
    placeholder='Enter Your Name'
    className='w-[350px] bg-purple-400'
    value={name}
    onChange={(e) => setName(e.target.value)}/>
    </div>

    <div className='flex gap-4 m-auto'>
    <Mail size={30}/>
    <Input 
    placeholder='Enter Your Email'
    className='w-[350px] bg-purple-400'
    value={Email}
    onChange={(e) => setEmail(e.target.value)}/>
    </div>

    <Button className='py-6 px-12 text-[24px] font-base m-auto' onClick={btnFunc}>Register</Button>

    </div>
  )
}

export default Register
