"use client";
import { useState, useRef, useEffect } from "react";
import { Send, Bot, Loader2, Mic, MicOff, Volume2, VolumeX } from "lucide-react";

export default function ChatInterface({ productId, productName }) {
  const [messages, setMessages] = useState([
    { role: "assistant", content: `Hello! I'm your expert for the **${productName}**. How can I help you today?` }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  // Voice Feature States
  const [isListening, setIsListening] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true); // AI voice on by default
  const [isSpeaking, setIsSpeaking] = useState(false);
  
  const scrollRef = useRef(null);
  const recognitionRef = useRef(null); // Reference for SpeechRecognition

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Setup Speech Recognition
  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onresult = (event) => {
          const transcript = Array.from(event.results)
            .map(result => result[0])
            .map(result => result.transcript)
            .join("");
          setInput(transcript);
        };

        recognition.onerror = (event) => {
          console.error("Speech recognition error", event.error);
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = recognition;
      }
    }
    
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      window.speechSynthesis.cancel(); // Stop talking if unmounted
    };
  }, []);

  // Text to Speech Function
  const speakText = (text) => {
    if (!voiceEnabled || !window.speechSynthesis) return;
    
    window.speechSynthesis.cancel(); // Stop current speech
    
    // Remove markdown symbols for better speech
    const cleanText = text.replace(/[\*#_\[\]`]/g, '');
    
    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    // Roman Urdu ko natural parhne ke liye Hindi/Indian accent best hota ha
    utterance.lang = 'hi-IN'; 
    utterance.rate = 0.95; // Thoda sakoon se bolne ke liye (natural feel)
    utterance.pitch = 1.0;
    
    // Try to find a specific natural voice if available in the browser
    const voices = window.speechSynthesis.getVoices();
    const naturalVoice = voices.find(v => v.lang.includes('hi-IN') || v.lang.includes('ur-PK'));
    if (naturalVoice) {
      utterance.voice = naturalVoice;
    }
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    window.speechSynthesis.speak(utterance);
  };

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      setInput(""); // Clear input before starting
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage, productId }),
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);

      setMessages(prev => [...prev, { role: "assistant", content: data.response }]);
      
      // AI speaks the response
      speakText(data.response);
      
    } catch (error) {
      const errorMsg = "Sorry, I had trouble connecting.";
      setMessages(prev => [...prev, { role: "assistant", content: errorMsg }]);
      speakText(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{
      background: "#f8fafc",
      borderRadius: "20px",
      border: "1px solid #e2e8f0",
      display: "flex",
      flexDirection: "column",
      height: "100%", 
      overflow: "hidden", // Crucial: prevent the whole container from growing
      boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
    }}>
      {/* Header */}
      <div style={{
        padding: "1rem 1.5rem",
        background: "white",
        borderBottom: "1px solid #e2e8f0",
        display: "flex",
        alignItems: "center",
        gap: "0.75rem"
      }}>
        <div style={{ padding: "0.5rem", background: "#2563eb", borderRadius: "10px", color: "white" }}>
          <Bot size={20} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "#0f172a" }}>AI Product Expert</div>
          <div style={{ fontSize: "0.75rem", color: "#22c55e", fontWeight: 600 }}>
            {isSpeaking ? "Speaking..." : "Active Now"}
          </div>
        </div>
        
        {/* Voice Toggle Button */}
        <button 
          onClick={() => {
            if (isSpeaking) window.speechSynthesis.cancel();
            setVoiceEnabled(!voiceEnabled);
          }}
          style={{
            background: "transparent",
            border: "none",
            cursor: "pointer",
            color: voiceEnabled ? "#2563eb" : "#94a3b8",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "0.5rem",
            borderRadius: "50%",
            transition: "all 0.2s"
          }}
          title={voiceEnabled ? "Mute AI Voice" : "Enable AI Voice"}
        >
          {voiceEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} style={{ 
        flex: 1, 
        minHeight: 0, // Crucial for flex scrolling
        padding: "1.5rem", 
        overflowY: "auto", 
        display: "flex", 
        flexDirection: "column", 
        gap: "1rem" 
      }}>
        {messages.map((msg, i) => (
          <div key={i} style={{
            alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
            maxWidth: "85%",
            padding: "0.8rem 1.2rem",
            borderRadius: msg.role === "user" ? "18px 18px 2px 18px" : "18px 18px 18px 2px",
            background: msg.role === "user" ? "#0f172a" : "white",
            color: msg.role === "user" ? "white" : "#1e293b",
            fontSize: "0.95rem",
            lineHeight: 1.5,
            boxShadow: msg.role === "assistant" ? "0 2px 4px rgba(0,0,0,0.02)" : "none",
            border: msg.role === "assistant" ? "1px solid #e2e8f0" : "none"
          }}>
            {msg.content}
          </div>
        ))}
        {isLoading && (
          <div style={{ alignSelf: "flex-start", background: "white", padding: "1rem", borderRadius: "18px", display: "flex", gap: "0.5rem", alignItems: "center", border: "1px solid #e2e8f0" }}>
            <Loader2 className="animate-spin" size={18} color="#2563eb" />
            <span style={{ fontSize: "0.9rem", color: "#64748b" }}>Thinking...</span>
          </div>
        )}
      </div>

      {/* Input */}
      <form onSubmit={handleSend} style={{ padding: "1.2rem", background: "white", borderTop: "1px solid #e2e8f0", display: "flex", gap: "0.5rem", alignItems: "center" }}>
        
        {/* Mic Button */}
        <button 
          type="button" 
          onClick={toggleListening}
          style={{
            padding: "0.8rem",
            background: isListening ? "#ef4444" : "#f1f5f9",
            color: isListening ? "white" : "#475569",
            border: "none",
            borderRadius: "12px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.3s",
            animation: isListening ? "pulse 1.5s infinite" : "none"
          }}
        >
          {isListening ? <Mic size={20} /> : <MicOff size={20} />}
        </button>

        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={isListening ? "Listening..." : "Ask a question..."}
          style={{
            flex: 1,
            padding: "0.8rem 1.2rem",
            borderRadius: "12px",
            border: "1px solid #e2e8f0",
            outline: "none",
            fontSize: "0.95rem",
            background: "#f8fafc"
          }}
        />
        <button type="submit" disabled={isLoading || !input.trim()} style={{
          padding: "0.8rem",
          background: (!input.trim() || isLoading) ? "#94a3b8" : "#0f172a",
          color: "white",
          border: "none",
          borderRadius: "12px",
          cursor: (!input.trim() || isLoading) ? "not-allowed" : "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "background 0.3s"
        }}>
          <Send size={20} />
        </button>
      </form>

      <style jsx global>{`
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.4); }
          70% { box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); }
          100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
        }
      `}</style>
    </div>
  );
}
