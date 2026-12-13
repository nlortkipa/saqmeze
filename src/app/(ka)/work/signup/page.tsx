import { Account, accountMetadata } from "@/components/auth/account";

export const metadata = accountMetadata("ka", "signup");

export default function AccountPage() {
  return <Account locale="ka" page="signup" mode="work" />;
}
