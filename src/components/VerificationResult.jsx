
import {
  UserRound,
  Hash,
  BookOpen,
  Building2,
  CalendarDays,
  Award,
} from "lucide-react";

import StatusBadge from "./StatusBadge";

function VerificationResult({ certificate }) {
  const formattedDate = new Date(
    `${certificate.issueDate}T00:00:00`
  ).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const details = [
    {
      label: "Certificate Holder",
      value: certificate.holderName,
      icon: UserRound,
    },
    {
      label: "Certificate ID",
      value: certificate.id,
      icon: Hash,
    },
    {
      label: "Programme",
      value: certificate.programme,
      icon: BookOpen,
    },
    {
      label: "Issuing Organisation",
      value: certificate.issuingOrganisation,
      icon: Building2,
    },
    {
      label: "Issue Date",
      value: formattedDate,
      icon: CalendarDays,
    },
    {
      label: "Certificate Type",
      value: certificate.certificateType,
      icon: Award,
    },
  ];

  return (
    <div className="mt-8 rounded-2xl border border-[#DCEBE1] bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-[#087653]">
            Verification Result
          </p>
          <h2 className="mt-1 text-xl font-bold text-[#173B32]">
            Certificate Details
          </h2>
        </div>

        <StatusBadge status={certificate.status} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {details.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="flex gap-3 rounded-xl bg-[#F5FAF6] p-4"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#C9ECD6] text-[#087653]">
                <Icon size={19} />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-medium text-[#71857C]">
                  {item.label}
                </p>
                <p className="mt-1 break-words text-sm font-semibold text-[#173B32]">
                  {item.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-6 border-t border-[#DCEBE1] pt-4 text-xs text-[#71857C]">
        Demo verification result based on sample data. This is not a
        live verification against the official YSSE database.
      </p>
    </div>
  );
}

export default VerificationResult;
