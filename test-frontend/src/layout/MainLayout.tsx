import type { ReactNode } from "react";
import { Toaster } from "sonner";
import { Header } from "../components/shared/Header";
import { Footer } from "../components/shared/Footer";

interface Props {
    children: ReactNode;
}

export const MainLayout = ({ children }: Props) => {
    return (
        <div
            className="container relative"
        >
            <Toaster position="top-right" theme="dark" />
            <Header />
            <main className="main-content">
                {children}
            </main>
            <Footer />
        </div>
    );
};