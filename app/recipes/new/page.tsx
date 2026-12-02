import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import RecipeForm from '@/app/components/recipes/RecipeForm';

export default async function NewRecipePage() {
  const session = await auth();
  
  if (!session?.user) {
    redirect('/login');
  }
  return (
    <main className="page-shell max-w-3xl py-12 sm:py-16">
      <RecipeForm mode="create" />
    </main>
  );
}
