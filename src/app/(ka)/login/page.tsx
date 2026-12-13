import { Account, accountMetadata } from "@/components/auth/account";

export const metadata = accountMetadata("ka", "login");

export default function AccountPage() {
  return <Account locale="ka" page="login" mode="hire" />;
}
