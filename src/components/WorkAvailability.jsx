import { Clock } from 'lucide-react';

const currentStatus = {
  label: "Open to opportunities",
  description: "Final-year CS student actively looking for internships and entry-level roles in full-stack, backend, and ML.",
  workTypes: ["Internship", "Full-time", "Remote"],
  timeline: "Available for 2026",
  icon: "assets/others/status-0.png"
};

const WorkAvailability = () => {
  return (
    <div className="relative w-full h-full p-0 flex flex-col justify-between">
      {/* Content */}
      <div className="relative z-10">
        {/* Status Badge */}
        <div className="flex items-center gap-3 mb-2">
          <div className="flex size-12 items-center justify-center rounded-pill bg-paper-3">
            <img
              src={currentStatus.icon}
              alt=""
              className="w-10 h-10 object-contain relative z-10"
            />
          </div>
          <div>
            <p className="text-muted text-sm">Current status</p>
            <p className="text-xl text-live">{currentStatus.label}</p>
          </div>
        </div>

        {/* Description */}
        <p className="text-ink-2 text-sm leading-5 mb-2">
          {currentStatus.description}
        </p>

        {/* Work Types */}
        <div className="flex flex-wrap gap-2 mb-2">
          {currentStatus.workTypes.map((type, index) => (
            <span
              key={index}
              className="px-3 py-1 text-sm text-ink-2 rounded-pill border border-rule-2"
            >
              {type}
            </span>
          ))}
        </div>
      </div>

      {/* Timeline Footer */}
      <div className="relative z-10 flex items-center gap-2 text-muted text-sm pt-2 border-t border-rule">
        <Clock aria-hidden="true" className="w-4 h-4" />
        <span>{currentStatus.timeline}</span>
      </div>
    </div>
  );
};

export default WorkAvailability;