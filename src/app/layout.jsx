import "./globals.css";

export const metadata = {
    title: "TaskMaster | Premium Task Management",
    description: "Manage your tasks with style and efficiency.",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body suppressHydrationWarning={true}>{children}</body>
        </html>
    );
}
