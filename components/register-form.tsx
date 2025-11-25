'use client';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormField, FormItem, FormLabel, FormControl, FormMessage, Form } from './ui/form';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { FieldGroup } from './ui/field';
import { registerSchema } from '@/lib/validators/register';
import { userClient } from '@/lib/api/userClient';
import { makeToastError, makeToastSucess } from '@/lib/toast';
import { signIn } from 'next-auth/react';

type RegisterInput = z.infer<typeof registerSchema>;

const RegisterForm = () => {
  const form = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (values: RegisterInput) => {
    const { email, password } = values;

    try {
      const result = await userClient.auth({
        authType: 'register',
        email,
        password,
      });
      if (result) makeToastSucess('Registered Successfuly!');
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
          <h1 className='text-2xl font-bold'>Get Started</h1>
          <p className='text-muted-foreground text-balance'>Create an account</p>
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

            <FormField
              control={form.control}
              name='confirmPassword'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirm Password</FormLabel>
                  <FormControl>
                    <Input type='password' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className='w-full text-center'>
              <Button type='submit'>Register</Button>
            </div>
          </form>
        </Form>
      </FieldGroup>
    </div>
  );
};

export default RegisterForm;
