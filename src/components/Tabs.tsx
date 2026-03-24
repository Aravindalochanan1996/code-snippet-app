import React, { useState } from "react";
import SnippetTab from "./SnippetTab";

const Tabs: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const tabList = ["Problems", "let", "const", "var"];

  const tabContents = [
    <SnippetTab
      source="/problems.json"
      loadingMessage="Loading Problems..."
      emptyMessage="No problems are available yet."
    />,
    <SnippetTab
      source="/letProblems.json"
      loadingMessage="Loading let examples..."
      emptyMessage="No let snippets are available yet."
    />,
    <SnippetTab
      source="/constProblems.json"
      loadingMessage="Loading const examples..."
      emptyMessage="No const snippets are available yet."
    />,
    <SnippetTab
      source="/varProblems.json"
      loadingMessage="Loading var examples..."
      emptyMessage="No var snippets are available yet."
    />,
  ];

  return (
    <div>
      <div className="flex border-b mb-4">
        {tabList.map((label, idx) => (
          <button
            key={label}
            className={`px-4 py-2 font-medium ${
              activeIndex === idx
                ? "border-b-2 border-blue-500 text-blue-600"
                : "text-gray-600"
            }`}
            onClick={() => setActiveIndex(idx)}
          >
            {label}
          </button>
        ))}
      </div>
      <div>{tabContents[activeIndex]}</div>
    </div>
  );
};

export default Tabs;
