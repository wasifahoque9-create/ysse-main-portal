
import { useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  Building2,
  GraduationCap,
  BookOpen,
  MessageSquare,
  BriefcaseBusiness,
  ChevronDown,
  ArrowRight,
  Sparkles,
  AlertCircle,
} from "lucide-react";

const initialValues = {
  fullName: "",
  email: "",
  phone: "",
  institution: "",
  educationLevel: "",
  courseId: "",
  reason: "",
  experience: "",
};

function EnrollmentForm({
  courses,
  initialCourseId = "",
  onSuccess,
}) {
  const [values, setValues] = useState({
    ...initialValues,
    courseId: initialCourseId,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const update = (event) => {
    const { name, value } = event.target;

    setValues((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: "",
    }));

    setSubmitError("");
  };

  const validate = () => {
    const next = {};

    if (!values.fullName.trim()) {
      next.fullName = "Please enter your full name.";
    } else if (values.fullName.trim().length < 2) {
      next.fullName = "Name must contain at least 2 characters.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = "Please enter a valid email address.";
    }

    if (!/^[+]?[\d\s()-]{7,20}$/.test(values.phone.trim())) {
      next.phone = "Please enter a valid phone number.";
    }

    if (!values.institution.trim()) {
      next.institution = "Please enter your institution or university.";
    }

    if (!values.educationLevel) {
      next.educationLevel = "Please select your education level.";
    }

    if (!values.courseId) {
      next.courseId = "Please select a course.";
    }

    if (!values.reason.trim()) {
      next.reason = "Please tell us why you want to join.";
    } else if (values.reason.trim().length < 10) {
      next.reason = "Please write at least 10 characters.";
    }

    setErrors(next);

    return Object.keys(next).length === 0;
  };

  // Submit Enrollment and Send Confirmation Email
  const submit = async (event) => {
    event.preventDefault();

    if (!validate()) return;

    const course = courses.find(
      (item) => item.id === values.courseId
    );

    const enrollmentData = {
      ...values,
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      institution: values.institution.trim(),
      courseTitle: course?.title || "Selected course",
    };

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/enroll",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(enrollmentData),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message ||
            "Failed to send confirmation email."
        );
      }

      // Show success screen only after email is sent
      onSuccess(enrollmentData);
    } catch (error) {
      console.error("Enrollment submission failed:", error);

      setSubmitError(
        error.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldBase =
    "mt-2.5 w-full rounded-xl border bg-white/80 px-4 py-3.5 text-sm text-[#174535] shadow-sm outline-none transition-all duration-300 placeholder:text-[#a3b2a8] hover:border-emerald-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10";

  const labelClass =
    "mb-1 block text-[13px] font-bold tracking-wide text-[#315e4c]";

  const getFieldClass = (name) =>
    `${fieldBase} ${
      errors[name]
        ? "border-red-300 focus:border-red-400 focus:ring-red-400/10"
        : "border-[#dce8df]"
    }`;

  const showError = (name) =>
    errors[name] ? (
      <p
        className="mt-2 flex items-start gap-1.5 text-xs font-medium leading-5 text-red-600"
        role="alert"
      >
        <AlertCircle size={14} className="mt-0.5 shrink-0" />
        {errors[name]}
      </p>
    ) : null;

  const renderIcon = (Icon) => (
    <Icon size={17} className="text-emerald-600" />
  );

  return (
    <form onSubmit={submit} noValidate className="space-y-7">

      {/* Personal Information */}
      <section>
        <div className="mb-5 flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
            <UserRound size={18} />
          </span>

          <div>
            <h3 className="text-base font-extrabold text-[#174535]">
              Personal Information
            </h3>
            <p className="mt-0.5 text-xs text-[#8a9b90]">
              Tell us a little about yourself
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">

          {/* Full Name */}
          <div>
            <label className={labelClass} htmlFor="fullName">
              Full Name <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
                {renderIcon(UserRound)}
              </span>

              <input
                className={`${getFieldClass("fullName")} pl-11`}
                id="fullName"
                name="fullName"
                value={values.fullName}
                onChange={update}
                placeholder="Enter your full name"
                autoComplete="name"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={
                  errors.fullName ? "fullName-error" : undefined
                }
              />
            </div>

            {showError("fullName")}
          </div>

          {/* Email */}
          <div>
            <label className={labelClass} htmlFor="email">
              Email Address <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
                {renderIcon(Mail)}
              </span>

              <input
                className={`${getFieldClass("email")} pl-11`}
                id="email"
                name="email"
                type="email"
                value={values.email}
                onChange={update}
                placeholder="you@example.com"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
              />
            </div>

            {showError("email")}
          </div>

          {/* Phone */}
          <div>
            <label className={labelClass} htmlFor="phone">
              Phone Number <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
                {renderIcon(Phone)}
              </span>

              <input
                className={`${getFieldClass("phone")} pl-11`}
                id="phone"
                name="phone"
                type="tel"
                value={values.phone}
                onChange={update}
                placeholder="+8801XXXXXXXXX"
                autoComplete="tel"
                aria-invalid={Boolean(errors.phone)}
              />
            </div>

            {showError("phone")}
          </div>

          {/* Institution */}
          <div>
            <label className={labelClass} htmlFor="institution">
              Institution / University <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
                {renderIcon(Building2)}
              </span>

              <input
                className={`${getFieldClass("institution")} pl-11`}
                id="institution"
                name="institution"
                value={values.institution}
                onChange={update}
                placeholder="Your institution"
                autoComplete="organization"
                aria-invalid={Boolean(errors.institution)}
              />
            </div>

            {showError("institution")}
          </div>

        </div>
      </section>

      {/* Education Information */}
      <section className="border-t border-emerald-900/5 pt-7">
        <div className="mb-5 flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
            <GraduationCap size={19} />
          </span>

          <div>
            <h3 className="text-base font-extrabold text-[#174535]">
              Education & Course
            </h3>
            <p className="mt-0.5 text-xs text-[#8a9b90]">
              Choose your current education level and course
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

          {/* Education Level */}
          <div>
            <label className={labelClass} htmlFor="educationLevel">
              Current Education Level <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
                {renderIcon(GraduationCap)}
              </span>

              <select
                className={`${getFieldClass("educationLevel")} appearance-none pl-11 pr-10`}
                id="educationLevel"
                name="educationLevel"
                value={values.educationLevel}
                onChange={update}
                aria-invalid={Boolean(errors.educationLevel)}
              >
                <option value="">Select education level</option>
                <option value="High School">High School</option>
                <option value="Undergraduate">Undergraduate</option>
                <option value="Graduate">Graduate</option>
                <option value="Postgraduate">Postgraduate</option>
                <option value="Other">Other</option>
              </select>

              <ChevronDown
                size={17}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-emerald-700"
              />
            </div>

            {showError("educationLevel")}
          </div>

          {/* Course Selection */}
          <div>
            <label className={labelClass} htmlFor="courseId">
              Select Course <span className="text-red-500">*</span>
            </label>

            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">
                {renderIcon(BookOpen)}
              </span>

              <select
                className={`${getFieldClass("courseId")} appearance-none pl-11 pr-10`}
                id="courseId"
                name="courseId"
                value={values.courseId}
                onChange={update}
                aria-invalid={Boolean(errors.courseId)}
              >
                <option value="">Choose a course</option>

                {courses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.title}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={17}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-emerald-700"
              />
            </div>

            {showError("courseId")}
          </div>

        </div>
      </section>

      {/* Motivation */}
      <section className="border-t border-emerald-900/5 pt-7">
        <div className="mb-5 flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
            <MessageSquare size={18} />
          </span>

          <div>
            <h3 className="text-base font-extrabold text-[#174535]">
              Your Motivation
            </h3>
            <p className="mt-0.5 text-xs text-[#8a9b90]">
              Help us understand your learning goals
            </p>
          </div>
        </div>

        {/* Reason */}
        <div>
          <label className={labelClass} htmlFor="reason">
            Why do you want to join this course?{" "}
            <span className="text-red-500">*</span>
          </label>

          <textarea
            className={`${getFieldClass("reason")} min-h-[130px] resize-y leading-7`}
            id="reason"
            name="reason"
            rows={4}
            value={values.reason}
            onChange={update}
            placeholder="Tell us about your goals, interests and what you hope to learn..."
            aria-invalid={Boolean(errors.reason)}
          />

          <div className="mt-1 flex items-center justify-between">
            {showError("reason")}
            <span className="ml-auto text-[11px] text-[#9aaba0]">
              {values.reason.length} characters
            </span>
          </div>
        </div>

        {/* Experience */}
        <div className="mt-5">
          <label className={labelClass} htmlFor="experience">
            Relevant Experience{" "}
            <span className="font-normal text-[#9aaba0]">(Optional)</span>
          </label>

          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-4">
              {renderIcon(BriefcaseBusiness)}
            </span>

            <textarea
              className={`${getFieldClass("experience")} min-h-[105px] resize-y pl-11 leading-7`}
              id="experience"
              name="experience"
              rows={3}
              value={values.experience}
              onChange={update}
              placeholder="Share any relevant projects, skills or previous experience..."
            />
          </div>
        </div>
      </section>

      {/* Email Confirmation Notice */}
      <div className="flex gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/75 p-4">
        <span className="mt-0.5 shrink-0 text-emerald-700">
          <ShieldIcon />
        </span>

        <div>
          <p className="text-xs font-extrabold text-[#315e4c]">
            Email Confirmation
          </p>

          <p className="mt-1 text-xs leading-6 text-[#668071]">
            After successful enrollment submission, a confirmation
            email will be sent to the email address you provide.
            Please make sure your email address is correct.
          </p>
        </div>
      </div>

      {/* Submission Error */}
      {submitError && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {submitError}
        </div>
      )}

      {/* Submit */}
      <div className="border-t border-emerald-900/5 pt-6">
        <button
          type="submit"
          disabled={isSubmitting}
          className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#0b9b70] via-[#07845b] to-[#056747] px-6 py-4 text-sm font-extrabold text-white shadow-[0_12px_30px_rgba(7,132,91,0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(7,132,91,0.30)] active:translate-y-0 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Sparkles size={18} />
          {isSubmitting ? "Sending Confirmation Email..." : "Submit Enrollment"}

          <ArrowRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </button>

        <p className="mt-3 text-center text-[11px] text-[#91a096]">
          Please review your information before submitting.
        </p>
      </div>

    </form>
  );
}

function ShieldIcon() {
  return <Sparkles size={17} />;
}

export default EnrollmentForm;
