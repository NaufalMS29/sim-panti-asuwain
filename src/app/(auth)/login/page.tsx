import { Suspense } from "react";
import { AuthSplitLayout } from "@/features/auth/components/AuthSplitLayout";
import { LoginForm } from "@/features/auth/components/LoginForm";

interface LoginPageProps {
  searchParams: Promise<{ error?: string }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const resolvedParams = await searchParams;

  return (
    <AuthSplitLayout maxWidthClass="max-w-md">
      <Suspense fallback={null}>
        <LoginForm oauthError={resolvedParams?.error} />
      </Suspense>
    </AuthSplitLayout>
  );
}
