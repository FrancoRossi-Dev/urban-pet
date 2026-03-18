import { notFound } from "next/navigation";
import { getVetByName } from "@/features/vetData/vetServices";

export default async function Page({
  params,
}: {
  params: Promise<{ vetName: string }>;
}) {
  const { vetName } = await params;

  const data = await getVetByName(vetName);

  if (!data) {
    notFound();
  }

  return <h1>{data.name}</h1>;
}