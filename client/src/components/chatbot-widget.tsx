import React, { useState, useRef, useEffect } from "react";
import { Send, Bot, User, IndianRupee } from "lucide-react";

type Message = {
  id: string;
  type: "user" | "bot";
  text: string | React.ReactNode;
};

interface ChatbotWidgetProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export const ChatbotWidget: React.FC<ChatbotWidgetProps> = ({
  open = true,
  onOpenChange,
}) => {
  const [showAdmissionForm, setShowAdmissionForm] = useState(false);
  const [admissionForm, setAdmissionForm] = useState({
    name: "",
    email: "",
    phone: "",
    dob: "",
    program: "",
  });
  const [programs, setPrograms] = useState<
    { id: string; name: string; tuition: number }[]
  >([]);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init-bot",
      type: "bot",
      text: "Hello! I can help with the online school admission process. Ask me anything or try a suggestion.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Fetch available programs on load
  useEffect(() => {
    fetch("/api/programs")
      .then((res) => res.json())
      .then((data) => setPrograms(data))
      .catch(() => {
        // Fail silently, avoid crashing UI
      });

    // Event listener to auto-open chatbot & admission form
    const handler = () => {
      if (!open && onOpenChange) onOpenChange(true);
      setTimeout(() => setShowAdmissionForm(true), 200);
    };
    window.addEventListener("open-chatbot-admission", handler);

    return () =>
      window.removeEventListener("open-chatbot-admission", handler);
  }, [open, onOpenChange]);

  // Auto-scroll when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const addMessage = (message: Message) =>
    setMessages((prev) => [...prev, message]);

  const sendMessage = async (messageText: string) => {
    if (!messageText.trim() || showAdmissionForm) return;

    addMessage({ id: `user-${Date.now()}`, type: "user", text: messageText });
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: messageText }),
      });

      const data = await response.json();
      addMessage({
        id: `bot-${Date.now()}`,
        type: "bot",
        text: response.ok
          ? data.reply || "Sorry, I couldn't process that."
          : `Error: ${data.error || "Unknown error"}`,
      });
    } catch (error: any) {
      addMessage({
        id: `bot-error-${Date.now()}`,
        type: "bot",
        text: `Network error: ${error.message}`,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAdmissionChange = (field: string, value: string) =>
    setAdmissionForm((f) => ({ ...f, [field]: value }));

  const handleAdmissionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!admissionForm.name) {
      addMessage({
        id: `bot-val-${Date.now()}`,
        type: "bot",
        text: "Please enter your name.",
      });
      return;
    }

    setLoading(true);
    addMessage({
      id: `bot-submitting-${Date.now()}`,
      type: "bot",
      text: "Submitting your application...",
    });

    try {
      const applicantPayload = {
        ...admissionForm,
        dob: admissionForm.dob ? new Date(admissionForm.dob) : undefined,
      };

      // Create applicant
      const res1 = await fetch("/api/applicants", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(applicantPayload),
      });
      if (!res1.ok) throw new Error("Applicant creation failed");

      const applicant = await res1.json();

      // Create admission
      const res2 = await fetch("/api/admissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicantId: applicant.id || applicant._id,
          program: admissionForm.program,
        }),
      });
      if (!res2.ok) throw new Error("Admission creation failed");

      addMessage({
        id: `bot-done-${Date.now()}`,
        type: "bot",
        text: "Application submitted successfully! Our team will contact you soon.",
      });

      setShowAdmissionForm(false);
      setAdmissionForm({
        name: "",
        email: "",
        phone: "",
        dob: "",
        program: "",
      });
    } catch (err: any) {
      addMessage({
        id: `bot-err-${Date.now()}`,
        type: "bot",
        text: err.message || "Submission failed. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  // Message bubble component
  const MessageBubble = ({ message }: { message: Message }) => {
    const isUser = message.type === "user";
    return (
      <div
        className={`flex items-start gap-3 ${
          isUser ? "justify-end" : "justify-start"
        }`}
      >
        {!isUser && (
          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
            <Bot className="w-5 h-5 text-gray-600" />
          </div>
        )}
        <div
          className={`px-4 py-2 rounded-2xl max-w-[85%] whitespace-pre-wrap ${
            isUser
              ? "bg-blue-500 text-white rounded-br-lg"
              : "bg-gray-100 text-gray-800 rounded-bl-lg"
          }`}
        >
          {message.text}
        </div>
        {isUser && (
          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-gray-600" />
          </div>
        )}
      </div>
    );
  };

  if (!open) return null;

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-3xl shadow-2xl flex flex-col h-[600px] fixed bottom-8 right-8 z-50 border-2 border-primary/60">
      {/* Header */}
      <div className="p-4 border-b flex items-center justify-between bg-gradient-to-r from-primary/10 to-accent/10 rounded-t-3xl">
        <div className="flex items-center gap-2">
          <span className="w-9 h-9 bg-primary/80 rounded-full flex items-center justify-center shadow">
            <IndianRupee className="text-white w-6 h-6" />
          </span>
          <div>
            <h3 className="text-xl font-bold text-primary">Admission Chatbot</h3>
            <p className="text-sm text-gray-500">
              Your guide to the admission process
            </p>
          </div>
        </div>
        {onOpenChange && (
          <button
            onClick={() => onOpenChange(false)}
            className="p-1 rounded-full hover:bg-primary/10 text-primary"
          >
            ✕
          </button>
        )}
      </div>

      {/* Chat area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gradient-to-b from-white via-primary/5 to-accent/5">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        {loading && (
          <div className="px-4 py-2 bg-gray-100 rounded-2xl text-gray-500">
            ...
          </div>
        )}

        {/* Admission Form */}
        {showAdmissionForm && (
          <form
            onSubmit={handleAdmissionSubmit}
            className="bg-white border rounded-lg p-4 mt-2 space-y-2 shadow"
          >
            <div className="font-semibold text-primary mb-2">
              Admission Form
            </div>
            <input
              className="border rounded px-2 py-1 w-full"
              placeholder="Full Name"
              value={admissionForm.name}
              onChange={(e) => handleAdmissionChange("name", e.target.value)}
              required
            />
            <input
              className="border rounded px-2 py-1 w-full"
              placeholder="Email"
              type="email"
              value={admissionForm.email}
              onChange={(e) => handleAdmissionChange("email", e.target.value)}
              required
            />
            <input
              className="border rounded px-2 py-1 w-full"
              placeholder="Phone"
              value={admissionForm.phone}
              onChange={(e) => handleAdmissionChange("phone", e.target.value)}
              required
            />
            <input
              className="border rounded px-2 py-1 w-full"
              placeholder="Date of Birth"
              type="date"
              value={admissionForm.dob}
              onChange={(e) => handleAdmissionChange("dob", e.target.value)}
              required
            />
            <select
              className="border rounded px-2 py-1 w-full"
              value={admissionForm.program}
              onChange={(e) => handleAdmissionChange("program", e.target.value)}
              required
            >
              <option value="">Select Program</option>
              {programs.map((p) => (
                <option key={p.id} value={p.name}>
                  {`${p.name} — ₹${p.tuition.toLocaleString("en-IN")}/year`}
                </option>
              ))}
            </select>
            <div className="flex gap-2 mt-2">
              <button
                type="submit"
                className="flex-1 bg-primary text-white px-3 py-1 rounded"
              >
                Submit
              </button>
              <button
                type="button"
                className="flex-1 border rounded px-3 py-1"
                onClick={() => setShowAdmissionForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      {!showAdmissionForm && (
        <div className="p-4 border-t bg-gradient-to-r from-primary/5 to-accent/5 rounded-b-3xl">
          {/* Quick suggestions */}
          <div className="flex gap-2 mb-3">
            <button
              onClick={() => sendMessage("Fees")}
              className="px-3 py-1 bg-gray-100 rounded-full"
            >
              Fees
            </button>
            <button
              onClick={() => sendMessage("Programs")}
              className="px-3 py-1 bg-gray-100 rounded-full"
            >
              Programs
            </button>
            <button
              onClick={() => sendMessage("Documents Required")}
              className="px-3 py-1 bg-gray-100 rounded-full"
            >
              Documents Required
            </button>
          </div>

          {/* Text input */}
          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
              placeholder="Ask a question..."
              className="w-full pl-4 pr-12 py-2 border-2 border-primary/30 rounded-full focus:ring-2 focus:ring-primary"
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={loading || !input.trim()}
              className="absolute right-1 top-1/2 -translate-y-1/2 p-2 bg-primary text-white rounded-full hover:bg-accent disabled:bg-gray-300"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
