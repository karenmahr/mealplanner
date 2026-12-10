import { signOut } from '@/auth';
import { Button } from '@/components/ui/Button';

export function SignOutButton() {
  return (
    <form
      action={async () => {
        'use server';
        await signOut({ redirectTo: '/' });
      }}
    >
      <Button type="submit" variant="quiet">
        Sign Out
      </Button>
    </form>
  );
}
