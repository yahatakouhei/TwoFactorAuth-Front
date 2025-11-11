import React from "react";

export const metadata = {
    title: "管理画面",
};

export default function AdminRootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ja">
            <body>
                {children}
            </body>
        </html>
    );
}