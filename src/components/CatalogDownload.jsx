"use client";

import { useState, useEffect, useId } from "react";
import { createPortal } from "react-dom";
import axios from "axios";

import {
  FileText,
  Download,
  X,
  User,
  Phone,
  Loader2,
  ShieldCheck,
} from "lucide-react";

export default function CatalogDownload({universal}) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const formId = useId();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
  });

  // Prevent background scrolling
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (e) => {
      if (e.key === "Escape" && !loading) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;

      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, loading]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "phone"
          ? value.replace(/\D/g, "").slice(0, 10)
          : value,
    }));

    setError("");
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (loading) return;

    // Validate name
    if (formData.name.trim().length < 2) {
      setError("Please enter your valid name.");
      return;
    }

    // Validate mobile number
    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    try {
      setLoading(true);

      const websiteUrl =
        window.location.hostname + window.location.pathname;

      // API payload
      const data = {
        platform: websiteUrl || "Megha System Catalog Download",
        supplierToken: "6a9fb2bdd936bdc2bb1d6df7",
        platformEmail: "contact@meghasystems.com",
        name: formData.name.trim(),
        email: "NA",
        company: "NA",
        phone: formData.phone,
        product: "NA",
        place: "NA",
        message: "Customer requested to download the catalog.",
      };

      // Submit enquiry to API
      const res = await axios.post(
        "https://brandbnalo.com/api/form/add",
        data
      );

      console.log("Catalog enquiry submitted:", res.data);

      // Download catalog after successful API submission
      const link = document.createElement("a");

      link.href = "/catalog.pdf";
      link.download = "Megha-Systems-Catalog.pdf";

      document.body.appendChild(link);

      link.click();

      link.remove();

      // Reset form
      setFormData({
        name: "",
        phone: "",
      });

      // Close popup
      setIsOpen(false);
    } catch (err) {
      console.error(
        "Catalog submission error:",
        err.response?.data || err.message
      );

      setError(
        "Unable to submit your enquiry. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Download Catalog Button */}
    {universal?  <button
        type="button"
        onClick={() => {
          setError("");
          setIsOpen(true);
        }}
        className="w-full bg-[#0d2461] text-sm md:text-base text-[#fff] px-3 md:px-4 mt-3 py-3.5 md:py-4.5 font-bold flex justify-center items-center gap-2 rounded-xl hover:scale-105 hover:transition-transform duration-150 transition-colors shadow-md"
      >
        <span>Get Catalog</span>
        <FileText size={18} />
      </button>:  <button
        type="button"
        onClick={() => {
          setError("");
          setIsOpen(true);
        }}
        className="w-full bg-white text-[#0d2461] mt-3 py-3.5 font-bold flex justify-center items-center gap-2 rounded-xl hover:bg-blue-50 transition-colors shadow-md"
      >
        <span>Download Catalog</span>
        <FileText size={18} />
      </button>}

      {/* Catalog Download Modal */}
      {isOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/65 backdrop-blur-sm p-2"
            onClick={() => !loading && setIsOpen(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby={`${formId}-title`}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[440px] max-h-[70dvh] overflow-y-auto rounded-2xl bg-white shadow-2xl"
            >
              {/* Modal Header */}
              <div className="relative overflow-hidden bg-[#0d2461] p-4 text-white">
                {/* Background Decoration */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border border-white/10" />

                <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border border-white/10" />

                {/* Close Button */}
                <button
                  type="button"
                  aria-label="Close popup"
                  disabled={loading}
                  onClick={() => setIsOpen(false)}
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <X size={20} />
                </button>

                {/* Catalog Icon */}
                <div className="mb-5 flex h-14 w-14 md:h-10 md:w-10 items-center justify-center rounded-xl bg-[#d09306] shadow-lg">
                  <FileText size={20} />
                </div>

                <h2
                  id={`${formId}-title`}
                  className="text-2xl font-bold leading-tight"
                >
                  Download Our Catalog
                </h2>

                <p className="mt-1 text-sm text-white/75">
                  Enter your details to explore our complete
                  product range and solutions.
                </p>
              </div>

              {/* Form Section */}
              <form
                onSubmit={handleSubmit}
                className="space-y-2 p-4"
              >
                {/* Full Name */}
                <div>
                  <label
                    htmlFor={`${formId}-name`}
                    className="mb-1 block text-sm font-semibold text-[#0d2461]"
                  >
                    Full Name

                    <span className="ml-1 text-[#d09306]">
                      *
                    </span>
                  </label>

                  <div className="relative">
                    <User
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0d2461]"
                    />

                    <input
                      id={`${formId}-name`}
                      type="text"
                      name="name"
                      autoComplete="name"
                      autoFocus
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      disabled={loading}
                      required
                      className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-12 pr-4 text-sm text-gray-900 outline-none transition-all focus:border-[#d09306] focus:ring-2 focus:ring-[#d09306]/15 disabled:opacity-60"
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor={`${formId}-phone`}
                    className="mb-1 block text-sm font-semibold text-[#0d2461]"
                  >
                    Phone Number

                    <span className="ml-1 text-[#d09306]">
                      *
                    </span>
                  </label>

                  <div className="flex items-center overflow-hidden rounded-xl border border-gray-200 bg-gray-50 focus-within:border-[#d09306] focus-within:ring-2 focus-within:ring-[#d09306]/15">
                    <div className="flex items-center gap-2 border-r border-gray-200 px-4 text-[#0d2461]">
                      <Phone size={18} />

                      <span className="text-sm font-semibold">
                        +91
                      </span>
                    </div>

                    <input
                      id={`${formId}-phone`}
                      type="tel"
                      name="phone"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter mobile number"
                      maxLength={10}
                      disabled={loading}
                      required
                      className="min-w-0 w-full bg-transparent px-3 py-2.5 text-sm text-gray-900 outline-none disabled:opacity-60"
                    />
                  </div>
                </div>

                {/* Error Message */}
                {error && (
                  <p
                    role="alert"
                    className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600"
                  >
                    {error}
                  </p>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#d09306] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#d09306]/20 transition-all hover:bg-[#0d2461] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2
                        size={20}
                        className="animate-spin"
                      />

                      Please Wait...
                    </>
                  ) : (
                    <>
                      <Download size={20} />

                      Submit & Download
                    </>
                  )}
                </button>

                {/* Privacy Note */}
                <div className="flex items-center justify-center gap-2 text-center text-xs text-gray-500">
                  <ShieldCheck
                    size={16}
                    className="shrink-0 text-[#0d2461]"
                  />

                  <span>
                    Your details will be submitted with your
                    catalog request.
                  </span>
                </div>
              </form>

              {/* Bottom Accent */}
              <div className="h-1.5 bg-[#d09306]" />
            </div>
          </div>,
          document.body
        )}
    </>
  );
}