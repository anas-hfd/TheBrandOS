"use client";

import { ArrowUpRight, Info } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import {
  statusFilterLabels,
  statusRows,
  type StatusTone,
} from "@/content/status";
import { cn } from "@/lib/utils";

type Filter = "all" | StatusTone;

const FILTERS: Filter[] = ["all", "live", "sprint", "next"];

export function StatusMatrix() {
  const [filter, setFilter] = useState<Filter>("all");
  const visibleRows = statusRows.filter((row) => filter === "all" || row.tone === filter);

  return (
    <div className="status-matrix">
      <div className="status-controls">
        <div className="status-filters" role="group" aria-label="Filter capabilities by status">
          {FILTERS.map((item) => {
            const count =
              item === "all"
                ? statusRows.length
                : statusRows.filter((row) => row.tone === item).length;
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                className={cn("filter-chip", active && "is-active")}
                aria-pressed={active}
                onClick={() => setFilter(item)}
              >
                {statusFilterLabels[item]}
                <span className="filter-count mono">{String(count).padStart(2, "0")}</span>
              </button>
            );
          })}
        </div>
        <p className="status-count mono" aria-live="polite">
          Showing {visibleRows.length} of {statusRows.length} capabilities
        </p>
      </div>

      <div className="status-table-wrap">
        <table className="status-table">
          <caption className="sr-only">
            BrandOS Pre-Alpha Prototype build status: what is in active development today versus
            what is on the roadmap.
          </caption>
          <thead>
            <tr>
              <th scope="col">Capability</th>
              <th scope="col">Status</th>
              <th scope="col">Details</th>
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row) => (
              <tr key={row.id}>
                <th scope="row">{row.capability}</th>
                <td data-label="Status">
                  <span className={`status-pill status-pill--${row.tone}`}>
                    <span className="dot" aria-hidden />
                    {row.statusLabel}
                  </span>
                </td>
                <td data-label="Details">{row.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="status-foot">
        <p>
          <Info size={15} aria-hidden />
          <span>
            BrandOS is currently in active early development (pre-Alpha). No studio or feature set
            is final—we are actively polishing core engines and expanding every studio toward full
            production readiness. Items marked In Active Sprint or Next Milestone are not shipping
            features yet.
          </span>
        </p>
        <Link href="/changelog" className="text-link">
          Read the milestone log
          <ArrowUpRight size={15} aria-hidden />
        </Link>
      </div>
    </div>
  );
}
