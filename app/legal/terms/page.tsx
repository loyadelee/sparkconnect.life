export default function TermsPage() {
    return (
        <div className="prose prose-invert max-w-none">
            <h1 className="text-3xl font-bold text-white mb-6">Terms of Service</h1>
            <p className="text-gray-400 mb-4">Last Updated: {new Date().toLocaleDateString()}</p>

            <section className="mb-8">
                <h2 className="text-xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
                <p className="text-gray-300">
                    By accessing or using SparkConnect (&quot;the App&quot;), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the App.
                </p>
            </section>

            <section className="mb-8">
                <h2 className="text-xl font-bold text-white mb-4">2. Eligibility</h2>
                <p className="text-gray-300">
                    You must be at least 18 years of age to use the App. By creating an account, you represent and warrant that you are at least 18 years old.
                </p>
            </section>

            <section className="mb-8">
                <h2 className="text-xl font-bold text-white mb-4">3. User Conduct</h2>
                <p className="text-gray-300">
                    You agree to use the App in a respectful and lawful manner. Harassment, hate speech, explicit content without consent, and fraudulent activities are strictly prohibited and may result in immediate account termination.
                </p>
            </section>

            <section className="mb-8">
                <h2 className="text-xl font-bold text-white mb-4">4. Subscriptions and Payments</h2>
                <p className="text-gray-300">
                    SparkConnect offers premium features through subscription plans. Prices and features are subject to change. Payments are processed securely via our third-party payment provider (Stripe).
                </p>
            </section>

            <section className="mb-8">
                <h2 className="text-xl font-bold text-white mb-4">5. Contact Us</h2>
                <p className="text-gray-300">
                    If you have any questions about these Terms, please contact us at <a href="mailto:sparkconnect.life@gmail.com" className="text-[--color-primary]">sparkconnect.life@gmail.com</a>.
                </p>
            </section>
        </div>
    );
}
