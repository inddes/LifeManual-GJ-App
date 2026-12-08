import { useEffect, useRef, useState } from 'react';
import {
  MessageSquare,
  X,
  Send,
  AlertCircle,
  Lock,
} from 'lucide-react';
import { useVapiChat, type ChatMessage } from '../hooks/useVapiChat';

const PLACEHOLDER_VALUES = ['your-vapi-public-key-here', 'your-vapi-assistant-id-here'];

// PHASE 1 SECURITY LOCKDOWN: the voice assistant is temporarily disabled and
// text chat is administrator-only (enforced server-side). To restore the
// previous hybrid chat+voice widget, revert this file from version history.
const CHAT_RESTRICTED = true;

const WELCOME_MESSAGE =
  'Hello and welcome to LifeManual. I\u2019m your AI companion. How can I help you today?';

const RESTRICTED_NOTICE =
  'The AI companion is temporarily available to administrators only while we improve security. Spiritual journeys, meditation and all other resources remain fully available.';

export const VapiAIWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');

  const textChat = useVapiChat();

  if (CHAT_RESTRICTED) {
    return (
      <>
        {isOpen && <RestrictedPanel onClose={() => setIsOpen(false)} />}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close LifeManual AI notice' : 'About LifeManual AI'}
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-spiritual-brown text-spiritual-lightGold px-5 py-3 shadow-lg hover:bg-spiritual-darkBrown transition-all duration-300 hover:scale-105"
        >
          <Lock className="w-5 h-5 text-spiritual-gold" />
          <span className="text-sm font-body font-semibold">LifeManual AI</span>
        </button>
      </>
    );
  }

  return (
    <>
      {isOpen && (
        <ChatPanel chat={textChat} chatInput={chatInput} onChatInputChange={setChatInput} onClose={() => setIsOpen(false)} />
      )}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close LifeManual AI' : 'Open LifeManual AI'}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-spiritual-brown text-spiritual-lightGold px-5 py-3 shadow-lg hover:bg-spiritual-darkBrown transition-all duration-300 hover:scale-105"
      >
        {isOpen ? (
          <X className="w-5 h-5" />
        ) : (
          <>
            <MessageSquare className="w-5 h-5 text-spiritual-gold" />
            <span className="text-sm font-body font-semibold">LifeManual AI</span>
          </>
        )}
      </button>
    </>
  );
};

const RestrictedPanel: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <div className="fixed bottom-20 right-5 z-50 w-[calc(100vw-2.5rem)] max-w-sm bg-spiritual-cream rounded-2xl border border-spiritual-gold/30 shadow-2xl overflow-hidden animate-slide-up">
    <div className="flex items-center justify-between px-5 py-4 bg-spiritual-brown">
      <div className="flex items-center gap-2">
        <span className="w-8 h-8 rounded-full bg-spiritual-gold/20 flex items-center justify-center">
          <Lock className="w-4 h-4 text-spiritual-gold" />
        </span>
        <h3 className="text-base font-heading font-bold text-spiritual-lightGold">
          LifeManual AI
        </h3>
      </div>
      <button
        onClick={onClose}
        aria-label="Close"
        className="text-spiritual-lightGold/60 hover:text-spiritual-lightGold transition-colors"
      >
        <X className="w-5 h-5" />
      </button>
    </div>
    <div className="px-5 py-6">
      <div className="flex items-start gap-3 rounded-xl border border-spiritual-gold/30 bg-white p-4">
        <AlertCircle className="w-5 h-5 text-spiritual-brown/60 flex-shrink-0 mt-0.5" />
        <p className="text-sm leading-relaxed text-spiritual-brown">{RESTRICTED_NOTICE}</p>
      </div>
    </div>
  </div>
);

const ChatPanel: React.FC<{
  chat: ReturnType<typeof useVapiChat>;
  chatInput: string;
  onChatInputChange: (value: string) => void;
  onClose: () => void;
}> = ({ chat, chatInput, onChatInputChange, onClose }) => {
  const messagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [chat.messages]);

  return (
    <div className="fixed bottom-20 right-5 z-50 w-[calc(100vw-2.5rem)] max-w-sm bg-spiritual-cream rounded-2xl border border-spiritual-gold/30 shadow-2xl overflow-hidden flex flex-col animate-slide-up">
      <div className="flex items-center justify-between px-5 py-4 bg-spiritual-brown">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-spiritual-gold/20 flex items-center justify-center">
            <MessageSquare className="w-4 h-4 text-spiritual-gold" />
          </span>
          <h3 className="text-base font-heading font-bold text-spiritual-lightGold">
            LifeManual AI
          </h3>
        </div>
        <button
          onClick={onClose}
          aria-label="Close"
          className="text-spiritual-lightGold/60 hover:text-spiritual-lightGold transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      <div className="flex flex-col h-[400px]">
        <div ref={messagesRef} className="flex-grow overflow-y-auto px-4 py-4 space-y-3">
          {chat.messages.length === 0 || chat.messages.every((m) => m.id === 'welcome') ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-8">
              <p className="text-sm text-spiritual-brown/50 max-w-[16rem] leading-relaxed">
                {WELCOME_MESSAGE}
              </p>
            </div>
          ) : (
            chat.messages.map((msg, idx) => (
              <ChatBubble key={msg.id || idx} message={msg} />
            ))
          )}
          {chat.isStreaming && (
            <div className="flex justify-start">
              <div className="bg-white border border-spiritual-gold/30 rounded-2xl rounded-tl-sm px-4 py-2.5">
                <div className="flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-spiritual-gold/40 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 rounded-full bg-spiritual-gold/40 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 rounded-full bg-spiritual-gold/40 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
          {chat.error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs leading-relaxed text-red-600">
              {chat.error}
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 px-4 py-3 border-t border-spiritual-gold/20 bg-spiritual-cream">
          <input
            type="text"
            value={chatInput}
            onChange={(e) => onChatInputChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                if (chatInput.trim()) {
                  void chat.sendMessage(chatInput.trim());
                  onChatInputChange('');
                }
              }
            }}
            placeholder="Type your message..."
            className="flex-grow bg-white border border-spiritual-gold/30 rounded-full px-4 py-2.5 text-sm text-spiritual-brown placeholder:text-spiritual-brown/40 focus:outline-none focus:border-spiritual-gold focus:ring-1 focus:ring-spiritual-gold/30 transition-colors"
          />
          <button
            onClick={() => {
              if (chatInput.trim()) {
                void chat.sendMessage(chatInput.trim());
                onChatInputChange('');
              }
            }}
            disabled={!chatInput.trim() || chat.isStreaming}
            aria-label="Send message"
            className="flex-shrink-0 w-10 h-10 rounded-full bg-spiritual-gold text-spiritual-darkBrown flex items-center justify-center hover:bg-spiritual-saffron transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

const ChatBubble: React.FC<{ message: ChatMessage }> = ({ message }) => {
  const isUser = message.role === 'user';
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
          isUser
            ? 'bg-spiritual-gold text-spiritual-darkBrown rounded-tr-sm'
            : 'bg-white border border-spiritual-gold/30 text-spiritual-brown rounded-tl-sm'
        }`}
      >
        <p className="whitespace-pre-wrap break-words">{message.content}</p>
      </div>
    </div>
  );
};
