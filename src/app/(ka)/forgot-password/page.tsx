import { Account, accountMetadata } from "@/components/auth/account";

export const metadata = accountMetadata("ka", "forgot-password");

export default function AccountPage() {
  return <Account locale="ka" page="forgot-password" mode="hire" />;
}
