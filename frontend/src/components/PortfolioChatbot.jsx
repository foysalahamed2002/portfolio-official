import { useState } from "react";

export default function SupportStyleChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "👋 Hi there, I’m Kifi’s assistant. Ask me anything about him!", sender: "bot" }
  ]);
  const [input, setInput] = useState("");

  const data = {
    name: "Kifi",
    role: "Software Developer",
    skills: "PHP, Laravel, MERN, MySQL, WordPress",
    projects: "Safe Parking, Project Management System, Inventory System",
    contact: "📧 yourmail@example.com | 💻 github.com/yourprofile"
  };

  const getBotReply = (msg) => {
    const text = msg.toLowerCase();
    if (text.includes("name")) return `His name is ${data.name}.`;
    if (text.includes("skill")) return `He knows ${data.skills}.`;
    if (text.includes("project")) return `Projects: ${data.projects}.`;
    if (text.includes("contact")) return data.contact;
    return "Sorry, I only know about Kifi (skills, projects, contact).";
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { text: input, sender: "user" };
    const botMsg = { text: getBotReply(input), sender: "bot" };
    setMessages([...messages, userMsg, botMsg]);
    setInput("");
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-blue-600 text-white rounded-full p-4 shadow-lg hover:bg-blue-700"
      >
        💬
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-20 right-6 w-80 bg-white shadow-xl rounded-lg border flex flex-col">
          {/* Header */}
          <div className="p-3 border-b flex justify-between items-center bg-gray-50 rounded-t-lg">
            <h2 className="font-semibold text-gray-800">We’re happy to chat.</h2>
            <button onClick={() => setIsOpen(false)} className="text-gray-500">✖</button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-3 overflow-y-auto">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`my-2 p-2 rounded-md max-w-[80%] ${
                  msg.sender === "bot"
                    ? "bg-gray-200 text-gray-800 self-start"
                    : "bg-blue-600 text-white ml-auto"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-3 border-t flex">
            <input
              className="flex-1 border rounded-l-md p-2 text-sm"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
            />
            <button
              onClick={handleSend}
              className="bg-blue-600 text-white px-3 rounded-r-md"
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}
