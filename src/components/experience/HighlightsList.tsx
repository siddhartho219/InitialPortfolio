"use client";

import { useId, useState } from "react";

import type { TimelineItem } from "@/data/experience";

const VISIBLE = 4;

/** Highlights timeline: the 4 newest entries, with a show-all toggle. */
export default function HighlightsList({ items }: { items: TimelineItem[] }) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const shown = expanded ? items : items.slice(0, VISIBLE);
  const canToggle = items.length > VISIBLE;

  return (
    <>
      <ul id={listId} className="experience__timeline">
        {shown.map((item, i) => (
          <li
            key={`${item.period}-${item.role}`}
            className={`experience__item${item.active ? " experience__item--active" : ""}${
              i >= VISIBLE ? " experience__item--revealed" : ""
            }`}
          >
            <span className="experience__dot" aria-hidden="true" />
            <span className="experience__year">{item.period}</span>
            <p className="experience__role">{item.role}</p>
            <p className="experience__place">{item.place}</p>
            <p className="experience__desc">{item.description}</p>
          </li>
        ))}
      </ul>
      {canToggle ? (
        <button
          type="button"
          className="experience__more"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? "Show fewer" : `Show all ${items.length} highlights`}
        </button>
      ) : null}
    </>
  );
}
