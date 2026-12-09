import Link from "next/link";

type DashboardLayoutProps = {
  children: React.ReactNode;
  product: React.ReactNode;
  team: React.ReactNode;
  users: React.ReactNode;
};

const sections = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/product", label: "Products" },
  { href: "/dashboard/team", label: "Team" },
  { href: "/dashboard/users", label: "Users" },
];

export default function DashboardLayout({
  children,
  product,
  team,
  users,
}: DashboardLayoutProps) {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 p-6">
      <header className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
        </div>
        <nav aria-label="Dashboard sections" className="flex flex-wrap gap-2">
          {sections.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="rounded-md border px-4 py-2 text-sm hover:bg-muted"
            >
              {label}
            </Link>
          ))}
        </nav>
      </header>

      <section
        aria-label="Dashboard parallel routes"
        className="grid gap-4 grid-cols-1"
      >
        {product}
        {team}
        {users}
      </section>

      {children}
    </div>
  );
}