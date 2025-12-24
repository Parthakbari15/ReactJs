import React from "react";
import { useNavigate } from "react-router-dom";
const PrivacyPage = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-sky-500 text-white py-16">
      <button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 bg-white text-sky-600 px-4 py-2 rounded-lg font-medium shadow hover:bg-gray-100 transition"
        >
          ← Back
        </button>
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold mb-3">Privacy Policy</h1>
          <p className="opacity-90">
            Your privacy is important to us. Please review our policy carefully.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-5xl mx-auto px-6 py-14">
        <div className="bg-white rounded-xl shadow-sm p-8 space-y-8">
          {/* Section */}
          <div>
            <h2 className="text-xl font-semibold mb-2">1. Introduction</h2>
            <p className="text-gray-600 leading-relaxed">
              This Privacy Policy explains how Aim2Excel collects, uses,
              discloses, and protects your personal information when you use
              our platform and services.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-xl font-semibold mb-2">
              2. Information We Collect
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We may collect personal information such as your name, email
              address, contact details, and usage data when you interact with
              our services.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-xl font-semibold mb-2">
              3. How We Use Your Information
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Your information is used to provide, maintain, and improve our
              services, communicate updates, and ensure platform security.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-xl font-semibold mb-2">
              4. Data Sharing & Disclosure
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We do not sell your personal information. Data may be shared only
              with trusted partners or when required by law.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-xl font-semibold mb-2">5. Data Security</h2>
            <p className="text-gray-600 leading-relaxed">
              We implement appropriate technical and organizational measures to
              protect your data from unauthorized access, loss, or misuse.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-xl font-semibold mb-2">6. Cookies</h2>
            <p className="text-gray-600 leading-relaxed">
              Our platform may use cookies to enhance user experience and
              analyze usage patterns. You may manage cookie preferences through
              your browser settings.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-xl font-semibold mb-2">7. Your Rights</h2>
            <p className="text-gray-600 leading-relaxed">
              You have the right to access, update, or request deletion of your
              personal information in accordance with applicable laws.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-xl font-semibold mb-2">
              8. Changes to This Policy
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We may update this Privacy Policy periodically. Continued use of
              the platform signifies acceptance of the updated policy.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-xl font-semibold mb-2">9. Contact Us</h2>
            <p className="text-gray-600 leading-relaxed">
              If you have any questions or concerns regarding this Privacy
              Policy, please contact us at{" "}
              <span className="text-sky-500 font-medium">
                privacy@aim2excel.com
              </span>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPage;
