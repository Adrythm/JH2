"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { LinkItem } from "@/lib/interlink";
import "./CustomHomeTopics.css";

export interface CustomHomeTopic {
  id: string;
  label: string;
  kicker?: string;
  items: LinkItem[];
}

const kindNames: Record<LinkItem["kind"], string> = {
  faq: "A question answered",
  glossary: "A term explained",
  reference: "A reference",
  guide: "A practical guide",
  service: "Explore a service",
  blog: "From the journal",
};

interface CustomHomeTopicsProps {
  topics: CustomHomeTopic[];
  title?: string;
  lead?: string;
  id?: string;
  testId?: string;
  tabListLabel?: string;
}

export function CustomHomeTopics({
  topics,
  title = "Start with what’s on your mind",
  lead = "Thoughtful answers for the decisions that come with building a home in Arizona.",
  id = "custom-home-resources",
  testId = "custom-homes-interlink",
  tabListLabel = "Choose a custom home topic",
}: CustomHomeTopicsProps) {
  const instanceId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const titleId = `${instanceId}-title`;
  const tabId = (id: string) => `${instanceId}-tab-${id}`;
  const panelId = (id: string) => `${instanceId}-panel-${id}`;

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        nextIndex = (index + 1) % topics.length;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        nextIndex = (index - 1 + topics.length) % topics.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = topics.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }

  if (!topics.length) return null;

  return (
    <section id={id} className="ch-topics" aria-labelledby={titleId} data-testid={testId}>
      <div className="ch-topics__inner">
        <header className="ch-topics__intro">
          <h2 id={titleId}>{title}</h2>
          <p className="ch-topics__lead">{lead}</p>
        </header>

        <div className="ch-topics__browse">
          <div className="ch-topics__tabs" role="tablist" aria-label={tabListLabel} aria-orientation="vertical">
            {topics.map((topic, index) => (
              <button
                key={topic.id}
                ref={(node) => { tabRefs.current[index] = node; }}
                id={tabId(topic.id)}
                className={`ch-topics__tab${activeIndex === index ? " is-active" : ""}`}
                type="button"
                role="tab"
                aria-selected={activeIndex === index}
                aria-controls={panelId(topic.id)}
                tabIndex={activeIndex === index ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                <span>{topic.label}</span>
                <span className="ch-topics__count">{String(index + 1).padStart(2, "0")}</span>
              </button>
            ))}
          </div>

          {/* Keep every resource in the prerendered HTML, not just the selected topic. */}
          {topics.map((topic, index) => (
            <div
              className="ch-topics__panel"
              key={topic.id}
              id={panelId(topic.id)}
              role="tabpanel"
              aria-labelledby={tabId(topic.id)}
              tabIndex={0}
              hidden={activeIndex !== index}
            >
              <div className="ch-topics__panel-head">
                <div>
                  <p className="ch-topics__panel-label">Explore a topic</p>
                  <h3>{topic.label}</h3>
                </div>
                {topic.kicker ? <p className="ch-topics__kicker">{topic.kicker}</p> : null}
              </div>
              <ul className="ch-topics__links">
                {topic.items.map((item) => (
                  <li key={item.to}>
                    <Link href={item.to} prefetch={false}>
                      <span className="ch-topics__link-copy">
                        <span className="ch-topics__kind">{item.meta || kindNames[item.kind]}</span>
                        <span className="ch-topics__link-title">{item.label}</span>
                        {item.blurb ? <span className="ch-topics__blurb">{item.blurb}</span> : null}
                      </span>
                      <ArrowUpRight className="ch-topics__arrow" size={18} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <nav className="ch-topics__shortcuts" aria-label="More custom home resources">
          <span className="ch-topics__shortcuts-label">Looking for something specific?</span>
          <Link href="/faq" prefetch={false} data-testid="custom-homes-faq-link">All questions <ArrowRight size={14} aria-hidden="true" /></Link>
          <Link href="/guides/how-to-build-a-custom-home-in-arizona" prefetch={false}>The Arizona building guide <ArrowRight size={14} aria-hidden="true" /></Link>
          <Link href="/where-we-build" prefetch={false}>Where we build <ArrowRight size={14} aria-hidden="true" /></Link>
        </nav>
      </div>
    </section>
  );
}
