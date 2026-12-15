import { useId, useRef, useState } from "react";
import { myProjects } from "../constants";

const projects = myProjects.slice(0, 3);
const dimensions = {
  "/assets/projects/predictive-maintenance.png": [3600, 2100],
  "/assets/projects/sentiment-analysis.png": [1422, 848],
  "/assets/projects/bank-management.png": [464, 338],
};

export default function ProjectSwitcher() {
  const id = useId();
  const tabs = useRef([]);
  const [selected, setSelected] = useState(0);

  function handleKeyDown(event, index) {
    const count = projects.length;
    const next = {
      ArrowLeft: (index + count - 1) % count,
      ArrowRight: (index + 1) % count,
      Home: 0,
      End: count - 1,
    }[event.key];

    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next].focus();
  }

  return (
    <div className="flex size-full min-w-0 flex-col">
      <div
        role="tablist"
        aria-label="Projects"
        className="order-last grid grid-cols-3 gap-2 px-3 pb-1"
      >
        {projects.map(({ title }, index) => (
          <button
            key={title}
            ref={(button) => {
              tabs.current[index] = button;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-label={title}
            aria-selected={selected === index}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className="min-h-11 truncate border-b-2 border-transparent text-sm text-muted hover:text-accent active:opacity-80 aria-selected:border-accent aria-selected:text-accent"
          >
            {title.split(" ")[0]}
          </button>
        ))}
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 grid-rows-[minmax(0,1fr)_auto]">
        {projects.map(({ title, images, tags }, index) => {
          const active = selected === index;
          const [width, height] = dimensions[images.web];

          return (
            <div
              key={title}
              role="tabpanel"
              id={`${id}-panel-${index}`}
              aria-labelledby={`${id}-tab-${index}`}
              aria-hidden={!active}
              inert={!active}
              className="col-start-1 row-span-2 row-start-1 grid min-w-0 grid-cols-1 grid-rows-subgrid"
            >
              <img
                src={images.web}
                alt={`${title} screenshot`}
                width={width}
                height={height}
                loading="lazy"
                decoding="async"
                className={`size-full min-h-0 object-cover object-top motion-safe:transition-opacity motion-safe:duration-200 ${active ? "opacity-100" : "opacity-0"}`}
              />
              {active && (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 px-3 pt-2 pb-1">
                  <h3 className="font-semibold text-ink">{title}</h3>
                  <div className="flex flex-wrap gap-1">
                    {tags.slice(0, 3).map(({ name }) => (
                      <span
                        key={name}
                        className="rounded-pill border border-rule bg-paper-2 px-2 text-sm text-ink-2"
                      >
                        {name}
                      </span>
                    ))}
                  </div>
                  <a
                    href="#work"
                    className="ml-auto text-sm text-accent hover:underline active:opacity-80"
                  >
                    View project
                  </a>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
