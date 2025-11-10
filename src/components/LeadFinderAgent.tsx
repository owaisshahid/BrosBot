"use client";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

declare global {
  interface Window {
    puter: any;
  }
}

interface Lead {
  id: string;
  company: string;
  industry: string;
  contact: string;
  email: string;
  website: string;
  relevance: string;
}

export default function LeadFinderAgent() {
  const [prompt, setPrompt] = useState("");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState("");
  const [searchHistory, setSearchHistory] = useState<
    { id: number; prompt: string; timestamp: Date }[]
  >([]);

  const findLeads = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setAiResponse("");
    setLeads([]);

    // Add to search history
    const historyEntry = {
      id: Date.now(),
      prompt: prompt,
      timestamp: new Date(),
    };
    setSearchHistory([historyEntry, ...searchHistory]);

    try {
      const systemPrompt = `You are a business lead generation expert. Your task is to analyze the user's request and provide potential business leads based on their criteria.

For each lead, provide:
1. Company Name
2. Industry
3. Potential Contact Person (role/title)
4. Estimated Email Pattern (e.g., firstname.lastname@company.com)
5. Website (if applicable)
6. Relevance Score and Why they're a good fit

Format your response as a structured list of leads with clear sections. Be specific and actionable.

User's Request: ${prompt}`;

      const messages = [
        { role: "system", content: systemPrompt },
        { role: "user", content: prompt },
      ];

      const response = await window.puter.ai.chat(messages, {
        model: "gpt-4.1-mini",
        stream: true,
      });

      let fullResponse = "";
      for await (const part of response) {
        if (!part) continue;
        fullResponse += part?.text || "";
        setAiResponse(fullResponse);
      }

      // Parse the response to extract structured leads (simplified parsing)
      const parsedLeads = parseLeadsFromResponse(fullResponse);
      setLeads(parsedLeads);
    } catch (err: any) {
      setAiResponse("⚠️ Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const parseLeadsFromResponse = (response: string): Lead[] => {
    // Simple parsing - in production, you'd want more sophisticated parsing
    const leads: Lead[] = [];
    const lines = response.split("\n");
    let currentLead: Partial<Lead> = {};
    let leadIndex = 0;

    lines.forEach((line) => {
      const lowerLine = line.toLowerCase();
      
      if (
        lowerLine.includes("company") &&
        lowerLine.includes("name") &&
        !lowerLine.includes(":")
      ) {
        if (Object.keys(currentLead).length > 0) {
          leads.push({
            id: `lead-${leadIndex++}`,
            company: currentLead.company || "N/A",
            industry: currentLead.industry || "N/A",
            contact: currentLead.contact || "N/A",
            email: currentLead.email || "N/A",
            website: currentLead.website || "N/A",
            relevance: currentLead.relevance || "N/A",
          });
        }
        currentLead = {};
      }

      if (lowerLine.includes("company") && line.includes(":")) {
        currentLead.company = line.split(":")[1]?.trim() || "";
      } else if (lowerLine.includes("industry") && line.includes(":")) {
        currentLead.industry = line.split(":")[1]?.trim() || "";
      } else if (lowerLine.includes("contact") && line.includes(":")) {
        currentLead.contact = line.split(":")[1]?.trim() || "";
      } else if (lowerLine.includes("email") && line.includes(":")) {
        currentLead.email = line.split(":")[1]?.trim() || "";
      } else if (lowerLine.includes("website") && line.includes(":")) {
        currentLead.website = line.split(":")[1]?.trim() || "";
      } else if (lowerLine.includes("relevance") && line.includes(":")) {
        currentLead.relevance = line.split(":")[1]?.trim() || "";
      }
    });

    // Add the last lead if exists
    if (Object.keys(currentLead).length > 0) {
      leads.push({
        id: `lead-${leadIndex}`,
        company: currentLead.company || "N/A",
        industry: currentLead.industry || "N/A",
        contact: currentLead.contact || "N/A",
        email: currentLead.email || "N/A",
        website: currentLead.website || "N/A",
        relevance: currentLead.relevance || "N/A",
      });
    }

    return leads;
  };

  const exportLeads = () => {
    const csv = [
      "Company,Industry,Contact,Email,Website,Relevance",
      ...leads.map((lead) =>
        [
          lead.company,
          lead.industry,
          lead.contact,
          lead.email,
          lead.website,
          lead.relevance,
        ]
          .map((field) => `"${field}"`)
          .join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `leads-${Date.now()}.csv`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-teal-900 to-black text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
            🎯 Business Lead Finder Agent
          </h1>
          <p className="text-gray-300 text-lg">
            AI-powered lead generation based on your specific criteria
          </p>
        </div>

        {/* Search Section */}
        <div className="bg-black/40 backdrop-blur-lg border border-emerald-700/40 rounded-2xl p-6 mb-6 shadow-2xl">
          <div className="mb-4">
            <label className="block text-emerald-300 font-semibold mb-2">
              Describe your ideal business lead:
            </label>
            <textarea
              className="w-full rounded-xl p-4 bg-gray-900/80 border border-emerald-700/40 
                text-white placeholder-gray-400 focus:outline-none focus:ring-2 
                focus:ring-emerald-500 transition duration-300 min-h-[120px]"
              placeholder="Example: I need leads for SaaS companies in the healthcare industry with 50-200 employees, located in the US, that might need cybersecurity solutions..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
          </div>

          <div className="flex gap-4">
            <button
              onClick={findLeads}
              disabled={loading || !prompt.trim()}
              className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 
                text-white p-4 rounded-xl hover:scale-105 
                transition-transform duration-300 shadow-md hover:shadow-emerald-600/40
                disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
            >
              {loading ? "🔍 Finding Leads..." : "🚀 Find Leads"}
            </button>

            {leads.length > 0 && (
              <button
                onClick={exportLeads}
                className="bg-gradient-to-r from-purple-600 to-pink-600 
                  text-white px-6 py-4 rounded-xl hover:scale-105 
                  transition-transform duration-300 shadow-md hover:shadow-purple-600/40
                  font-semibold"
              >
                📥 Export CSV
              </button>
            )}
          </div>
        </div>

        {/* Search History */}
        {searchHistory.length > 0 && (
          <div className="bg-black/40 backdrop-blur-lg border border-emerald-700/40 rounded-2xl p-6 mb-6 shadow-2xl">
            <h2 className="text-xl font-bold mb-4 text-emerald-300">
              📜 Recent Searches
            </h2>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {searchHistory.slice(0, 5).map((search) => (
                <button
                  key={search.id}
                  onClick={() => setPrompt(search.prompt)}
                  className="w-full text-left p-3 rounded-xl bg-gray-900/60 
                    hover:bg-emerald-900/40 transition-all duration-300 border border-emerald-700/20"
                >
                  <div className="text-sm text-gray-400">
                    {new Date(search.timestamp).toLocaleString()}
                  </div>
                  <div className="text-white truncate">{search.prompt}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* AI Response */}
        {aiResponse && (
          <div className="bg-black/40 backdrop-blur-lg border border-emerald-700/40 rounded-2xl p-6 mb-6 shadow-2xl">
            <h2 className="text-xl font-bold mb-4 text-emerald-300">
              🤖 AI Analysis
            </h2>
            <div className="prose prose-invert max-w-none">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {aiResponse}
              </ReactMarkdown>
            </div>
          </div>
        )}

        {/* Leads Grid */}
        {leads.length > 0 && (
          <div className="bg-black/40 backdrop-blur-lg border border-emerald-700/40 rounded-2xl p-6 shadow-2xl">
            <h2 className="text-2xl font-bold mb-6 text-emerald-300">
              💼 Generated Leads ({leads.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {leads.map((lead) => (
                <div
                  key={lead.id}
                  className="bg-gray-900/60 border border-emerald-700/30 rounded-xl p-5 
                    hover:border-emerald-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/20"
                >
                  <h3 className="text-lg font-bold text-emerald-400 mb-3">
                    {lead.company}
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-gray-400">Industry:</span>
                      <span className="text-white ml-2">{lead.industry}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Contact:</span>
                      <span className="text-white ml-2">{lead.contact}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Email:</span>
                      <span className="text-white ml-2 break-all">
                        {lead.email}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-400">Website:</span>
                      <span className="text-blue-400 ml-2 break-all">
                        {lead.website}
                      </span>
                    </div>
                    <div className="pt-2 border-t border-emerald-700/30">
                      <span className="text-gray-400 block mb-1">
                        Relevance:
                      </span>
                      <span className="text-emerald-300 text-xs">
                        {lead.relevance}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="flex gap-2 mb-4">
              <span className="w-4 h-4 rounded-full bg-emerald-400 animate-bounce" />
              <span className="w-4 h-4 rounded-full bg-teal-400 animate-bounce delay-150" />
              <span className="w-4 h-4 rounded-full bg-emerald-400 animate-bounce delay-300" />
            </div>
            <p className="text-emerald-300 text-lg animate-pulse">
              Analyzing and finding leads...
            </p>
          </div>
        )}

        {/* Instructions */}
        {!aiResponse && !loading && (
          <div className="bg-black/40 backdrop-blur-lg border border-emerald-700/40 rounded-2xl p-6 shadow-2xl">
            <h2 className="text-xl font-bold mb-4 text-emerald-300">
              💡 How to Use
            </h2>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start">
                <span className="text-emerald-400 mr-2">1.</span>
                <span>
                  Describe your ideal customer profile (industry, company size,
                  location, etc.)
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-emerald-400 mr-2">2.</span>
                <span>
                  Specify what products/services you're offering and why
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-emerald-400 mr-2">3.</span>
                <span>
                  The AI will generate potential leads with contact information
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-emerald-400 mr-2">4.</span>
                <span>Export leads to CSV for your CRM or outreach tools</span>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
