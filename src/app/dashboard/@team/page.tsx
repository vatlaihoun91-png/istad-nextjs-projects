import Link from "next/link";

export default function TeamSlotPage() {
  return (
    <article className="rounded-lg border p-5">
      <h2 className="font-semibold">Team</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Manage the people who run the store.
      </p>
      <Link
        href="/dashboard/team"
        className="mt-4 inline-block text-sm font-medium underline"
      >
        Open team
      </Link>
    </article>
  );
}