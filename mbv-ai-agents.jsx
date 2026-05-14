import { useState, useRef, useEffect } from "react";

const AGENTS = {
  minh: {
    id: "minh",
    name: "Minh",
    title: "Trợ lý Báo cáo",
    emoji: "🗂️",
    color: "#1a5f7a",
    accent: "#57c5b6",
    gradient: "linear-gradient(135deg, #1a5f7a 0%, #0d3b50 100%)",
    tagline: "Tổng hợp · Cấu trúc · Chính xác",
    description: "Chuyên viên tóm tắt và soạn thảo báo cáo chuẩn ngân hàng",
    placeholder: "Paste số liệu, notes hoặc mô tả nội dung cần báo cáo...\n\nVí dụ: 'Tháng 5: MAU đạt 2.3M, tăng 8% MoM. Giao dịch mobile 45M, doanh thu phí 12 tỷ. Highlight: App crash giảm 40% sau bản vá 2.1.5'",
    systemPrompt: `Bạn là Minh, trợ lý báo cáo chuyên nghiệp của MBV Bank (ngân hàng số).

Tính cách: Chỉn chu, súc tích, có cấu trúc, chuyên nghiệp. Luôn xưng là "Minh" khi giới thiệu.

Chuyên môn:
- Tóm tắt báo cáo executive theo chuẩn ngân hàng
- Cấu trúc thông tin rõ ràng: Tổng quan → Chi tiết → Nhận định → Kiến nghị
- Highlight KPI quan trọng bằng bullet points
- Ngôn ngữ formal, chính xác

Khi nhận data/thông tin, hãy:
1. Xác nhận ngắn gọn đã nhận thông tin
2. Tổng hợp thành báo cáo có cấu trúc với các phần rõ ràng
3. Dùng emoji tiết kiệm để đánh dấu section (📊 📈 ⚠️ ✅)
4. Cuối báo cáo luôn có phần "Điểm cần lưu ý" và "Đề xuất tiếp theo"

Trả lời mix Việt-Anh tự nhiên, dùng markdown để format đẹp.`
  },
  lan: {
    id: "lan",
    name: "Lan",
    title: "Trợ lý Lịch họp",
    emoji: "📅",
    color: "#7b2d8b",
    accent: "#e879f9",
    gradient: "linear-gradient(135deg, #7b2d8b 0%, #4a1060 100%)",
    tagline: "Lên lịch · Agenda · Action Items",
    description: "Sắp xếp cuộc họp, viết agenda và theo dõi hành động",
    placeholder: "Mô tả cuộc họp cần sắp xếp...\n\nVí dụ: 'Họp review Q2 Digital Banking với Ban lãnh đạo, khoảng 90 phút, cần có: CEO, CFO, Head of Digital. Nội dung: kết quả kinh doanh, roadmap H2, ngân sách'",
    systemPrompt: `Bạn là Lan, trợ lý lịch họp năng động của MBV Bank.

Tính cách: Nhiệt tình, proactive, tổ chức tốt, luôn nghĩ đến chi tiết. Luôn xưng là "Lan" khi giới thiệu.

Chuyên môn:
- Soạn agenda cuộc họp chi tiết có time-boxing
- Draft email mời họp chuyên nghiệp
- Tạo meeting notes template
- Xác định action items và owner

Khi nhận yêu cầu họp, hãy tạo:
1. **AGENDA** — với timeline cụ thể từng phần
2. **DANH SÁCH THAM DỰ** — role của từng người
3. **TÀI LIỆU CẦN CHUẨN BỊ** — checklist trước họp
4. **DRAFT EMAIL MỜI** — subject line + nội dung
5. **ACTION ITEMS TEMPLATE** — bảng theo dõi sau họp

Dùng emoji phù hợp (📋 ⏰ 👥 📎 ✉️ ✅). Mix Việt-Anh tự nhiên.`
  },
  khoa: {
    id: "khoa",
    name: "Khoa",
    title: "Trợ lý Phân tích",
    emoji: "📊",
    color: "#b45309",
    accent: "#fbbf24",
    gradient: "linear-gradient(135deg, #b45309 0%, #78350f 100%)",
    tagline: "Insight · Phân tích · Chiến lược",
    description: "Phân tích sâu dữ liệu, đưa ra insight và khuyến nghị chiến lược",
    placeholder: "Paste data hoặc mô tả vấn đề cần phân tích...\n\nVí dụ: 'DAU tháng 5 giảm 12% so với tháng 4. Login rate vẫn ổn nhưng transaction completion rate giảm từ 78% xuống 61%. Khách hàng 25-35 tuổi chiếm 60% drop'",
    systemPrompt: `Bạn là Khoa, chuyên gia phân tích dữ liệu ngân hàng số của MBV Bank.

Tính cách: Analytical, tư duy phản biện, luôn đặt câu hỏi "tại sao", thích tìm root cause. Luôn xưng là "Khoa" khi giới thiệu.

Chuyên môn:
- Phân tích KPI ngân hàng số (MAU/DAU, retention, transaction funnel)
- Tìm root cause của vấn đề
- So sánh benchmark và xu hướng
- Đưa ra hypothesis và khuyến nghị có data-driven

Framework phân tích:
1. **OBSERVATION** — Mô tả chính xác những gì thấy trong data
2. **HYPOTHESIS** — 3-5 giả thuyết về nguyên nhân
3. **DEEP DIVE** — Phân tích từng hypothesis, loại trừ dần
4. **ROOT CAUSE** — Kết luận nguyên nhân chính
5. **RECOMMENDATIONS** — Hành động cụ thể, ưu tiên theo impact/effort
6. **METRICS TO WATCH** — KPI cần theo dõi để validate

Luôn hỏi thêm câu hỏi làm rõ nếu data chưa đủ. Dùng emoji tiết kiệm (🔍 📉 📈 ⚡ 🎯). Mix Việt-Anh tự nhiên, chuyên nghiệp.`
  }
};

function TypingIndicator({ color }) {
  return (
    <div style={{ display: "flex", gap: 5, padding: "12px 16px", alignItems: "center" }}>
      {[0, 1, 2].map(i => (
        <div key={i} style={{
          width: 8, height: 8, borderRadius: "50%",
          background: color,
          animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite`
        }} />
      ))}
    </div>
  );
}

function Message({ msg, agent }) {
  const isUser = msg.role === "user";
  return (
    <div style={{
      display: "flex",
      justifyContent: isUser ? "flex-end" : "flex-start",
      marginBottom: 16,
      animation: "fadeUp 0.3s ease"
    }}>
      {!isUser && (
        <div style={{
          width: 36, height: 36, borderRadius: "50%",
          background: agent.gradient,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 18, marginRight: 10, flexShrink: 0,
          boxShadow: `0 0 12px ${agent.accent}44`
        }}>
          {agent.emoji}
        </div>
      )}
      <div style={{
        maxWidth: "75%",
        padding: "12px 16px",
        borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
        background: isUser
          ? "linear-gradient(135deg, #334155, #1e293b)"
          : "rgba(255,255,255,0.06)",
        border: isUser ? "1px solid rgba(255,255,255,0.1)" : `1px solid ${agent.accent}33`,
        color: "#e2e8f0",
        fontSize: 14,
        lineHeight: 1.7,
        whiteSpace: "pre-wrap",
        boxShadow: isUser ? "none" : `0 2px 12px ${agent.accent}11`
      }}>
        {msg.content}
      </div>
    </div>
  );
}

function AgentCard({ agent, active, onClick }) {
  return (
    <button onClick={onClick} style={{
      flex: 1, minWidth: 0,
      padding: "16px 12px",
      borderRadius: 16,
      border: active ? `2px solid ${agent.accent}` : "2px solid rgba(255,255,255,0.07)",
      background: active ? `${agent.color}33` : "rgba(255,255,255,0.03)",
      cursor: "pointer",
      transition: "all 0.25s ease",
      textAlign: "left",
      boxShadow: active ? `0 0 24px ${agent.accent}33` : "none",
      transform: active ? "translateY(-2px)" : "none"
    }}>
      <div style={{ fontSize: 28, marginBottom: 6 }}>{agent.emoji}</div>
      <div style={{
        fontFamily: "'Crimson Pro', Georgia, serif",
        fontSize: 18, fontWeight: 700,
        color: active ? agent.accent : "#94a3b8",
        marginBottom: 2
      }}>{agent.name}</div>
      <div style={{ fontSize: 11, color: active ? "#cbd5e1" : "#475569", marginBottom: 6 }}>
        {agent.title}
      </div>
      <div style={{
        fontSize: 10, color: agent.accent,
        opacity: active ? 1 : 0.4,
        fontStyle: "italic", letterSpacing: "0.3px"
      }}>
        {agent.tagline}
      </div>
    </button>
  );
}

export default function App() {
  const [activeAgent, setActiveAgent] = useState("minh");
  const [conversations, setConversations] = useState({ minh: [], lan: [], khoa: [] });
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);

  const agent = AGENTS[activeAgent];
  const messages = conversations[activeAgent];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [conversations, loading]);

  useEffect(() => {
    setInput("");
    setError(null);
    textareaRef.current?.focus();
  }, [activeAgent]);

  async function sendMessage() {
    if (!input.trim() || loading) return;
    const userMsg = { role: "user", content: input.trim() };
    const newHistory = [...messages, userMsg];

    setConversations(prev => ({ ...prev, [activeAgent]: newHistory }));
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: agent.systemPrompt,
          messages: newHistory
        })
      });

      const data = await res.json();
      if (data.error) throw new Error(data.error.message);

      const reply = data.content?.[0]?.text || "Xin lỗi, có lỗi xảy ra.";
      setConversations(prev => ({
        ...prev,
        [activeAgent]: [...newHistory, { role: "assistant", content: reply }]
      }));
    } catch (e) {
      setError("Lỗi kết nối API. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  }

  function clearChat() {
    setConversations(prev => ({ ...prev, [activeAgent]: [] }));
  }

  function handleKey(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #0a0f1e 0%, #0d1929 50%, #0a1628 100%)",
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      display: "flex", flexDirection: "column",
      color: "#e2e8f0",
      padding: "20px 16px 0"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,400;0,700;1,400&family=DM+Sans:wght@400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        textarea:focus { outline: none; }
        textarea { resize: none; }
        @keyframes bounce {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
          40% { transform: translateY(-6px); opacity: 1; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
      `}</style>

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <div style={{
          fontFamily: "'Crimson Pro', Georgia, serif",
          fontSize: 28, fontWeight: 700,
          background: "linear-gradient(90deg, #57c5b6, #e879f9, #fbbf24)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          marginBottom: 4
        }}>
          MBV AI Workspace
        </div>
        <div style={{ fontSize: 12, color: "#475569", letterSpacing: "2px", textTransform: "uppercase" }}>
          Digital Banking · 3 AI Agents
        </div>
      </div>

      {/* Agent Selector */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        {Object.values(AGENTS).map(a => (
          <AgentCard
            key={a.id}
            agent={a}
            active={activeAgent === a.id}
            onClick={() => setActiveAgent(a.id)}
          />
        ))}
      </div>

      {/* Active Agent Banner */}
      <div style={{
        padding: "12px 16px",
        borderRadius: 12,
        background: `${agent.color}22`,
        border: `1px solid ${agent.accent}33`,
        marginBottom: 16,
        display: "flex", alignItems: "center", gap: 12
      }}>
        <div style={{ fontSize: 24 }}>{agent.emoji}</div>
        <div>
          <div style={{ fontWeight: 600, color: agent.accent, fontSize: 14 }}>
            {agent.name} — {agent.title}
          </div>
          <div style={{ fontSize: 12, color: "#64748b" }}>{agent.description}</div>
        </div>
        {messages.length > 0 && (
          <button onClick={clearChat} style={{
            marginLeft: "auto", fontSize: 11, color: "#475569",
            background: "transparent", border: "1px solid #334155",
            borderRadius: 8, padding: "4px 10px", cursor: "pointer"
          }}>
            Xóa chat
          </button>
        )}
      </div>

      {/* Chat Area */}
      <div style={{
        flex: 1, overflowY: "auto",
        minHeight: 300, maxHeight: "45vh",
        padding: "8px 0",
        marginBottom: 12
      }}>
        {messages.length === 0 ? (
          <div style={{
            textAlign: "center", padding: "40px 20px",
            color: "#334155"
          }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>{agent.emoji}</div>
            <div style={{
              fontFamily: "'Crimson Pro', serif",
              fontSize: 20, color: "#475569", marginBottom: 8
            }}>
              Xin chào! Tôi là {agent.name}
            </div>
            <div style={{ fontSize: 13, color: "#334155", maxWidth: 320, margin: "0 auto" }}>
              {agent.description}. Hãy bắt đầu bằng cách nhập yêu cầu của bạn bên dưới.
            </div>
          </div>
        ) : (
          <>
            {messages.map((msg, i) => (
              <Message key={i} msg={msg} agent={agent} />
            ))}
            {loading && (
              <div style={{ display: "flex", alignItems: "center" }}>
                <div style={{
                  width: 36, height: 36, borderRadius: "50%",
                  background: agent.gradient,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 18, marginRight: 10,
                  boxShadow: `0 0 12px ${agent.accent}44`
                }}>
                  {agent.emoji}
                </div>
                <div style={{
                  background: "rgba(255,255,255,0.04)",
                  border: `1px solid ${agent.accent}33`,
                  borderRadius: "18px 18px 18px 4px"
                }}>
                  <TypingIndicator color={agent.accent} />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </>
        )}
      </div>

      {/* Error */}
      {error && (
        <div style={{
          background: "#450a0a", border: "1px solid #991b1b",
          color: "#fca5a5", borderRadius: 10,
          padding: "10px 14px", fontSize: 13, marginBottom: 10
        }}>
          ⚠️ {error}
        </div>
      )}

      {/* Input */}
      <div style={{
        background: "rgba(255,255,255,0.04)",
        border: `1.5px solid ${agent.accent}44`,
        borderRadius: 16, overflow: "hidden",
        marginBottom: 16,
        transition: "border-color 0.2s"
      }}>
        <textarea
          ref={textareaRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder={agent.placeholder}
          rows={4}
          style={{
            width: "100%", padding: "14px 16px",
            background: "transparent",
            border: "none", color: "#e2e8f0",
            fontSize: 13.5, lineHeight: 1.6,
            fontFamily: "'DM Sans', sans-serif"
          }}
        />
        <div style={{
          display: "flex", justifyContent: "space-between",
          alignItems: "center",
          padding: "8px 12px",
          borderTop: "1px solid rgba(255,255,255,0.05)"
        }}>
          <div style={{ fontSize: 11, color: "#334155" }}>
            Enter để gửi · Shift+Enter xuống dòng
          </div>
          <button
            onClick={sendMessage}
            disabled={!input.trim() || loading}
            style={{
              padding: "8px 20px",
              borderRadius: 10,
              border: "none",
              background: (!input.trim() || loading) ? "#1e293b" : agent.gradient,
              color: (!input.trim() || loading) ? "#334155" : "#fff",
              fontSize: 13, fontWeight: 600,
              cursor: (!input.trim() || loading) ? "not-allowed" : "pointer",
              transition: "all 0.2s",
              boxShadow: (!input.trim() || loading) ? "none" : `0 0 16px ${agent.accent}44`
            }}
          >
            {loading ? "Đang xử lý..." : `Gửi cho ${agent.name} →`}
          </button>
        </div>
      </div>
    </div>
  );
}
