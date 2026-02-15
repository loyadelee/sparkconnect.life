export default function CancellationPage() {
    return (
        <div className="prose prose-invert max-w-none">
            <h1 className="text-3xl font-bold text-white mb-6">Cancellation Policy</h1>
            <p className="text-gray-400 mb-4">Last Updated: {new Date().toLocaleDateString()}</p>

            <section className="mb-8">
                <h2 className="text-xl font-bold text-white mb-4">Subscription Cancellation</h2>
                <p className="text-gray-300">
                    You may cancel your SparkConnect Premium or Basic subscription at any time. When you cancel, you will continue to have access to the premium features until the end of your current billing period.
                </p>
            </section>

            <section className="mb-8">
                <h2 className="text-xl font-bold text-white mb-4">Auto-Renewal</h2>
                <p className="text-gray-300">
                    Subscriptions automatically renew unless canceled at least 24 hours before the end of the current period. To avoid being charged for the next cycle, ensure you cancel in time.
                </p>
            </section>

            <section className="mb-8">
                <h2 className="text-xl font-bold text-white mb-4">How to Cancel</h2>
                <p className="text-gray-300">
                    To cancel your subscription regarding in-app purchases:
                </p>
                <ol className="list-decimal list-inside text-gray-300 mt-2 space-y-2">
                    <li>Go to the App Settings.</li>
                    <li>Select &quot;Manage Subscription&quot;.</li>
                    <li>Click on &quot;Cancel Subscription&quot; and confirm.</li>
                </ol>
                <p className="text-gray-300 mt-4">
                    For website purchases, navigate to your Dashboard &gt; Settings &gt; Billing.
                </p>
            </section>

            <section className="mb-8">
                <h2 className="text-xl font-bold text-white mb-4">Account Deletion</h2>
                <p className="text-gray-300">
                    Deleting your account does **not** automatically cancel your active subscriptions if purchased via Apple App Store or Google Play Store. You must cancel the subscription separately through the respective store settings.
                </p>
                <p className="text-gray-300 mt-2">
                    If you have questions, contact us at <a href="mailto:sparkconnect.life@gmail.com" className="text-[--color-primary]">sparkconnect.life@gmail.com</a>.
                </p>
            </section>
        </div>
    );
}
