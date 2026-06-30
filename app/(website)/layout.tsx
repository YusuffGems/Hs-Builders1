import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export default function WebsiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="min-h-screen pt-[72px] lg:pt-[108px]">{children}</main>
      <Footer />
    </>
  );
}
