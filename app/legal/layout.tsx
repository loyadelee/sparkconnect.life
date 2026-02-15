import Link from 'next/link';

export default function LegalLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-[--color-background] flex flex-col">
            <header className="py-6 px-4 border-b border-[#2d2d44]">
                <div className="container mx-auto flex justify-between items-center">
                    <Link href="/" className="text-2xl font-bold text-white">
                        SparkConnect
                    </Link>
                    <Link href="/dashboard" className="text-sm text-gray-400 hover:text-white">
                        Back to App
                    </Link>
                </div>
            </header>
            <main className="flex-1 py-12 px-4">
                <div className="container mx-auto max-w-4xl bg-[#1e1e2f] p-8 rounded-3xl border border-[#2d2d44]">
                    {children}
                </div>
            </main>
            <footer className="py-6 text-center text-sm text-gray-500 border-t border-[#2d2d44]">
                © {new Date().getFullYear()} SparkConnect. All rights reserved.
            </footer>
        </div>
    );
}
