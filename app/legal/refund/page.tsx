export default function RefundPage() {
    return (
        <div className="prose prose-invert max-w-none">
            <h1 className="text-3xl font-bold text-white mb-6">Refund Policy</h1>
            <p className="text-gray-400 mb-4">Last Updated: {new Date().toLocaleDateString()}</p>

            <section className="mb-8">
                <h2 className="text-xl font-bold text-white mb-4">General Policy</h2>
                <p className="text-gray-300">
                    At SparkConnect, we strive to ensure every user has a great experience. However, generally, all purchases made on the App (including subscriptions and digital gifts) are **non-refundable**.
                </p>
            </section>

            <section className="mb-8">
                <h2 className="text-xl font-bold text-white mb-4">Exceptions</h2>
                <p className="text-gray-300">
                    We may consider refund requests in the following specific circumstances:
                </p>
                <ul className="list-disc list-inside text-gray-300 mt-2 space-y-2">
                    <li>Duplicate charges due to technical errors.</li>
                    <li>The service was unavailable for an extended period (more than 48 hours).</li>
                    <li>Refunds required by applicable local laws in your jurisdiction.</li>
                </ul>
            </section>

            <section className="mb-8">
                <h2 className="text-xl font-bold text-white mb-4">How to Request a Refund</h2>
                <p className="text-gray-300">
                    To request a refund, please contact our support team within 14 days of the transaction date at <a href="mailto:sparkconnect.life@gmail.com" className="text-[--color-primary]">sparkconnect.life@gmail.com</a>. Please include your account email and transaction receipt.
                </p>
            </section>
        </div>
    );
}
