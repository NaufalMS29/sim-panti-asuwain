import { AuthSplitLayout } from "@/features/auth/components/AuthSplitLayout";
import { RegisterForm } from "@/features/auth/components/RegisterForm";

export default function RegisterPage() {
  return (
    <AuthSplitLayout maxWidthClass="max-w-lg">
      <RegisterForm />
    </AuthSplitLayout>
  );
}
