import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {auth} from '../config/Firbase.js'
import { signInWithEmailAndPassword } from 'firebase/auth'


function LoginInput() {
  
    const [email, setEmail] = useState("")
    const [password, setPass] = useState("")

    function handleInput(e){
        setEmail(e.target.value)
    }

    function handlePass(e){
        setPass(e.target.value)
    }



    function loginBtn(){
      signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    console.log(user)
  })
  .catch((error) => {
    console.log(error)
  });

    }



  return (
    <div className='flex justify-center'>

        <br /><br /><br />


        <div className='p-[50px] shadow'>
        <h1 className='text-center font-bold text-[25px]'>Login Page</h1>
              <br /><br />

      <h3>Email:</h3>
      <input type="email" 
      onChange={handleInput}
      value={email}
      placeholder='Enter Valid Email'
      className='pl-[5px] p-[2px] border-[1px] rounded w-full'
      />

      <br />
      <br />
      
      <h3>Password:</h3>
      <input type="password" 
      onChange={handlePass}
      value={password}
      placeholder='6 Digit Password'
      className='pl-[5px] p-[2px] border-[1px] rounded w-full'
      />

      <br /><br />

      <div className='flex justify-center'>
        <button className='bg-green-300 p-[8px] hover:bg-green-400 rounded w-full' onClick={loginBtn}>Login</button>
      </div>

      <br /><br />

      <p>Don't Have an Account ? <Link to={'/signup'} className='text-blue-400 hover:bg-green-400 rounded p-[3px] hover:text-white'>Signup</Link></p>
    
        </div>

        </div>
  )
}

export default LoginInput
