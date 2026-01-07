import { useState } from "react";
import { tabsData } from "../data/tabs";

export default function Tabs() {
  const [selectedTab, setSelectedTab] = useState(0);

  return (
    <div className="max-w-3xl mx-auto rounded border border-blue-800">
      {/* Boutons */}
      <div className="flex">
        {tabsData.map((tab, index) => (
          <button
            key={index}
            onClick={() => setSelectedTab(index)}
            className={`w-full p-6 uppercase font-medium ${
              selectedTab === index
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-800"
            }`}
          >
            {tab.btnContent}
          </button>
        ))}
      </div>

      {/* Contenu */}
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">
          {tabsData[selectedTab].tabHeading} 
        </h2>
        <p className="text-gray-600">
          {tabsData[selectedTab].content} 
        </p>
      </div>
    </div>
  );
}