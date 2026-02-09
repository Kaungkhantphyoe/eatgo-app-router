import { getServerSession } from "next-auth";

export default async function Home() {
  const session = await getServerSession();

  return <h1> Orders Page : {session?.user?.email}</h1>;
}
