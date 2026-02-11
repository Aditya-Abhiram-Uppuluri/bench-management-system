"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, Input, Label, Textarea } from "@/components/ui/form";
import { SkillChip } from "@/components/ui/skill-chip";
import { AllocationMeter } from "@/components/ui/allocation-meter";
import { Avatar } from "@/components/ui/avatar";
import { mockDemands, mockProjects, mockRecommendations } from "@/lib/mock-data";
import { Sparkles, Search, Download, CalendarRange, MessageSquare, Star, ChevronDown, ChevronUp } from "lucide-react";

export default function RecommendationsPage() {
  const [selectedDemand, setSelectedDemand] = useState("");
  const [freeText, setFreeText] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [minProficiency, setMinProficiency] = useState("");
  const [maxAllocation, setMaxAllocation] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [expandedCandidate, setExpandedCandidate] = useState<string | null>(null);

  const handleRetrieve = () => {
    setShowResults(true);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Recommendations"
        description="AI-powered candidate matching for project demands"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Input Panel */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardTitle>Search Criteria</CardTitle>
            <CardContent className="mt-4 space-y-4">
              {/* Demand Selector */}
              <div>
                <Label>Project Demand</Label>
                <Select value={selectedDemand} onChange={(e) => setSelectedDemand(e.target.value)}>
                  <option value="">Select a demand...</option>
                  {mockDemands.map((d) => {
                    const project = mockProjects.find((p) => p.id === d.project_id);
                    return (
                      <option key={d.id} value={d.id}>
                        {project?.name} — {d.role_name}
                      </option>
                    );
                  })}
                </Select>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200 dark:border-slate-700" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-slate-400 dark:bg-slate-800">or</span>
                </div>
              </div>

              {/* Free Text */}
              <div>
                <Label>Free Text Requirement</Label>
                <Textarea
                  placeholder="Describe the role requirements, skills needed..."
                  value={freeText}
                  onChange={(e) => setFreeText(e.target.value)}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Filters */}
          <Card>
            <CardTitle>Filters</CardTitle>
            <CardContent className="mt-4 space-y-4">
              <div>
                <Label>Location / Timezone</Label>
                <Select value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)}>
                  <option value="">Any location</option>
                  <option value="New York">New York</option>
                  <option value="San Francisco">San Francisco</option>
                  <option value="Austin">Austin</option>
                  <option value="Seattle">Seattle</option>
                </Select>
              </div>
              <div>
                <Label>Min Proficiency</Label>
                <Select value={minProficiency} onChange={(e) => setMinProficiency(e.target.value)}>
                  <option value="">Any</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                  <option value="5">5 only</option>
                </Select>
              </div>
              <div>
                <Label>Max Current Allocation</Label>
                <Input
                  type="number"
                  placeholder="e.g. 50"
                  value={maxAllocation}
                  onChange={(e) => setMaxAllocation(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col gap-2">
            <Button onClick={handleRetrieve} className="w-full">
              <Search size={16} /> Retrieve Candidates
            </Button>
            <Button variant="outline" className="w-full" onClick={handleRetrieve}>
              <Sparkles size={16} /> Rerank + Explain
            </Button>
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-2 space-y-4">
          {!showResults ? (
            <Card>
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <Sparkles size={48} className="text-slate-300" />
                <h3 className="mt-4 text-lg font-medium text-slate-700 dark:text-slate-300">
                  Ready to Recommend
                </h3>
                <p className="mt-1 text-sm text-slate-500 max-w-md">
                  Select a project demand or enter free-text requirements, then click &quot;Retrieve Candidates&quot; to get AI-powered recommendations.
                </p>
              </div>
            </Card>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">
                  {mockRecommendations.length} Candidates Found
                </h3>
                <Button variant="outline" size="sm">
                  <Download size={14} /> Export Shortlist
                </Button>
              </div>

              {mockRecommendations.map((candidate, index) => (
                <Card key={candidate.employee_id} className="relative overflow-hidden">
                  {/* Rank indicator */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 to-blue-300" />

                  <div className="pl-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <Avatar name={candidate.employee_name} size="md" />
                          <div className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
                            #{index + 1}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-900 dark:text-slate-100">{candidate.employee_name}</h4>
                          <p className="text-sm text-slate-500">{candidate.title} · {candidate.location}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1">
                          <Star size={16} className="text-yellow-500 fill-yellow-500" />
                          <span className="text-2xl font-bold text-slate-900 dark:text-slate-100">{candidate.fit_score}</span>
                          <span className="text-sm text-slate-400">/100</span>
                        </div>
                        <p className="text-xs text-slate-500">Fit Score</p>
                      </div>
                    </div>

                    {/* Skills */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {candidate.matched_skills.map((skill) => (
                        <SkillChip key={skill} name={skill} />
                      ))}
                      {candidate.skill_gaps.map((gap) => (
                        <span key={gap} className="inline-flex items-center rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-xs font-medium text-red-700">
                          Gap: {gap}
                        </span>
                      ))}
                    </div>

                    {/* Availability */}
                    <div className="mt-3 flex items-center gap-6 text-sm">
                      <div>
                        <span className="text-slate-500">Current Allocation: </span>
                        <span className="font-medium">{candidate.current_allocation}%</span>
                      </div>
                      <div>
                        <span className="text-slate-500">Available: </span>
                        <span className="font-medium text-green-600">{candidate.availability}%</span>
                      </div>
                    </div>

                    {/* Expandable tiebreak */}
                    <button
                      onClick={() => setExpandedCandidate(expandedCandidate === candidate.employee_id ? null : candidate.employee_id)}
                      className="mt-3 flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700"
                    >
                      {expandedCandidate === candidate.employee_id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      Why this ranking?
                    </button>
                    {expandedCandidate === candidate.employee_id && (
                      <div className="mt-2 rounded-lg bg-blue-50 p-3 text-sm text-blue-800 dark:bg-blue-900/30 dark:text-blue-200">
                        {candidate.tiebreak_reason}
                      </div>
                    )}

                    {/* Actions */}
                    <div className="mt-4 flex gap-2 border-t border-slate-100 pt-4 dark:border-slate-700">
                      <Button size="sm" variant="outline">Shortlist</Button>
                      <Button size="sm">
                        <CalendarRange size={14} /> Allocate
                      </Button>
                      <Button size="sm" variant="ghost">
                        <MessageSquare size={14} /> Message
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
