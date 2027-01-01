import {
  AlertTriangle,
  FileText,
  Mic,
  Send,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { SUGGESTED_QUESTIONS } from '../data/schemesData.js';

const FAMILY_CHIPS = [
  { id: 'Self', labelEn: 'Self', labelHi: 'स्वयं' },
  { id: 'Mom', labelEn: 'Mom', labelHi: 'माताजी' },
  { id: 'Dad', labelEn: 'Dad', labelHi: 'पिताजी' },
  { id: 'Grandparents', labelEn: 'Grandparents', labelHi: 'दादा-दादी' },
];

function buildMockReply(questionText, selectedMember, language) {
  const lower = questionText.toLowerCase();
  const isHi = language === 'hi' || /[\u0900-\u097F]/.test(questionText);

  if (
    lower.includes('secret') ||
    lower.includes('unverified') ||
    lower.includes('गुप्त') ||
    lower.includes('2027')
  ) {
    return {
      type: 'abstention',
      title: isHi ? 'जानकारी उपलब्ध नहीं है (I don’t know)' : "I don't know / Verified info unavailable",
      body: isHi
        ? 'उपलब्ध आधिकारिक सरकारी दस्तावेज़ों में ऐसी किसी योजना का सत्यापित प्रमाण नहीं मिला। कृपया केवल आधिकारिक सरकारी पोर्टल से पुष्टि करें।'
        : 'I could not find verified evidence for this scheme in the approved official documents. Please verify directly on official government portals.',
    };
  }

  if (lower.includes('ayushman') || lower.includes('आयुष्मान') || lower.includes('health')) {
    return {
      type: 'grounded',
      schemeName: isHi
        ? 'आयुष्मान भारत — प्रधानमंत्री जन आरोग्य योजना (DEMO)'
        : 'Ayushman Bharat — PM-JAY (DEMO)',
      eligibility: isHi
        ? `${selectedMember} के लिए परिवार की पात्रता SECC / राशन कार्ड डेटा और वरिष्ठ नागरिकों (70+ वर्ष) के विशेष प्रावधान पर आधारित है।`
        : `Eligibility for ${selectedMember} is based on SECC / Ration Card criteria and special senior citizen (70+) coverage rules.`,
      benefits: isHi
        ? 'सूचीबद्ध अस्पतालों में प्रति वर्ष ₹5 लाख तक का कैशलेस उपचार।'
        : 'Up to ₹5 lakh per year cashless hospitalization cover at empanelled hospitals.',
      documents: isHi
        ? 'आधार कार्ड, राशन कार्ड / PMJAY पत्र, मोबाइल नंबर।'
        : 'Aadhaar Card, Ration Card / PMJAY ID, linked mobile number.',
      source: '📄 Official PDF Source (Page 4)',
    };
  }

  if (lower.includes('kisan') || lower.includes('किसान')) {
    return {
      type: 'grounded',
      schemeName: isHi ? 'पीएम किसान सम्मान निधि (DEMO)' : 'PM-KISAN Samman Nidhi (DEMO)',
      eligibility: isHi
        ? 'कृषि भूमि रखने वाले पात्र किसान परिवार।'
        : 'Eligible landholding farmer families as per state land records.',
      benefits: isHi
        ? 'प्रति वर्ष ₹6,000 तीन समान किस्तों में सीधे बैंक खाते में।'
        : '₹6,000 per year in three equal installments directly to the bank account.',
      documents: isHi
        ? 'आधार कार्ड, भूमि स्वामित्व कागज़ात (खतौनी), बैंक पासबुक।'
        : 'Aadhaar Card, Land ownership record, Bank passbook.',
      source: '📄 Official PDF Source (Page 3)',
    };
  }

  // Default: Old Age Pension / general grounded sample
  return {
    type: 'grounded',
    schemeName: isHi
      ? 'इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन योजना (DEMO)'
      : 'Indira Gandhi National Old Age Pension (DEMO)',
    eligibility: isHi
      ? `${selectedMember} के लिए: आयु 60 वर्ष या उससे अधिक और राज्य के BPL/आय मानदंड के अंतर्गत।`
      : `For ${selectedMember}: Age 60 years or above and meeting state BPL/income thresholds.`,
    benefits: isHi
      ? 'पात्र वरिष्ठ नागरिकों को राज्य व केंद्र के अनुसार मासिक पेंशन सीधे बैंक खाते में।'
      : 'Monthly pension credited directly to the beneficiary bank account as per Central/State norms.',
    documents: isHi
      ? 'आधार कार्ड, आयु प्रमाण पत्र, आय/BPL प्रमाण पत्र, बैंक खाता विवरण।'
      : 'Aadhaar Card, Age proof, Income/BPL certificate, Bank account passbook.',
    source: '📄 Official PDF Source (Page 2)',
  };
}

export function AiAssistantDrawer({ isOpen, onOpen, onClose, initialQuery = '' }) {
  const { language, t } = useLanguage();
  const isHi = language === 'hi';

  const [selectedMember, setSelectedMember] = useState('Grandparents');
  const [input, setInput] = useState(initialQuery);
  const [isRecording, setIsRecording] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      reply: {
        type: 'grounded',
        schemeName: isHi ? 'योजना सहायक (AI Demo)' : 'YojanaSahayak AI (Demo)',
        eligibility: isHi
          ? 'नीचे दिए गए किसी भी प्रश्न पर क्लिक करें या अपना सवाल लिखें/बोलें।'
          : 'Tap any suggested question below or type/speak your own query in Hindi or English.',
        benefits: isHi
          ? 'हर उत्तर में पात्रता, लाभ, दस्तावेज़ और आधिकारिक PDF पेज का संदर्भ दिखता है।'
          : 'Every answer shows Eligibility, Benefits, Documents, and an Official PDF Source badge.',
        documents: isHi
          ? 'सत्यापित जानकारी न होने पर सहायक स्पष्ट रूप से "जानकारी उपलब्ध नहीं है" कहेगा।'
          : 'When verified evidence is missing, the assistant clearly abstains with "I don’t know".',
        source: '📄 Official PDF Source (Page 1)',
      },
    },
  ]);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const assistantMsg = {
      id: `a-${Date.now() + 1}`,
      role: 'assistant',
      reply: buildMockReply(trimmed, selectedMember, language),
    };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    setInput('');
  };

  const handleVoiceToggle = () => {
    if (isRecording) {
      setIsRecording(false);
      setInput(
        isHi
          ? 'क्या मेरे दादाजी को वृद्धावस्था पेंशन मिल सकती है?'
          : 'Can my grandfather get Old Age Pension?'
      );
    } else {
      setIsRecording(true);
    }
  };

  const speakText = (text) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = /[\u0900-\u097F]/.test(text) ? 'hi-IN' : 'en-IN';
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <>
      {/* Floating Green Pill Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={onOpen}
          className="fixed bottom-5 right-5 z-40 inline-flex min-h-[54px] items-center gap-2.5 rounded-full bg-[#16A34A] px-6 py-3 text-base font-bold text-white shadow-lg hover:bg-[#15803D] focus:outline-none focus:ring-4 focus:ring-[#16A34A]/40 transition-all"
        >
          <Sparkles className="h-5 w-5" aria-hidden="true" />
          <span>{t.askAiBtn}</span>
        </button>
      )}

      {/* Slide-Over Chat Drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-label="Yojana AI Assistant"
        >
          <div className="hc-surface flex h-full w-full max-w-lg flex-col border-l border-[#E2E8F0] bg-[#F8FAFC] shadow-2xl">
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#1E3A8A] px-5 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-5 w-5 text-emerald-300" />
                <div>
                  <h2 className="text-lg font-bold leading-tight">
                    {isHi ? 'योजना AI सहायक' : 'Yojana AI Assistant'}
                  </h2>
                  <p className="text-xs text-blue-100">
                    {isHi ? 'सत्यापित PDF स्रोतों पर आधारित' : 'Grounded in official PDFs'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close AI Assistant"
                className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full text-white hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Family Member Selector Chips */}
            <div className="border-b border-[#E2E8F0] bg-white px-4 py-3">
              <p className="hc-muted mb-2 text-xs font-semibold uppercase tracking-wide text-[#475569]">
                {isHi ? 'किसके लिए पूछ रहे हैं:' : 'Asking for:'}
              </p>
              <div className="flex flex-wrap gap-2">
                {FAMILY_CHIPS.map((chip) => {
                  const active = selectedMember === chip.id;
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => setSelectedMember(chip.id)}
                      aria-pressed={active}
                      className={`min-h-[40px] rounded-full px-3.5 text-sm font-semibold transition-colors ${
                        active
                          ? 'bg-[#16A34A] text-white'
                          : 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:bg-slate-100'
                      }`}
                    >
                      {isHi ? chip.labelHi : chip.labelEn}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Suggested Question Chips */}
            <div className="border-b border-[#E2E8F0] bg-white px-4 py-2.5">
              <div className="flex gap-2 overflow-x-auto pb-1">
                {SUGGESTED_QUESTIONS.map((q) => {
                  const label = isHi ? q.textHi : q.textEn;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => sendMessage(label)}
                      className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-[#15803D] hover:bg-emerald-100"
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 space-y-4 overflow-y-auto p-4">
              {messages.map((msg) =>
                msg.role === 'user' ? (
                  <div key={msg.id} className="flex justify-end">
                    <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-[#16A34A] px-4 py-3 text-base font-medium text-white shadow-sm">
                      {msg.text}
                    </div>
                  </div>
                ) : msg.reply.type === 'abstention' ? (
                  <div
                    key={msg.id}
                    className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 text-amber-950 shadow-sm"
                  >
                    <div className="flex items-center gap-2 font-bold text-amber-900">
                      <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" />
                      <span>{msg.reply.title}</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed">{msg.reply.body}</p>
                  </div>
                ) : (
                  <div
                    key={msg.id}
                    className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm"
                  >
                    <h3 className="text-base font-bold text-[#1E3A8A]">{msg.reply.schemeName}</h3>
                    <div className="mt-3 space-y-2.5 text-sm text-[#0F172A]">
                      <div>
                        <span className="font-bold text-[#16A34A]">पात्रता / Eligibility: </span>
                        <span>{msg.reply.eligibility}</span>
                      </div>
                      <div>
                        <span className="font-bold text-[#16A34A]">लाभ / Benefits: </span>
                        <span>{msg.reply.benefits}</span>
                      </div>
                      <div>
                        <span className="font-bold text-[#16A34A]">दस्तावेज़ / Documents: </span>
                        <span>{msg.reply.documents}</span>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3">
                      <button
                        type="button"
                        onClick={() =>
                          speakText(
                            `${msg.reply.schemeName}. ${msg.reply.eligibility} ${msg.reply.benefits}`
                          )
                        }
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 text-xs font-bold text-[#1E3A8A] hover:bg-slate-100"
                      >
                        <Volume2 className="h-4 w-4" />
                        <span>🔊 सुनें (Listen)</span>
                      </button>

                      <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                        <FileText className="h-3.5 w-3.5" />
                        {msg.reply.source}
                      </span>
                    </div>
                  </div>
                )
              )}
            </div>

            {/* Input Bar + Mic */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="border-t border-[#E2E8F0] bg-white p-3"
            >
              {isRecording && (
                <p className="mb-2 flex items-center gap-2 text-xs font-semibold text-rose-600">
                  <span className="h-2.5 w-2.5 animate-ping rounded-full bg-rose-600" />
                  {isHi
                    ? 'सुन रहे हैं... दोबारा माइक दबाकर प्रश्न भरें'
                    : 'Listening... tap mic again to insert sample voice query'}
                </p>
              )}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleVoiceToggle}
                  aria-label="Voice input microphone"
                  aria-pressed={isRecording}
                  className={`inline-flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center rounded-full border transition-all ${
                    isRecording
                      ? 'animate-pulse border-rose-500 bg-rose-600 text-white shadow-md'
                      : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#1E3A8A] hover:bg-slate-100'
                  }`}
                >
                  <Mic className="h-5 w-5" />
                </button>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={isHi ? 'अपना सवाल यहाँ लिखें...' : 'Type your question here...'}
                  className="min-h-[48px] flex-1 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-4 text-base text-[#0F172A] focus:border-[#16A34A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#16A34A]/20"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="inline-flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center rounded-full bg-[#16A34A] text-white hover:bg-[#15803D]"
                >
                  <Send className="h-5 w-5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
