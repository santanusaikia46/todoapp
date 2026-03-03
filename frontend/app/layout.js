import "./globals.css";
import { AuthProvider } from "../lib/auth";
export const metadata = {
    title: "TODO App",
    description: "A simple TODO app built with Next.js and Express",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <AuthProvider>{children}</AuthProvider>
            </body>
        </html>
    );
}