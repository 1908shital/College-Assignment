import { Loader2, Send } from 'lucide-react';
import { useState } from 'react';
import { indianStates, intakeYears } from '../data/universities';
import { supabase } from '../lib/supabase';

/* -----------------------------------
   Submit lead to Pipedream Webhook
------------------------------------ */
export async function submitLeadForm(formData: any) {
  try {
    const response = await fetch(import.meta.env.VITE_PIPEDREAM_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    return await response.json();
  } catch (error) {
    return { status: "error", message: "Network Error", error };
  }
}

interface LeadFormProps {
  universityId: string;
  universityName: string;
  courses: { name: string }[];
}

export function LeadForm({ universityId, universityName, courses }: LeadFormProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    state: '',
    courseInterested: '',
    intakeYear: '',
    consent: false
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email))
      newErrors.email = 'Valid email is required';

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.phone.trim() || !phoneRegex.test(formData.phone))
      newErrors.phone = 'Valid 10-digit phone number is required';

    if (!formData.state) newErrors.state = 'Please select a state';
    if (!formData.courseInterested) newErrors.courseInterested = 'Please select a course';
    if (!formData.intakeYear) newErrors.intakeYear = 'Please select an intake year';
    if (!formData.consent) newErrors.consent = 'You must accept the terms and conditions';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);

    try {
      const formattedData = {
        full_name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        state: formData.state,
        course_interested: formData.courseInterested,
        intake_year: formData.intakeYear,
        university: universityId,
        consent_given: formData.consent,
      };

      /* -------------------------------------------------------------------
         1. Send data to Pipedream webhook (tracking, forwarding, CRM, etc.)
      ------------------------------------------------------------------- */
      await submitLeadForm(formattedData);

      /* -------------------------------------------------------------------
         2. Insert into Supabase leads table
      ------------------------------------------------------------------- */
      const { error } = await supabase.from('leads').insert([formattedData]);
      if (error) throw error;

      setSuccess(true);

      setFormData({
        fullName: '',
        email: '',
        phone: '',
        state: '',
        courseInterested: '',
        intakeYear: '',
        consent: false
      });

      setTimeout(() => setSuccess(false), 5000);
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Failed to submit application. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <section id="apply" className="py-16 px-4 bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">Apply Now</h2>
          <p className="text-gray-600 text-center mb-8">
            Take the first step towards your future at {universityName}
          </p>

          {success && (
            <div className="mb-6 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
              <p className="font-semibold">Application submitted successfully!</p>
              <p className="text-sm">Our team will contact you soon.</p>
            </div>
          )}

          {/* ----------------- FORM START ----------------- */}
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg ${
                  errors.fullName ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Enter your full name"
              />
              {errors.fullName && <p className="text-sm text-red-600">{errors.fullName}</p>}
            </div>

            {/* Email + Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="your.email@example.com"
                />
                {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  maxLength={10}
                  className={`w-full px-4 py-3 border rounded-lg ${
                    errors.phone ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="10-digit mobile number"
                />
                {errors.phone && <p className="text-sm text-red-600">{errors.phone}</p>}
              </div>
            </div>

            {/* State */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">State *</label>
              <select
                name="state"
                value={formData.state}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg ${
                  errors.state ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Select your state</option>
                {indianStates.map(state => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
              {errors.state && <p className="text-sm text-red-600">{errors.state}</p>}
            </div>

            {/* Course + Intake */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Course Interested *</label>
                <select
                  name="courseInterested"
                  value={formData.courseInterested}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg ${
                    errors.courseInterested ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select a course</option>
                  {courses.map(course => (
                    <option key={course.name} value={course.name}>
                      {course.name}
                    </option>
                  ))}
                </select>
                {errors.courseInterested && <p className="text-sm text-red-600">{errors.courseInterested}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Intake Year *</label>
                <select
                  name="intakeYear"
                  value={formData.intakeYear}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg ${
                    errors.intakeYear ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select intake year</option>
                  {intakeYears.map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
                {errors.intakeYear && <p className="text-sm text-red-600">{errors.intakeYear}</p>}
              </div>
            </div>

            {/* Consent */}
            <div className="flex items-start">
              <input
                type="checkbox"
                name="consent"
                checked={formData.consent}
                onChange={handleChange}
                className="h-4 w-4 mt-1"
              />
              <label className="ml-3 text-sm text-gray-700">
                I agree to receive information via Email, SMS & WhatsApp. *
              </label>
            </div>
            {errors.consent && <p className="text-sm text-red-600">{errors.consent}</p>}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg flex items-center justify-center space-x-2 disabled:bg-gray-400"
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" />
                  <span>Submit Application</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
