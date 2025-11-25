'use client';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { FieldDescription } from '@/components/ui/field';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import LoginForm from './login-form';
import RegisterForm from './register-form';

export function AuthForm({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div className={cn('flex flex-col items-center w-full gap-6', className)} {...props}>
      <Card className='overflow-hidden p-0 max-w-lg w-full'>
        <CardContent className='p-0'>
          <Tabs defaultValue='account'>
            <TabsList className='w-full p-0 rounded-none m-0'>
              <TabsTrigger value='account'>Account</TabsTrigger>
              <TabsTrigger value='password'>Password</TabsTrigger>
            </TabsList>
            <TabsContent value='account'>
              <LoginForm />
            </TabsContent>
            <TabsContent value='password'>
              <RegisterForm />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
      <FieldDescription className='px-6 text-center'>
        By clicking continue, you agree to our <a href='#'>Terms of Service</a> and <a href='#'>Privacy Policy</a>.
      </FieldDescription>
    </div>
  );
}
