import { ReactNode } from "react";
import Header from "./Header";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="px-4 md:px-8 lg:px-16 py-7">
        {children}
      </main>
    </div>
  );
};

export default Layout;
