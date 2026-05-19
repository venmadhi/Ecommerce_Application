import React, { useState, useRef, useEffect } from 'react';
import { useRole } from '../context/RoleContext';
import { PRODUCTS, ORDERS, SALES_DATA } from '../data/mockData';
import AccessDenied from '../components/shared/AccessDenied';
import './AIAssistant.css';

interface Message { role: 'user' | 'ai'; text: string; ts: string; }

const now = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

const getAIResponse = (input: string): string => {
  const q = input.toLowerCase();

  if (q.includes('revenue') || q.includes('sales') || q.includes('earning')) {
    const total = SALES_DATA.reduce((s, m) => s + m.revenue, 0);
    const best  = SALES_DATA.reduce((a, b) => (b.revenue > a.revenue ? b : a));
    return `📊 Total revenue over the last 6 months is **$${total.toLocaleString()}**. Best month was **${best.month}** with $${best.revenue.toLocaleString()}. Monthly average: $${Math.round(total / SALES_DATA.length).toLocaleString()}.`;
  }
  if (q.includes('order') || q.includes('orders')) {
    const counts = { pending: 0, processing: 0, shipped: 0, delivered: 0, cancelled: 0 };
    ORDERS.forEach((o) => {
      if (counts[o.status] !== undefined) {
        counts[o.status]++;
      }
    });
    return `📋 Current order breakdown:\n• **Pending:** ${counts.pending}\n• **Processing:** ${counts.processing}\n• **Shipped:** ${counts.shipped}\n• **Delivered:** ${counts.delivered}\n• **Cancelled:** ${counts.cancelled}\n\nTotal revenue from all orders: $${ORDERS.reduce((s, o) => s + o.total, 0).toLocaleString()}.`;
  }
  if (q.includes('stock') || q.includes('inventory') || q.includes('low')) {
    const low = PRODUCTS.filter((p) => p.stock <= p.lowStock);
    if (low.length === 0) return '✅ All products are well-stocked! No low-stock alerts at this time.';
    return `⚠️ **${low.length} product(s) are low on stock:**\n${low.map((p) => `• ${p.emoji} ${p.name}: **${p.stock} units left**`).join('\n')}\n\nI recommend restocking these soon.`;
  }
  if (q.includes('best') || q.includes('top') || q.includes('popular')) {
    const sorted = [...PRODUCTS].sort((a, b) => b.price * (50 - b.stock) - a.price * (50 - a.stock));
    return `🏆 **Top performing products:**\n1. ${sorted[0].emoji} ${sorted[0].name} — $${sorted[0].price}\n2. ${sorted[1].emoji} ${sorted[1].name} — $${sorted[1].price}\n3. ${sorted[2].emoji} ${sorted[2].name} — $${sorted[2].price}\n\nBased on price and sales velocity.`;
  }
  if (q.includes('product') || q.includes('item') || q.includes('catalog')) {
    return `🏪 **Catalog overview:**\n• **Total products:** ${PRODUCTS.length}\n• **Categories:** ${[...new Set(PRODUCTS.map((p) => p.category))].join(', ')}\n• **Price range:** $${Math.min(...PRODUCTS.map((p) => p.price))} – $${Math.max(...PRODUCTS.map((p) => p.price))}\n• **Most expensive:** ${PRODUCTS.reduce((a, b) => (b.price > a.price ? b : a)).emoji} ${PRODUCTS.reduce((a, b) => (b.price > a.price ? b : a)).name} ($${Math.max(...PRODUCTS.map((p) => p.price))})`;
  }
  if (q.includes('customer') || q.includes('user')) {
    return `👥 **Customer insights:**\nYou have 6 registered users. Most active customer is **Alice Johnson** with 12 orders ($1,840 spent). 4 customers are active this month. Consider a loyalty campaign for top buyers!`;
  }
  if (q.includes('recommend') || q.includes('suggest') || q.includes('advice')) {
    const lowStock = PRODUCTS.filter((p) => p.stock <= p.lowStock);
    return `💡 **My recommendations:**\n1. Restock ${lowStock.map((p) => p.name).join(', ')} — they're running low.\n2. May revenue ($18,300) is your best month — consider running a June promotion.\n3. The Designer Watch has high value-per-unit, great for featured placement.\n4. 1 pending order needs attention — check the Orders page.`;
  }
  if (q.includes('hello') || q.includes('hi') || q.includes('hey')) {
    return `👋 Hello! I'm your **LUXEMART AI Assistant**. I have full context on your store's inventory, orders, and sales data.\n\nTry asking me:\n• "What's our revenue this month?"\n• "Which products are low on stock?"\n• "Show me order status breakdown"\n• "What should I restock?"`;
  }

  return `🤖 I can help with questions about your **inventory**, **orders**, **sales**, and **customers**. Try:\n• "Show revenue breakdown"\n• "Which items are low stock?"\n• "What are our top products?"\n• "Give me recommendations"`;
};

const SUGGESTIONS = [
  'What are our total sales?',
  'Which products are low on stock?',
  'Show order status breakdown',
  'What should I restock?',
  'Who are our top customers?',
];

const AIAssistant: React.FC = () => {
  const { can } = useRole();
  if (!can('ai')) return <AccessDenied path="/ai" />;

  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'ai',
      text: `👋 Hi! I'm your **LUXEMART AI Assistant**, pre-loaded with your store context — inventory, orders, and sales data.\n\nAsk me anything about your store!`,
      ts: now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const send = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { role: 'user', text: text.trim(), ts: now() };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    await new Promise((r) => setTimeout(r, 700 + Math.random() * 600));
    const aiText = getAIResponse(text);
    setTyping(false);
    setMessages((prev) => [...prev, { role: 'ai', text: aiText, ts: now() }]);
  };

  const renderText = (text: string) =>
    text.split('\n').map((line, i) => {
      const parts = line.split(/\*\*(.*?)\*\*/g);
      return (
        <p key={i} style={{ margin: '0.1rem 0' }}>
          {parts.map((part, j) =>
            j % 2 === 1 ? <strong key={j}>{part}</strong> : part
          )}
        </p>
      );
    });

  return (
    <div className="ai-page animate-in">
      <div className="page-header">
        <h1 className="page-title">🤖 AI Assistant</h1>
        <p className="page-sub">Powered by store context — ask about inventory, orders, and sales</p>
      </div>

      <div className="ai-layout">
        <div className="ai-chat card">
          {/* Messages */}
          <div className="ai-messages">
            {messages.map((m, i) => (
              <div key={i} className={`ai-msg ai-msg-${m.role}`}>
                <div className={`ai-bubble ai-bubble-${m.role}`}>
                  {renderText(m.text)}
                </div>
                <span className="ai-ts">{m.ts}</span>
              </div>
            ))}
            {typing && (
              <div className="ai-msg ai-msg-ai">
                <div className="ai-bubble ai-bubble-ai ai-typing">
                  <span /><span /><span />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="ai-input-row">
            <input
              className="input ai-input"
              placeholder="Ask about your store…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send(input)}
              disabled={typing}
            />
            <button className="btn btn-primary" onClick={() => send(input)} disabled={typing || !input.trim()}>
              Send ➤
            </button>
          </div>
        </div>

        {/* Sidebar: suggestions */}
        <div className="ai-sidebar">
          <div className="card">
            <h3 className="ai-sidebar-title">💡 Suggested Questions</h3>
            <div className="ai-suggestions">
              {SUGGESTIONS.map((s) => (
                <button key={s} className="suggestion-btn" onClick={() => send(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="card ai-context-card">
            <h3 className="ai-sidebar-title">📦 Store Context</h3>
            <div className="context-rows">
              <div className="ctx-row"><span>Products</span><strong>{PRODUCTS.length}</strong></div>
              <div className="ctx-row"><span>Orders</span><strong>{ORDERS.length}</strong></div>
              <div className="ctx-row"><span>Revenue</span><strong>${SALES_DATA.reduce((s,m)=>s+m.revenue,0).toLocaleString()}</strong></div>
              <div className="ctx-row"><span>Low Stock</span><strong style={{color:'#f87171'}}>{PRODUCTS.filter(p=>p.stock<=p.lowStock).length}</strong></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
