import api from '../utils/api'

import { useState, useEffect } from 'react'
import {useHistory} from 'react-router-dom'

export default function useAuth(){

    async function register(user){

        try {
            const data = await api.post('/users/register', user ).then((response) =>{
                return response.data
        })

        } catch (error) {
        console.log("STATUS:", error.response?.status)
  console.log("DATA:", error.response?.data)
  console.log("MESSAGE:", error.response?.data?.message)
            
        }
    }

    return {register}
}
