import Image from "next/image";

export default function Loading() {
  return (
    <div className="flex justify-center items-center mt-20 text-3xl font-semibold">
      <Image src="/Spinner.svg" alt="..." width={50} height={50} />
    </div>
  );
}
