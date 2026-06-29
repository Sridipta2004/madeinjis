export default function Privacy() {
  return (
    <div className="page-container">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-bold text-navy-900">Privacy Policy</h1>
        <p className="mt-2 text-sm text-gray-500">Last updated: June 1, 2026</p>

        <div className="prose prose-sm mt-10 max-w-none space-y-6 text-gray-600">
          <section>
            <h2 className="text-xl font-semibold text-navy-900">Information We Collect</h2>
            <p className="mt-2 leading-relaxed">
              We collect information you provide directly, including account details, uploaded lease
              documents, and usage data. We also collect technical information such as IP address,
              browser type, and device information.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-navy-900">How We Use Your Information</h2>
            <p className="mt-2 leading-relaxed">
              Your information is used to provide and improve our services, process lease analyses,
              generate market insights, and communicate with you about your account. We do not sell
              your personal data to third parties.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-navy-900">Document Security</h2>
            <p className="mt-2 leading-relaxed">
              All uploaded documents are encrypted at rest and in transit using AES-256 encryption.
              Documents are processed in isolated environments and are not used to train our AI models
              without explicit consent.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-navy-900">Data Retention</h2>
            <p className="mt-2 leading-relaxed">
              We retain your data for as long as your account is active. Upon account deletion,
              all personal data and uploaded documents are permanently removed within 30 days.
            </p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-navy-900">Your Rights</h2>
            <p className="mt-2 leading-relaxed">
              You have the right to access, correct, or delete your personal data. You may also
              request a copy of your data or object to certain processing activities. Contact us at
              privacy@creai.com to exercise these rights.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
