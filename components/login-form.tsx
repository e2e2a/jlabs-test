'use client';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormField, FormItem, FormLabel, FormControl, FormMessage, Form } from './ui/form';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { FieldGroup } from './ui/field';
import { userClient } from '@/lib/api/userClient';
import { makeToastError, makeToastSucess } from '@/lib/toast';
import { loginSchema } from '@/lib/validators/login';
import { signIn } from 'next-auth/react';

type LoginInput = z.infer<typeof loginSchema>;

const RegisterForm = () => {
  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (values: LoginInput) => {
    const { email, password } = values;

    try {
      const result = await userClient.auth({
        authType: 'login',
        email,
        password,
      });
      if (result) makeToastSucess('Redirecting To Homepage!');
      await signIn('credentials', {
        email: result.email,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      makeToastError(message);
    }
  };

  return (
    <div className='p-6 md:p-8'>
      <FieldGroup>
        <div className='flex flex-col items-center gap-2 text-center'>
          <h1 className='text-2xl font-bold'>Welcome back</h1>
          <p className='text-muted-foreground text-balance'>Login to your JLabs Inc account</p>
        </div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-8'>
            <FormField
              control={form.control}
              name='email'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type='email' placeholder='m@example.com' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name='password'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type='password' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className='w-full text-center'>
              <Button type='submit'>Login</Button>
            </div>
          </form>
        </Form>
      </FieldGroup>
    </div>
  );
};

export default RegisterForm;
