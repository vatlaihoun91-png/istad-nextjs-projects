import { Suspense } from "react";
import SearchPageContent from "@/components/search/SearchPageContent";

export default function SearchPage() {
  return (
    <Suspense fallback={<p role="status">Loading search...</p>}>
      <SearchPageContent />
    </Suspense>
  );
}
