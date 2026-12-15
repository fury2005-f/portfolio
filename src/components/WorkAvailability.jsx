import { useState } from 'react';
import { Clock } from 'lucide-react';

const WorkAvailability = () => {
  // Change this number to update your status: 0, 1, 2, 3, or 4
  const [status] = useState(0);

  const availabilityStates = {
    0: {
      label: "Open to opportunities",
      description: "Final-year CS student actively looking for internships and entry-level roles in full-stack, backend, and ML.",
      workTypes: ["Internship", "Full-time", "Remote"],
      timeline: "Available for 2026",
      icon: "assets/others/status-0.png"
    },
    1: {
      label: "Limited invitation",
      description: "Currently tending to projects, but there’s always room by the fireside for something that truly resonates and sparks inspiration.",
      workTypes: ["Freelance", "Contract", "Part-time"],
      timeline: "Flexible timing",
      icon: "assets/others/status-1.png"
    },
    2: {
      label: "Project gathering",
      description: "Embracing the seasonal spirit of collaboration through freelance and contract work. Let’s create something warm together.",
      workTypes: ["Freelance", "Contract", "Remote"],
      timeline: "Open now",
      icon: "assets/others/status-2.png"
    },
    3: {
      label: "Full harvest",
      description: "Deep in the season’s work, but always happy to share a cup of tea and discuss what we might create when the time is right.",
      workTypes: ["Future projects"],
      timeline: "Next season",
      icon: "assets/others/status-3.png"
    },
    4: {
      label: "Community campfire",
      description: "Gathering around shared passions with fellow creators. Let’s swap stories, share knowledge, and build something meaningful together.",
      workTypes: ["Collaboration", "Open source", "Side projects"],
      timeline: "Always welcome",
      icon: "assets/others/status-4.png"
    }
  };

  const currentStatus = availabilityStates[status];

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
            <p className={status === 0 ? "text-xl text-live" : "text-xl text-ink"}>{currentStatus.label}</p>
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