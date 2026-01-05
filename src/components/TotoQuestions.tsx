import { useState } from "react";
import {
  Plus,
  Edit2,
  Power,
  Eye,
  Calendar,
  Target,
  MessageSquare,
  TrendingUp,
  X,
} from "lucide-react";

type QuestionType = "rating" | "yesno" | "verbal";

interface TotoQuestion {
  id: string;
  question: string;
  type: QuestionType;
  enabled: boolean;
  assignedTo: string[];
  schedule: string;
  responses: number;
  avgResponse?: number | string;
}

const mockQuestions: TotoQuestion[] = [
  {
    id: "q1",
    question: "How much did you enjoy today's activity?",
    type: "rating",
    enabled: true,
    assignedTo: ["Art Therapy", "Music Sessions", "Gardening Club"],
    schedule: "After programme completion",
    responses: 234,
    avgResponse: 8.7,
  },
  {
    id: "q2",
    question: "Would you like to join this activity again?",
    type: "yesno",
    enabled: true,
    assignedTo: ["All Programmes"],
    schedule: "After programme completion",
    responses: 312,
    avgResponse: "89% Yes",
  },
  {
    id: "q3",
    question: "How are you feeling overall today?",
    type: "rating",
    enabled: true,
    assignedTo: ["All Seniors"],
    schedule: "Daily at 10:00 AM",
    responses: 1247,
    avgResponse: 7.1,
  },
  {
    id: "q4",
    question: "Did you sleep well last night?",
    type: "yesno",
    enabled: true,
    assignedTo: ["All Seniors"],
    schedule: "Daily at 10:00 AM",
    responses: 1189,
    avgResponse: "76% Yes",
  },
  {
    id: "q5",
    question: "Have you eaten your meals today?",
    type: "yesno",
    enabled: true,
    assignedTo: ["All Seniors"],
    schedule: "Daily at 6:00 PM",
    responses: 1134,
    avgResponse: "94% Yes",
  },
  {
    id: "q6",
    question: "Tell me about your favourite part of the activity",
    type: "verbal",
    enabled: false,
    assignedTo: ["Art Therapy", "Music Sessions"],
    schedule: "After programme completion",
    responses: 0,
    avgResponse: "N/A",
  },
];

interface Question {
  text: string;
  type: "text" | "rating" | "multipleChoice" | "";
  choices: string[];
  required: boolean;
}

export function TotoQuestions() {
  const [questions, setQuestions] = useState<TotoQuestion[]>(mockQuestions);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState<TotoQuestion | null>(
    null
  );

  // Modal TOTO visibility
  const [showCreateQuestionModal, setShowCreateQuestionModal] = useState(false);

  // New question state
  const [newQuestion, setNewQuestion] = useState<Question>({
    text: "",
    type: "",
    choices: [],
    required: false,
  });

  // Handle creation of the question
  const handleCreateQuestion = () => {
    // Simple validation
    if (!newQuestion.text) {
      alert("Please enter the question text");
      return;
    }

    if (!newQuestion.type) {
      alert("Please select a question type");
      return;
    }

    if (
      newQuestion.type === "multipleChoice" &&
      newQuestion.choices.length === 0
    ) {
      alert("Please add at least one choice for multiple choice questions");
      return;
    }

    // Here you can send newQuestion to your backend or add to state
    console.log("New TOTO Question created:", newQuestion);

    // Reset state and close modal
    setNewQuestion({
      text: "",
      type: "",
      choices: [],
      required: false,
    });
    setShowCreateQuestionModal(false);
  };

  const toggleQuestion = (id: string) => {
    setQuestions(
      questions.map((q) => (q.id === id ? { ...q, enabled: !q.enabled } : q))
    );
  };

  const getTypeLabel = (type: QuestionType) => {
    switch (type) {
      case "rating":
        return "Rating Scale (1-10)";
      case "yesno":
        return "Yes / No";
      case "verbal":
        return "Verbal Response";
    }
  };

  const getTypeBadgeColor = (type: QuestionType) => {
    switch (type) {
      case "rating":
        return "bg-teal-100 text-teal-700 border-teal-300";
      case "yesno":
        return "bg-blue-100 text-blue-700 border-blue-300";
      case "verbal":
        return "bg-purple-100 text-purple-700 border-purple-300";
    }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2>TOTO Question Management</h2>
          <p className="text-slate-600 mt-1">
            Configure questions that TOTO asks seniors during interactions
          </p>
        </div>
        <button
          onClick={() => setShowCreateQuestionModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Create New Question
        </button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-600">Total Questions</span>
            <MessageSquare className="w-5 h-5 text-teal-600" />
          </div>
          <div className="text-slate-900">{questions.length}</div>
          <p className="text-sm text-slate-500 mt-1">
            {questions.filter((q) => q.enabled).length} active
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-600">Total Responses</span>
            <Target className="w-5 h-5 text-blue-600" />
          </div>
          <div className="text-slate-900">
            {questions
              .reduce((sum, q) => sum + q.responses, 0)
              .toLocaleString()}
          </div>
          <p className="text-sm text-emerald-600 mt-1">This month</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-600">Response Rate</span>
            <TrendingUp className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="text-slate-900">87%</div>
          <p className="text-sm text-slate-500 mt-1">Seniors responding</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-600">Scheduled Checks</span>
            <Calendar className="w-5 h-5 text-amber-600" />
          </div>
          <div className="text-slate-900">3/day</div>
          <p className="text-sm text-slate-500 mt-1">Per senior on average</p>
        </div>
      </div>

      {/* Questions List */}
      <div className="bg-white rounded-lg border border-slate-200">
        <div className="p-6 border-b border-slate-200">
          <h3>All TOTO Questions</h3>
          <p className="text-slate-600 text-sm mt-1">
            Manage what TOTO asks seniors and when
          </p>
        </div>

        <div className="divide-y divide-slate-200">
          {questions.map((question) => (
            <div
              key={question.id}
              className="p-6 hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  {/* Question Text */}
                  <div className="flex items-start gap-3 mb-3">
                    <MessageSquare className="w-5 h-5 text-teal-600 mt-1" />
                    <div className="flex-1">
                      <p className="text-slate-900 mb-2">
                        "{question.question}"
                      </p>

                      {/* Type Badge */}
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-sm border ${getTypeBadgeColor(
                          question.type
                        )}`}
                      >
                        {getTypeLabel(question.type)}
                      </span>
                    </div>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-3 gap-4 ml-8 mt-4">
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Assigned To</p>
                      <p className="text-sm text-slate-900">
                        {question.assignedTo.join(", ")}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Schedule</p>
                      <p className="text-sm text-slate-900">
                        {question.schedule}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-1">
                        Responses / Avg
                      </p>
                      <p className="text-sm text-slate-900">
                        {question.responses.toLocaleString()} /{" "}
                        {question.avgResponse}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 ml-6">
                  <button
                    onClick={() => setSelectedQuestion(question)}
                    className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                    title="Preview"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => toggleQuestion(question.id)}
                    className={`p-2 rounded-lg transition-colors ${
                      question.enabled
                        ? "text-emerald-600 hover:bg-emerald-50"
                        : "text-slate-400 hover:bg-slate-100"
                    }`}
                    title={question.enabled ? "Disable" : "Enable"}
                  >
                    <Power className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Status Indicator */}
              <div className="ml-8 mt-3">
                {question.enabled ? (
                  <div className="flex items-center gap-2 text-sm text-emerald-600">
                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                    Active - TOTO is asking this question
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <div className="w-2 h-2 rounded-full bg-slate-400"></div>
                    Disabled - Not currently in use
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Preview Modal */}
      {selectedQuestion && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3>Question Preview</h3>
              <button
                onClick={() => setSelectedQuestion(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            <div className="space-y-6">
              <div className="p-6 bg-teal-50 rounded-lg border border-teal-200">
                <p className="text-sm text-teal-700 mb-2">
                  How TOTO will ask this:
                </p>
                <p className="text-teal-900 text-lg">
                  "{selectedQuestion.question}"
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-sm text-slate-600 mb-1">Question Type</p>
                  <p className="text-slate-900">
                    {getTypeLabel(selectedQuestion.type)}
                  </p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-sm text-slate-600 mb-1">When Asked</p>
                  <p className="text-slate-900">{selectedQuestion.schedule}</p>
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-lg">
                <p className="text-sm text-slate-600 mb-2">Tone & Delivery</p>
                <p className="text-slate-900 text-sm">
                  TOTO will ask this question in a friendly, gentle tone
                  suitable for seniors. The question will be repeated if needed
                  and TOTO will wait patiently for a response.
                </p>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-700 mb-2">Frequency</p>
                <p className="text-blue-900">
                  {selectedQuestion.schedule.includes("Daily")
                    ? "TOTO will ask this question once per day"
                    : "TOTO will ask this question after each programme activity"}
                </p>
              </div>
            </div>

            <button
              onClick={() => setSelectedQuestion(null)}
              className="w-full mt-6 px-4 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
            >
              Close Preview
            </button>
          </div>
        </div>
      )}

      {/* Create Modal Placeholder */}
      {/* {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3>Create New TOTO Question</h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>
            <p className="text-slate-600 text-center py-12">
              Question creation form would appear here
            </p>
          </div>
        </div>
      )} */}

      {/* Create TOTO Question Modal */}
      {showCreateQuestionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-800/60 backdrop-blur-sm">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white">
              <h3>Create New TOTO Question</h3>
              <button
                onClick={() => setShowCreateQuestionModal(false)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              {/* Question Text */}
              <div>
                <label className="block text-sm text-slate-700 mb-2">
                  Question Text <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={newQuestion.text}
                  onChange={(e) =>
                    setNewQuestion({ ...newQuestion, text: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 h-24"
                  placeholder="e.g., How satisfied are you with this programme?"
                />
              </div>

              {/* Question Type */}
              <div>
                <label className="block text-sm text-slate-700 mb-2">
                  Question Type <span className="text-red-500">*</span>
                </label>
                <select
                  value={newQuestion.type}
                  onChange={(e) =>
                    setNewQuestion({
                      ...newQuestion,
                      type: e.target.value as
                        | "text"
                        | "rating"
                        | "multipleChoice"
                        | "",
                    })
                  }
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="">Select a type</option>
                  <option value="text">Text</option>
                  <option value="rating">Rating (1-5)</option>
                  <option value="multipleChoice">Multiple Choice</option>
                </select>
              </div>

              {/* Choices for Multiple Choice */}
              {newQuestion.type === "multipleChoice" && (
                <div>
                  <label className="block text-sm text-slate-700 mb-2">
                    Choices (one per line){" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={newQuestion.choices.join("\n")}
                    onChange={(e) =>
                      setNewQuestion({
                        ...newQuestion,
                        choices: e.target.value.split("\n"),
                      })
                    }
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 h-24"
                    placeholder="e.g., Option 1&#10;Option 2&#10;Option 3"
                  />
                </div>
              )}

              {/* Required Toggle */}
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={newQuestion.required}
                  onChange={() =>
                    setNewQuestion({
                      ...newQuestion,
                      required: !newQuestion.required,
                    })
                  }
                  className="w-4 h-4 text-teal-600 rounded focus:ring-teal-500"
                />
                <label className="text-sm text-slate-700">
                  Required Question
                </label>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-slate-200 flex gap-3 justify-end sticky bottom-0 bg-white">
              <button
                onClick={() => setShowCreateQuestionModal(false)}
                className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateQuestion}
                className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
              >
                Create Question
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
