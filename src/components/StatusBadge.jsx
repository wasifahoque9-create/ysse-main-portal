
import {
  CheckCircle2,
  XCircle,
  Clock3,
  AlertCircle,
} from "lucide-react";

const statusConfig = {
  Verified: {
    label: "Verified",
    message: "This sample certificate is marked as valid.",
    className: "bg-emerald-50 text-emerald-700 border-emerald-200",
    icon: CheckCircle2,
  },
  Revoked: {
    label: "Revoked",
    message: "This sample certificate has been revoked.",
    className: "bg-rose-50 text-rose-700 border-rose-200",
    icon: XCircle,
  },
  Expired: {
    label: "Expired",
    message: "This sample certificate has expired.",
    className: "bg-amber-50 text-amber-700 border-amber-200",
    icon: Clock3,
  },
  Invalid: {
    label: "Invalid",
    message: "No certificate record was found for this ID.",
    className: "bg-slate-100 text-slate-700 border-slate-200",
    icon: AlertCircle,
  },
};

function StatusBadge({ status }) {
  const config = statusConfig[status] || statusConfig.Invalid;
  const Icon = config.icon;

  return (
    <div className="flex flex-col items-start gap-2">
      <span
        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold ${config.className}`}
      >
        <Icon size={16} />
        {config.label}
      </span>

      <p className="text-sm text-gray-500">{config.message}</p>
    </div>
  );
}

export default StatusBadge;
