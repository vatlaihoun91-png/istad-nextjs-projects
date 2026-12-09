import Link from "next/link";

export default function UsersSlotPage() {
  return (
    <article className="rounded-lg border p-5">
      <h2 className="font-semibold">Users</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        View and manage registered users.
      </p>
      <Link
        href="/dashboard/users"
        className="mt-4 inline-block text-sm font-medium underline"
      >
        Open users
      </Link>
    </article>
  );
}