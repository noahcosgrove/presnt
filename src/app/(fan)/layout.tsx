import BottomNav from "@/app/components/BottomNav";

export default function FanLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto">
      <main className="flex-1 pb-20">{children}</main>
      <BottomNav />
    </div>
  );
}
