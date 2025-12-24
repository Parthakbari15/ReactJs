import React from "react";
import { useNavigate } from "react-router-dom";
const TermsPage = () => {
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
          <h1 className="text-4xl font-bold mb-3">Terms & Conditions</h1>
          <p className="opacity-90">
            Please read these terms carefully before using our services.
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
              These Terms and Conditions govern your use of the Aim2Excel
              platform and services. By accessing or using our services, you
              agree to be bound by these terms.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-xl font-semibold mb-2">
              2. User Responsibilities
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Users must provide accurate information and ensure that their
              account credentials remain confidential. Any activity conducted
              through your account is your responsibility.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-xl font-semibold mb-2">3. Acceptable Use</h2>
            <p className="text-gray-600 leading-relaxed">
              You agree not to misuse the platform, interfere with its
              functionality, or engage in activities that violate applicable
              laws or regulations.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-xl font-semibold mb-2">
              4. Intellectual Property
            </h2>
            <p className="text-gray-600 leading-relaxed">
              All content, trademarks, logos, and intellectual property on this
              platform are owned by Aim2Excel and may not be reproduced without
              prior written permission.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-xl font-semibold mb-2">
              5. Limitation of Liability
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Aim2Excel shall not be liable for any indirect, incidental, or
              consequential damages arising from the use or inability to use our
              services.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-xl font-semibold mb-2">6. Termination</h2>
            <p className="text-gray-600 leading-relaxed">
              We reserve the right to suspend or terminate access to our
              services if these terms are violated.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-xl font-semibold mb-2">7. Changes to Terms</h2>
            <p className="text-gray-600 leading-relaxed">
              Aim2Excel may update these Terms and Conditions from time to time.
              Continued use of the platform indicates acceptance of the updated
              terms.
            </p>
          </div>

          {/* Section */}
          <div>
            <h2 className="text-xl font-semibold mb-2">
              8. Contact Information
            </h2>
            <p className="text-gray-600 leading-relaxed">
              If you have any questions regarding these Terms and Conditions,
              please contact us at{" "}
              <span className="text-sky-500 font-medium">
                support@aim2excel.com
              </span>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsPage;
