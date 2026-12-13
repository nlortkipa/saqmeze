import { Account, accountMetadata } from "@/components/auth/account";

export const metadata = accountMetadata("en", "login");

export default function AccountPage() {
  return <Account locale="en" page="login" mode="hire" />;
}
