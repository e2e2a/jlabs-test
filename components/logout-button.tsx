'use client';
import { Button } from './ui/button';
import { signOut } from 'next-auth/react';

const LogoutButton = () => {
  return (
    <div>
      <Button variant={'outline'} onClick={() => signOut()}>
        Logout
      </Button>
    </div>
  );
};

export default LogoutButton;
