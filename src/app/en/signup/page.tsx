import { Account, accountMetadata } from "@/components/auth/account";

export const metadata = accountMetadata("en", "signup");

export default function AccountPage() {
  return <Account locale="en" page="signup" mode="hire" />;
}
