import { redirect } from "next/navigation";

// The source homepage ("NEW") is out of scope; send visitors to the cloned Work page.
export default function Home() {
  redirect("/work");
}
