import React, { useEffect, useState } from "react";
import ProblemsAccordion from "./ProblemsAccordion";
import type { Problem } from "../types";

interface SnippetTabProps {
  source: string;
  loadingMessage: string;
  emptyMessage: string;
}

const SnippetTab: React.FC<SnippetTabProps> = ({
  source,
  loadingMessage,
  emptyMessage,
}) => {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(false);

    fetch(source)
      .then((res) => res.json())
      .then((data) => {
        if (!active) {
          return;
        }
        setProblems(Array.isArray(data.problems) ? data.problems : []);
        setLoading(false);
      })
      .catch(() => {
        if (!active) {
          return;
        }
        setError(true);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [source]);

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code).then(() => {
      setCopiedIndex(id);
      setTimeout(() => setCopiedIndex(null), 1500);
    });
  };

  if (loading) {
    return <div className="p-6 text-lg">{loadingMessage}</div>;
  }

  if (error) {
    return (
      <div className="p-6 text-lg text-red-600">
        Unable to load snippets right now.
      </div>
    );
  }

  if (problems.length === 0) {
    return <div className="p-6 text-lg text-gray-600">{emptyMessage}</div>;
  }

  return (
    <ProblemsAccordion
      problems={problems}
      copiedIndex={copiedIndex}
      handleCopy={handleCopy}
    />
  );
};

export default SnippetTab;
