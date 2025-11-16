import { auth } from "@/auth";
import { redirect } from "next/navigation";
import SigninForm from "./signin-form";

export default async function SigninPage() {
  const session = await auth();

  if (session) {
    redirect("/");
  }

  return <SigninForm />;
}
