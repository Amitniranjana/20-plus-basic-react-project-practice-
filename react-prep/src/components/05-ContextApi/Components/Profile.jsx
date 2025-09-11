import React from 'react'
import UserContext from '../Context/UserContext'
import { useContext } from 'react';
const Profile = () => {

    const {user} =useContext(UserContext);
     if (!user) {
        console.log("user is not defined")
        return <div>Please login</div>;
    }
  return (
    <div className='bg-amber-800'>welcome {user.userName}</div>
  )
}

export default Profile