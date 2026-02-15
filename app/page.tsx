import Link from 'next/link';

export default function Home() {
    return (
        <main className="min-h-screen flex-center flex-col relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full z-[-1] opacity-20">
                <div style={{
                    position: 'absolute',
                    top: '-10%',
                    left: '-10%',
                    width: '50%',
                    height: '50%',
                    background: 'radial-gradient(circle, var(--color-primary) 0%, transparent 70%)',
                    filter: 'blur(100px)',
                }} />
                <div style={{
                    position: 'absolute',
                    bottom: '-10%',
                    right: '-10%',
                    width: '50%',
                    height: '50%',
                    background: 'radial-gradient(circle, var(--color-secondary) 0%, transparent 70%)',
                    filter: 'blur(100px)',
                }} />
            </div>

            <div className="container flex flex-col items-center text-center animate-fade-in">
                <h1 style={{
                    fontSize: '4rem',
                    fontWeight: '800',
                    marginBottom: '1rem',
                    background: 'linear-gradient(to right, var(--color-primary), var(--color-accent))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                }}>
                    SparkConnect
                </h1>
                <p style={{
                    fontSize: '1.25rem',
                    color: 'var(--color-text-muted)',
                    marginBottom: '3rem',
                    maxWidth: '600px'
                }}>
                    Experience meaningful connections through interactive games, video calls, and a secure community designed for real people.
                </p>

                <div style={{ display: 'flex', gap: '1rem' }}>
                    <Link href="/dashboard" className="btn btn-primary">
                        Get Started
                    </Link>
                    <button className="btn btn-outline">
                        Learn More
                    </button>
                </div>
            </div>
        </main>
    );
}
