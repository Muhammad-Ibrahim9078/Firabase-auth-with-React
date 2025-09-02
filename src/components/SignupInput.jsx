import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import {auth} from '../config/Firbase.js'




function LoginInput() {
  const [email, setEmail] = useState("")
  const [password, setPass] = useState("")

  function handleInput(e) {
    setEmail(e.target.value)
  }

  function handlePass(e) {
    setPass(e.target.value)
  }


  
 
     function signUpBtn(){
       createUserWithEmailAndPassword(auth, email, password)
   .then((userCredential) => {
     // Signed up 
     const user = userCredential.user;
     console.log(user)
   })
   .catch((error) => {
     console.log(error)
   });
 
     }








  
    function signUpBtn(){
      createUserWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed up 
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
        <h1 className='text-center font-bold text-[25px]'>SignUp Page</h1>
        <br /><br />


        <h3>Email:</h3>
        <input 
          type="email" 
          onChange={handleInput}
          value={email}
          placeholder='Enter Valid Email'
          className='pl-[5px] p-[2px] border-[1px] rounded w-full'
        />

        <br /><br />

        <h3>Password:</h3>
        <input 
          type="password" 
          onChange={handlePass}
          value={password}
          placeholder='6 Digit Password'
          className='pl-[5px] p-[2px] border-[1px] rounded w-full'
        />

        <br /><br />

        <div className='flex justify-center'>
          <button 
            onClick={signUpBtn}
            className='bg-green-300 p-[8px] hover:bg-green-400 rounded w-full'
            
          >
            Signup
          </button>
        </div>

        <br /><br />

        <p>
          Already Have an Account ? 
          <Link 
            to={'/login'} 
            className='text-blue-400 hover:bg-green-400 rounded p-[3px] hover:text-white' 
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}

export default LoginInput
