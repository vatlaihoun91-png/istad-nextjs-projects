"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function SearchPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  return (
    <div>
      <button
        className="border p-4 rounded bg-blue-400 hover:bg-blue-800"
        onClick={() => router.push("/")}
      >
        Home Page
      </button>
      <button
        className="border p-4 rounded bg-blue-400 hover:bg-blue-800"
        onClick={() => router.forward()}
      >
        Next page
      </button>
      <button
        className="border p-4 rounded bg-blue-400 hover:bg-blue-800"
        onClick={() => router.back()}
      >
        Back from Previous Page
      </button>
      search params: {searchParams.get("category")}
    </div>
  );
}
