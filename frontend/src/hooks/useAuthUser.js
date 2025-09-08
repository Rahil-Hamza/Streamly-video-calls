import React from 'react'
import { getAuthUser } from '../lib/api';
import { useQuery } from '@tanstack/react-query';

const useAuthUser = () => {
  const authUser = useQuery({
    // Is for auth
    queryKey: ["authUser"],
    queryFn: getAuthUser ,
    retry: false, // Check auth  once only
  });

  return {isLoading: authUser.isLoading, 
          authUser: authUser?.data,
        };
}

export default useAuthUser;
