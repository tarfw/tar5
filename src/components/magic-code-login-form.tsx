import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { db } from "@/lib/db";

export function MagicCodeLoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [step, setStep] = useState<'email' | 'code'>('email'); // email or code
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      await db.auth.sendMagicCode({ email });
      setStep('code');
      setMessage('Check your email for the magic code');
    } catch (err: any) {
      setError(err.message || 'Failed to send magic code');
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      await db.auth.signInWithMagicCode({ email, code });
    } catch (err: any) {
      setError(err.message || 'Failed to sign in');
    }
  };

  return (
    <form 
      className={cn("flex flex-col gap-6", className)} 
      onSubmit={(e) => {
        e.preventDefault();
        if (step === 'email') {
          handleSendCode(e);
        } else {
          handleSignIn(e);
        }
      }}
      {...props}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">
            {step === 'email' ? 'Sign in to your account' : 'Enter magic code'}
          </h1>
          <p className="text-muted-foreground text-sm text-balance">
            {step === 'email' 
              ? 'Enter your email to receive a magic code' 
              : `Enter the code sent to ${email}`}
          </p>
        </div>
        
        {message && (
          <div className="p-2 text-sm text-green-600 bg-green-50 rounded-md">
            {message}
          </div>
        )}
        
        {error && (
          <div className="p-2 text-sm text-red-600 bg-red-50 rounded-md">
            {error}
          </div>
        )}
        
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input 
            id="email" 
            type="email" 
            placeholder="m@example.com" 
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={step === 'code'}
          />
        </Field>
        
        {step === 'code' && (
          <Field>
            <FieldLabel htmlFor="code">Magic Code</FieldLabel>
            <Input 
              id="code" 
              type="text" 
              placeholder="Enter 6-digit code" 
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
          </Field>
        )}
        
        <Field>
          <Button type="submit">
            {step === 'email' ? 'Send Magic Code' : 'Sign In'}
          </Button>
        </Field>
        
        {step === 'code' && (
          <Field>
            <Button 
              type="button" 
              variant="outline"
              onClick={() => setStep('email')}
            >
              ← Back to email
            </Button>
          </Field>
        )}
      </FieldGroup>
    </form>
  );
}