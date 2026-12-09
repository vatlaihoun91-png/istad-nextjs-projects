"use client";

import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function SearchProductComponent() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const [value, setValue] = useState(searchParams.get("query") ?? "");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setValue(searchParams.get("query") ?? "");
  }, [searchParams]);

  useEffect(
    () => () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    },
    []
  );

  function handleSearch(term: string) {
    setValue(term);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());

      if (term.trim()) {
        params.set("query", term);
      } else {
        params.delete("query");
      }

      const queryString = params.toString();
      router.replace(queryString ? `${pathname}?${queryString}` : pathname);
    }, 300);
  }

  return (
    <input
      type="text"
      placeholder="Search products..."
      aria-label="Search products"
      value={value}
      onChange={(e) => handleSearch(e.target.value)}
      className="w-full rounded-lg border p-3"
    />
  );
}