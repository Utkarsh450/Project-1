import React, { useState, useContext } from "react";
import { PromptContextData } from "../Context/PromptContext";

const MyPrompts = () => {
  const [prompts, setPrompts] = useContext(PromptContextData);

  const [search, setSearch] = useState("");

  // Filter prompts by title, description, or tags
  const filteredPrompts = prompts.filter((prompt) => {
    const query = search.toLowerCase();
    return (
      prompt.title.toLowerCase().includes(query) ||
      prompt.details.toLowerCase().includes(query) ||
      prompt.tags.some((tag) => tag.toLowerCase().includes(query))
    );
  });

  return (
    <div className="w-full p-10 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">My Prompts</h1>

        {/* Search Bar */}
        <div className="mb-6">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search prompts..."
            className="w-full md:w-1/2 px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* Prompt List */}
        {filteredPrompts.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredPrompts.map((prompt) => (
              <div
                key={prompt.id}
                className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition-all"
              >
                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                  {prompt.title}
                </h2>
                <p className="text-gray-600 text-sm mb-4">
                  {prompt.details}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {prompt.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
                    Edit
                  </button>
                  <button className="px-4 py-2 bg-red-500 text-white text-sm rounded-lg hover:bg-red-600">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No prompts found.</p>
        )}
      </div>
    </div>
  );
};

export default MyPrompts;
