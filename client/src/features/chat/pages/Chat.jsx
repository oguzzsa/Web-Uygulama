import { useState, useEffect, useRef, useCallback } from "react";
import { authHelpers } from "../../../services/api";

const getToken = () => authHelpers.getToken();
const getUser = () => authHelpers.getUser();

export default function SocialChat() {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showMobileChat, setShowMobileChat] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isFirstVisit, setIsFirstVisit] = useState(false);
  const [pollInterval, setPollInterval] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const user = getUser();
    setCurrentUser(user);
    const hasVisitedChat = localStorage.getItem('drvx_visited_chat');
    if (!hasVisitedChat && user) {
      setIsFirstVisit(true);
      localStorage.setItem('drvx_visited_chat', 'true');
    }
  }, []);

  // Status updates skipped for local server (404 fix)
  useEffect(() => {}, [currentUser]);

  const fetchUsers = useCallback(async () => {
    const token = getToken();
    if (!token || !currentUser) return;

    try {
      const usersRes = await fetch(`/api/chat/users`, {
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}` 
        }
      });
      const usersData = await usersRes.json();
      
      if (usersData.success) {
        const usersWithLastMessage = await Promise.all(
          usersData.data.map(async (user) => {
            try {
              const msgRes = await fetch(`/api/chat/messages/${user.id}`, {
                headers: { 
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${token}` 
                }
              });
              const msgData = await msgRes.json();
              const lastMsg = msgData.data && msgData.data.length > 0 
                ? msgData.data[msgData.data.length - 1] 
                : null;
              return { ...user, lastMessage: lastMsg };
            } catch (e) {
              return { ...user, lastMessage: null };
            }
          })
        );
        setUsers(usersWithLastMessage);
      }
    } catch (err) {
      console.error("Kullanıcılar yüklenemedi:", err);
    }
  }, [currentUser]);

  // Initial load + polling
  useEffect(() => {
    fetchUsers();
    const interval = setInterval(fetchUsers, 30000); // 30s poll
    setPollInterval(interval);
    return () => clearInterval(interval);
  }, [fetchUsers]);

  useEffect(() => {
    const fetchMessages = async () => {
      if (!selectedUser || !currentUser) return;

      const token = getToken();
      try {
        const res = await fetch(`/api/chat/messages/${selectedUser.id}`, {
          headers: { 
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}` 
          }
        });
        const data = await res.json();
        if (data.success) {
          const formattedMessages = data.data.map(msg => ({
            id: msg.id,
            senderId: msg.from,
            receiverId: msg.to,
            text: msg.content,
            time: msg.timestamp
          }));
          setMessages(formattedMessages);
        }
      } catch (err) {
        console.error("Mesaj çekme hatası:", err);
      }
    };

    fetchMessages();
  }, [selectedUser, currentUser]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedUser || !currentUser) return;

    const token = getToken();
    try {
      const res = await fetch(`/api/chat/messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          to: selectedUser.id,
          content: newMessage
        })
      });
      const data = await res.json();
      
      if (data.success) {
        const newMsg = {
          id: data.data.id,
          senderId: data.data.from,
          receiverId: data.data.to,
          text: data.data.content,
          time: data.data.timestamp
        };
        setMessages(prev => [...prev, newMsg]);
        
        setNewMessage("");
        // Refresh users after sending (status update)
        fetchUsers();
      }
    } catch (err) {
      console.error("Mesaj gönderme hatası:", err);
    }
  };

  // Window focus/blur status updates
  useEffect(() => {
    const handleFocus = () => {
      fetchUsers(); // Refresh status list only
    };

    const handleBlur = () => {
      // Offline update skipped
    };

    window.addEventListener('focus', handleFocus);
    window.addEventListener('blur', handleBlur);
    
    return () => {
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('blur', handleBlur);
    };
  }, [fetchUsers]);

  const handleUserSelect = (user) => {
    setSelectedUser(user);
    setShowMobileChat(true);
  };

  const formatTime = (date) => {
    const d = new Date(date);
    const now = new Date();
    const diff = now - d;
    
    if (diff < 60000) return "Şimdi";
    if (diff < 3600000) return `${Math.floor(diff / 60000)} dk`;
    if (diff < 86400000) return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    return d.toLocaleDateString([], { day: 'numeric', month: 'short' });
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center pt-24">
        <div className="text-center p-8">
          <div className="text-6xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold text-white mb-2">Giriş Yapın</h2>
          <p className="text-slate-400 mb-4">
            Mesajlaşma özelliğini kullanmak için giriş yapmalısınız.
          </p>
          <a 
            href="/login" 
            className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            Giriş Yap
          </a>
        </div>
      </div>
    );
  }

  // Loading removed - instant load

  const filteredUsers = users.filter(user => 
    user.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.username?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const showWelcome = isFirstVisit && messages.length === 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex pt-24">
      <div className={`w-full md:w-80 bg-white/10 backdrop-blur-lg flex flex-col transition-all duration-300 border-r border-white/10 ${
        showMobileChat ? "hidden md:flex absolute md:relative inset-0 z-10" : "flex"
      }`}>
        <div className="p-4 border-b border-white/10">
          <h2 className="text-xl font-bold text-white mb-3">💬 Mesajlar</h2>
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Kullanıcı ara..."
              className="w-full px-4 py-2 pl-10 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-slate-400"
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredUsers.length === 0 ? (
            <div className="p-4 text-center text-slate-400">
              <p>Henüz başka kullanıcı yok.</p>
              <p className="text-sm mt-2">Siteye kayıt olarak sohbete başlayabilirsin!</p>
            </div>
          ) : (
            filteredUsers.map(user => (
              <div
                key={user.id}
                onClick={() => handleUserSelect(user)}
                className={`p-3 flex items-center gap-3 cursor-pointer hover:bg-white/10 transition ${
                  selectedUser?.id === user.id ? "bg-indigo-500/30" : ""
                }`}
              >
                <div className="relative">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-12 h-12 rounded-full border-2 border-white/20"
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${user.name || user.username}&background=6366f1&color=fff`;
                    }}
                  />
                  <span className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-slate-800 ${
                    user.status === "online" ? "bg-green-500" : "bg-gray-400"
                  }`}></span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-white truncate">{user.name || user.username}</h3>
                  </div>
                  <p className="text-sm text-slate-400 truncate">
                    {user.lastMessage ? user.lastMessage.content : "Henüz mesaj yok"}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {showMobileChat && selectedUser ? (
        <div className="flex-1 flex flex-col bg-white/5">
          <div className="p-4 border-b border-white/10 flex items-center gap-3">
            <button
              onClick={() => setShowMobileChat(false)}
              className="md:hidden p-2 hover:bg-white/10 rounded-lg text-white"
            >
              ←
            </button>
            <div className="relative">
              <img
                src={selectedUser.avatar}
                alt={selectedUser.name}
                className="w-10 h-10 rounded-full"
                onError={(e) => {
                  e.target.src = `https://ui-avatars.com/api/?name=${selectedUser.name || selectedUser.username}&background=6366f1&color=fff`;
                }}
              />
              <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-slate-800 ${
                selectedUser.status === "online" ? "bg-green-500" : "bg-gray-400"
              }`}></span>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-white">{selectedUser.name || selectedUser.username}</h3>
              <p className="text-xs text-slate-400">
                {selectedUser.status === "online" ? "Çevrimiçi" : "Çevrimdışı"}
              </p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {showWelcome && (
              <div className="flex justify-start">
                <div className="max-w-[70%] px-4 py-2 rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-bl-sm">
                  <p className="text-xs font-bold text-green-200 mb-1">👤 DRVX Team</p>
                  <p className="text-sm">👋 Hoşgeldin! DRVX ailesine katıldığın için çok mutluyuz. Burada düşüncelerini paylaşabilir, toplulukla sohbet edebilirsin.</p>
                </div>
              </div>
            )}
            
            {messages.length === 0 && !showWelcome ? (
              <div className="text-center text-slate-400 py-8">
                <p>Henüz mesaj yok.</p>
                <p className="text-sm">İlk mesajı sen gönder!</p>
              </div>
            ) : (
              messages.map((msg, idx) => (
                <div
                  key={msg.id || idx}
                  className={`flex ${msg.senderId === currentUser.id ? "justify-end" : "justify-start"}`}
                >
                  <div className={`max-w-[70%] px-4 py-2 rounded-2xl ${
                    msg.senderId === currentUser.id
                      ? "bg-indigo-600 text-white rounded-br-sm"
                      : "bg-white/10 text-white rounded-bl-sm"
                  }`}>
                    <p className="text-sm">{msg.text}</p>
                    <span className={`text-xs flex items-center gap-1 ${
                      msg.senderId === currentUser.id ? "text-indigo-200" : "text-slate-400"
                    }`}>
                      {formatTime(msg.time)}
                      {msg.senderId === currentUser.id && msg.read && " ✓✓"}
                    </span>
                  </div>
                </div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t border-white/10">
            <div className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-2">
              <input
                type="text"
                value={newMessage}
                onChange={e => setNewMessage(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleSendMessage()}
                placeholder="Mesaj yaz..."
                className="flex-1 bg-transparent text-white focus:outline-none text-sm placeholder-slate-400"
              />
              <button
                onClick={handleSendMessage}
                disabled={!newMessage.trim()}
                className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center disabled:opacity-50 hover:bg-indigo-700 transition"
              >
                ➤
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="hidden md:flex flex-1 items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">💬</div>
            <h3 className="text-xl font-bold text-white mb-2">Mesajlaşmaya Başla</h3>
            <p className="text-slate-400">Soldan bir kullanıcı seçerek sohbete başla</p>
          </div>
        </div>
      )}
    </div>
  );
}
