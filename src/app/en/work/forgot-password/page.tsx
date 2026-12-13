import { Account, accountMetadata } from "@/components/auth/account";

export const metadata = accountMetadata("en", "forgot-password");

export default function AccountPage() {
  return <Account locale="en" page="forgot-password" mode="work" />;
}
