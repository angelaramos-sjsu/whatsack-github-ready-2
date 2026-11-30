import React, { useState, useRef, useEffect, useLayoutEffect } from 'react';
import { Language, DemonstrationResource } from '../types';
import { translations } from '../data/translations';
import { demonstrationResources } from '../data/resources';
import { AnswerSpeaker } from '../speech/AnswerSpeaker';
import { ScriptedAnswerExtras } from './ScriptedAnswerExtras';
import { PathwayChoiceList } from './PathwayChoiceList';
import { ExploreOtherSupport } from './ExploreOtherSupport';
import { SproutMascot } from './SproutAssistant';
import type { SavedScriptedStep } from '../data/answers';
import {
  buildUnscriptedFallback,
  findScriptedAnswerByQuestion,
  getScriptedAnswer,
  resolveFollowUps,
  routeSaraCollegeQuestion,
  routeEducationWorkforceQuestion,
  routeGoalExplorationQuestion,
  routeGoalDetailQuestion,
  routeBilingualFoodQuestion,
  isSpanishBilingualFoodQuestion,
  routeMentalHealthAccessQuestion,
  routeCollegeOptionsQuestion,
  topicEntryAnswerIds
} from '../data/answers';
import { getRelevantFollowUpIds } from '../data/answers/relevantFollowUps';
import { getOtherSupportAreas, canExploreOtherSupport } from '../data/answers/crossCategoryDiscovery';
import type { AnswerTopic, ScriptedAnswer } from '../data/answers';
import { buildCombinedNeedsAnswer, detectSupportedNeeds, isSpanishResourceQuestion, mentionsHousing, routeFoodEnhancement } from '../data/answers/foodEnhancements';
import { 
  Send, 
  Sparkles, 
  Brain, 
  ShieldCheck, 
  User, 
  FileText, 
  Download, 
  RotateCcw, 
  CheckCircle2, 
  Layers, 
  ArrowRight,
} from 'lucide-react';

/**
 * Render the simple **bold** markers used in reviewed, scripted answers.
 * The content remains ordinary React text (never raw HTML), and the chat
 * container's pre-wrap style preserves line breaks and numbered steps.
 */
const renderScriptedAnswer = (value: string): React.ReactNode =>
  value.split(/(\*\*[\s\S]+?\*\*)/g).map((part, index) =>
    part.startsWith('**') && part.endsWith('**') && part.length > 4
      ? <strong key={index} className="font-semibold text-white">{part.slice(2, -2)}</strong>
      : part
  );

interface ChatMessage {
  id: string;
  sender: 'user' | 'llm' | 'system';
  personaName?: string;
  text: string;
  timestamp: string;
  ragTrace?: {
    intent: string;
    retrievedResources: string[];
    guardrailsPassed: string[];
    confidence: number;
  };
  recommendedResourceIds?: string[];
  /** Follow-up buttons, always one unique answer id each. */
  followUpIds?: string[];
  /** The approved scripted answer behind this message. */
  scriptedAnswer?: ScriptedAnswer;
  /** Language used for this specific reply, even if the site's UI is English. */
  language?: Language;
}

interface AILLMConsoleProps {
  currentLanguage: Language;
  savedResourceIds?: string[];
  savedScriptedSteps?: SavedScriptedStep[];
  onSaveScriptedStep?: (step: SavedScriptedStep) => void;
  onSavePlanAction?: (resourceId: string) => void;
  onOpenInsights: (resource: DemonstrationResource) => void;
  onOpenIntroductionForm?: (source?: string) => void;
  /** A question submitted from the homepage; the copilot opens already answered. */
  initialQuestion?: { text: string; key: number } | null;
}

const topicIntents: Record<AnswerTopic, string> = {
  food: 'Food Access & Stigma-Free Groceries',
  work: 'Workforce Retraining & WIOA Dislocated Worker Grants',
  college: 'Higher Education Grants & College Promise',
  mental: 'Youth Mental Health & Confidential Minor Consent',
  senior: 'Senior Cultural Circles & Nutrition Programs',
  community: 'Community Activities & Social Connection',
  roleplay: 'Intake Rehearsal & Anxiety De-escalation'
};

const shouldOfferQuickQuestions = (question: string | undefined): boolean => {
  if (!question) return false;
  const normalized = question.trim();
  if (!normalized) return false;

  const words = normalized.split(/\s+/).filter(Boolean);
  if (words.length < 4) return true;

  const vagueTerms = [
    'help',
    'anything',
    'not sure',
    'lost my job',
    'no money',
    'need support',
    'necesito ayuda',
    'no se',
    'no estoy seguro',
    'perdi mi trabajo',
    'sin dinero',
    'necesito apoyo'
  ];

  const lower = normalized.toLowerCase();
  return vagueTerms.some((term) => lower.includes(term));
};

/**
 * Route common bilingual phrases to existing approved, scripted answers.
 * Accent normalization helps Spanish users write naturally or omit accents.
 * A person asking for companionship is NOT assumed to be an older adult.
 */
const detectTopic = (question: string): AnswerTopic | null => {
  const normalized = question.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const has = (...phrases: string[]) => phrases.some((phrase) => normalized.includes(phrase));

  if (has('food', 'grocer', 'despensa', 'alimento', 'comida', 'maria')) return 'food';
  if (has('work', 'retrain', 'job', 'daniel', 'despido', 'capacita', 'empleo', 'trabajo')) return 'work';
  if (has('college', 'sofia', 'de anza', 'tuition', 'universidad', 'matricula', 'colegiatura', 'fafsa', 'cadaa', 'promise', 'becas')) return 'college';
  if (has('teen', 'anxiety', 'mateo', 'mental', 'joven', 'estres', 'confidencial', 'ansiedad')) return 'mental';
  // Rosa's example is specific to older adults; generic social questions are not.
  if (/\b(rosa|seniors?|abuel[oa]s?|adult[oa]s? mayores?|personas? mayores?|tercera edad|jubilad[oa]s?|pensionad[oa]s?)\b/.test(normalized)) return 'senior';
  if (has(
    'me siento sola', 'me siento solo', 'me siento aislada', 'me siento aislado',
    'soledad', 'compania', 'conocer gente', 'conocer personas', 'conocer a personas',
    'hacer amigos', 'hacer amigas', 'hacer amistades', 'actividades sociales',
    'actividades comunitarias', 'conexion comunitaria', 'centro comunitario',
    'community activities', 'community connection', 'social activities',
    'meet people', 'make friends', 'lonely', 'community groups'
  )) return 'community';
  if (has('roleplay', 'practice', 'ensayar', 'practicar')) return 'roleplay';
  return null;
};


/**
 * A narrow, auditable safety-first router for the fictional Mateo pathway.
 * The prototype has no live AI system prompt. Each match returns an approved script.
 * Crisis language must be checked before general keyword/topic matching.
 */
const routeMateoSupportQuestion = (question: string): string | undefined => {
  const text = question.toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '');

  if (/(?:hurt myself|harm myself|kill myself|cut myself|end my life|take my life|want to die|suicid|not safe with myself|dont feel safe|hacerme dano|lastimarme|matarme|quitarme la vida|quiero morir|no quiero vivir|estoy en peligro|no me siento segur)/.test(text)) {
    return 'ans-mental-crisis-support';
  }

  const mentionsCare = /(?:mental|counsel|therap|psycholog|psychiatr|talk to someone|see someone|salud mental|consejer|terapeut|psicolog|ansiedad)/.test(text);
  const mentionsParent = /(?:parents?|mom|dad|guardian|mother|father|mis padres|mi mama|mi papa|tutor)/.test(text);
  const asksPrivacy = /(?:without|consent|permission|knowing|know|tell|find out|secret|private|confidential|sin que|permiso|sepan|avisar|confidencial)/.test(text);

  if (/(?:medication|medicine|prescription|psychotropic|meds|medicamento|pastillas|receta)/.test(text) && mentionsParent) {
    return 'ans-mental-medication-consent';
  }
  if (mentionsParent && asksPrivacy && mentionsCare) {
    return 'ans-mental-parent-consent';
  }
  // Distinguish school messaging privacy from a healthcare provider's consent rules.
  // Only route school *message/privacy* questions here, not admissions or college choices.
  if (/(?:school|escuela)/.test(text)
    && /(?:see|read|find out|know|tell|text|message|share|ver|leer|enterar|mensaje|avisar)/.test(text)
    && /(?:text|message|sms|988|hotline|crisis line|counsel|therap|mental health|numero de ayuda|mensaje|consejer|terap|salud mental)/.test(text)) {
    return 'ans-mental-school-privacy';
  }
  if (/(?:without insurance|no insurance|uninsured|medi-cal|minor consent services|sin seguro|no tengo seguro)/.test(text) && mentionsCare) {
    return 'ans-mental-affordable-care';
  }

  return undefined;
};

export const AILLMConsole: React.FC<AILLMConsoleProps> = ({
  currentLanguage,
  savedResourceIds = [],
  savedScriptedSteps = [],
  onSaveScriptedStep,
  onSavePlanAction,
  onOpenInsights,
  onOpenIntroductionForm,
  initialQuestion
}) => {
  const t = translations[currentLanguage];
  const [inputText, setInputText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const responseLanguageRef = useRef<Language>(currentLanguage);

  useEffect(() => { responseLanguageRef.current = currentLanguage; }, [currentLanguage]);

  const greetingMessage: ChatMessage = {
    id: 'msg-init-1',
    sender: 'llm',
    text: currentLanguage === 'en'
      ? "Hi! I'm Sackie, your guide. I can help you explore local food, school, work, mental health, and community resources. What would you like help with today? This chat uses prepared example answers."
      : "¡Hola! Soy Sackie, su guía. Puedo ayudarle a explorar recursos de comida, estudios, trabajo, salud mental y comunidad. ¿En qué necesita ayuda hoy? Este chat usa respuestas de ejemplo.",
    timestamp: currentLanguage === 'en' ? 'Welcome' : 'Bienvenida',
    followUpIds: [
      'ans-food-es-family-groceries',
      'ans-goal-sofia-entry',
      'ans-goal-daniel-entry',
      'ans-work-tech-certificates',
      'ans-mental-confidential-teens',
      'ans-community-connections'
    ]
  };

  /** Turn an approved scripted answer into a chat bubble. */
  const buildAnswerMessage = (answer: ScriptedAnswer, answerLanguage: Language = currentLanguage): ChatMessage => ({
    id: `llm-${Date.now()}-${answer.id}`,
    sender: 'llm',
    text: answer.answer[answerLanguage],
    language: answerLanguage,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    ragTrace: {
      intent: answer.topic === 'fallback' ? 'Unscripted inquiry — no approved answer' : topicIntents[answer.topic],
      retrievedResources: answer.resourceIds ?? [],
      guardrailsPassed: ['PublicChargeSafetyFilter', 'MinorConsentProtection§124260', 'NoHallucinationPolicy', 'StigmaFreeToneAudit'],
      confidence: answer.topic === 'fallback' ? 0 : 100
    },
    recommendedResourceIds: answer.resourceIds,
    followUpIds: answer.followUpIds,
    scriptedAnswer: answer
  });

  /**
   * One approved answer per question. College questions enter Sara's scripted
   * college journey at the stage that answers them; persona questions keep
   * their own topic entry answer.
   */
  const resolveAnswer = (text: string, isPersonaQuestion = false, priorMessages: ChatMessage[] = []): ScriptedAnswer => {
    const lower = text.toLowerCase();
    const previousUserQuestion = [...priorMessages].reverse().find((message) => message.sender === 'user')?.text;
    const enhancedId = !isPersonaQuestion ? routeFoodEnhancement(text, previousUserQuestion) : undefined;
    const needs = !isPersonaQuestion ? detectSupportedNeeds(text) : [];
    const housingRequested = !isPersonaQuestion && mentionsHousing(text);
    const combinedAnswer = !isPersonaQuestion && (needs.length >= 2 || (housingRequested && needs.length === 1))
      ? buildCombinedNeedsAnswer(needs, getScriptedAnswer, housingRequested)
      : undefined;
    const housingOnlyId = housingRequested && needs.length === 0 ? 'ans-food-housing-out-of-scope' : undefined;
    // Explicit crisis/consent routing takes precedence over all generic topic matches.
    const mateoAnswerId = routeMateoSupportQuestion(text);
    // Reviewed Medi-Cal counseling access questions beat the broad "medi-cal" match in the script above.
    const mentalAccessId = !isPersonaQuestion ? routeMentalHealthAccessQuestion(text) : undefined;
    // Explicitly refused needs must not leak back in through the older broad keyword router.
    const normalized = text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const excludesNeed = /\b(don.t need|dont need|do not need|don.t want|not looking for|no necesito|no quiero|no busco)\b/.test(normalized);
    const legacyTopic = detectTopic(text);
    const topic = excludesNeed && needs.length === 1
      ? needs[0]
      : (legacyTopic ?? (needs.length === 1 ? needs[0] : null));
    const exactScriptedAnswer = !isPersonaQuestion ? findScriptedAnswerByQuestion(text) : undefined;
    const educationAnswerId = !isPersonaQuestion ? routeEducationWorkforceQuestion(text) : undefined;
    // Offer broad education/career pathways only when the visitor has not asked a specific reviewed question.
    // Preserve safety, multi-need routing, and exact-match priority.
    const goalExplorationId = !isPersonaQuestion ? routeGoalExplorationQuestion(text) : undefined;
    const goalSpecificId = !isPersonaQuestion ? routeGoalDetailQuestion(text) : undefined;
    // A broad "I want to go to college" opens the CCC/CSU/UC options prompt before the older entry answers.
    const collegeOptionsId = !isPersonaQuestion ? routeCollegeOptionsQuestion(text) : undefined;
    const saraStageId =
      topic === 'college' && !isPersonaQuestion ? routeSaraCollegeQuestion(lower) : undefined;
    const bilingualFoodId = !isPersonaQuestion ? routeBilingualFoodQuestion(text) : undefined;
    const answer = mateoAnswerId === 'ans-mental-crisis-support'
      ? getScriptedAnswer(mateoAnswerId)
      : mentalAccessId
      ? getScriptedAnswer(mentalAccessId)
      : mateoAnswerId
      ? getScriptedAnswer(mateoAnswerId)
      : exactScriptedAnswer && exactScriptedAnswer.id !== 'ans-food-application-clarify'
      ? exactScriptedAnswer
      : enhancedId
      ? getScriptedAnswer(enhancedId)
      : exactScriptedAnswer
      ? exactScriptedAnswer
      : housingOnlyId
      ? getScriptedAnswer(housingOnlyId)
      : combinedAnswer
      ? combinedAnswer
      : goalSpecificId
      ? getScriptedAnswer(goalSpecificId)
      : collegeOptionsId
      ? getScriptedAnswer(collegeOptionsId)
      : educationAnswerId
      ? getScriptedAnswer(educationAnswerId)
      : goalExplorationId
      ? getScriptedAnswer(goalExplorationId)
      : bilingualFoodId
        ? getScriptedAnswer(bilingualFoodId)
      : saraStageId
        ? getScriptedAnswer(saraStageId)
      : topic
        ? getScriptedAnswer(topicEntryAnswerIds[topic])
        : undefined;

    if (answer?.topic === 'college' && /\bohlone\b/i.test(text)) {
      return {
        ...answer,
        links: [...(answer.links ?? []), {
          label: { en: 'Ohlone College admissions and financial aid', es: 'Admisiones y ayuda financiera de Ohlone College' },
          source: { en: 'Ohlone College', es: 'Ohlone College' },
          url: 'https://www.ohlone.edu/'
        }]
      };
    }
    // No approved answer exists for this question: say so instead of inventing one.
    return answer ?? buildUnscriptedFallback({ en: text, es: text });
  };

  const [messages, setMessages] = useState<ChatMessage[]>([greetingMessage]);

  // A question submitted from the homepage opens the copilot already answered.
  const seededQuestionKeyRef = useRef<number | null>(null);
  useEffect(() => {
    const seededQuestion = initialQuestion?.text.trim();
    const seededKey = initialQuestion?.key;
    if (!seededQuestion || seededKey === undefined || seededQuestionKeyRef.current === seededKey) return;
    seededQuestionKeyRef.current = seededKey;
    const seedLanguage: Language = isSpanishResourceQuestion(seededQuestion) || (routeBilingualFoodQuestion(seededQuestion) && isSpanishBilingualFoodQuestion(seededQuestion)) ? 'es' : currentLanguage;
    responseLanguageRef.current = seedLanguage;

    setMessages(prev => [
      ...prev,
      {
        id: `usr-seed-${seededKey}`,
        sender: 'user',
        text: seededQuestion,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      },
      buildAnswerMessage(resolveAnswer(seededQuestion, false, prev), seedLanguage)
    ]);
  }, [initialQuestion]);

  /** Selecting a goal displays the exact chosen answer, not an unrelated keyword match. */
  const handlePathwayChoiceClick = (
    answerId: string,
    choiceLabel: string,
    language: Language = responseLanguageRef.current
  ) => {
    if (isGenerating) return;
    const answer = getScriptedAnswer(answerId);
    if (!answer) return; // Never show a control that has no approved destination.
    responseLanguageRef.current = language;
    setMessages(prev => [
      ...prev,
      {
        id: `usr-path-${Date.now()}-${answerId}`,
        sender: 'user',
        text: choiceLabel,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      },
      buildAnswerMessage(answer, language)
    ]);
  };

  /** User chose another support area: show its approved neutral overview, without inferring need. */
  const handleOtherSupportSelection = (
    answerId: string,
    areaLabel: string,
    language: Language = responseLanguageRef.current
  ) => {
    if (isGenerating) return;
    const answer = getScriptedAnswer(answerId);
    if (!answer) return;
    responseLanguageRef.current = language;
    setMessages(prev => [
      ...prev,
      {
        id: `usr-other-support-${Date.now()}-${answerId}`,
        sender: 'user',
        text: language === 'en' ? `Explore ${areaLabel}` : `Explorar ${areaLabel}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      },
      buildAnswerMessage(answer, language)
    ]);
  };

  /**
   * A follow-up button replays its own approved answer by id, so two different
   * questions never collapse into one generic reply.
   */
  const handleFollowUpClick = (answerId: string, language: Language = responseLanguageRef.current) => {
    const answer = getScriptedAnswer(answerId);
    if (!answer) return;
    responseLanguageRef.current = language;

    const questionMessage: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: (answer.suggestedQuestion ?? answer.question)[language],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, questionMessage, buildAnswerMessage(answer, language)]);
  };

  // Keep the submitted question or new answer at the top of the chat panel.
  useLayoutEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) return;

    const targetMessage = isGenerating
      ? [...messages].reverse().find((message) => message.sender === 'user')
      : [...messages].reverse().find((message) => message.sender === 'llm');
    if (!targetMessage) return;

    const target = Array.from(container.querySelectorAll<HTMLElement>('[data-chat-message-id]'))
      .find((message) => message.dataset.chatMessageId === targetMessage.id);
    if (!target) return;

    const containerTop = container.getBoundingClientRect().top;
    const targetTop = target.getBoundingClientRect().top;
    const topPadding = Number.parseFloat(window.getComputedStyle(container).paddingTop) || 0;
    container.scrollTo({
      top: container.scrollTop + targetTop - containerTop - topPadding,
      behavior: 'auto'
    });
  }, [messages, isGenerating]);

  const handleSendMessage = (textToSend?: string, personaTag?: string) => {
    const text = textToSend || inputText;
    if (!text.trim() || isGenerating) return;
    const answerLanguage: Language = isSpanishResourceQuestion(text) || (routeBilingualFoodQuestion(text) && isSpanishBilingualFoodQuestion(text)) ? 'es' : currentLanguage;
    responseLanguageRef.current = answerLanguage;

    const userMsgId = `usr-${Date.now()}`;
    const userMessage: ChatMessage = {
      id: userMsgId,
      sender: 'user',
      personaName: personaTag,
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    if (!textToSend) setInputText('');
    setIsGenerating(true);

    // Scripted prototype: route the question to its approved answer, never a live model.
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        buildAnswerMessage(resolveAnswer(text, Boolean(personaTag), prev.filter((msg) => msg.id !== userMsgId)), answerLanguage)
      ]);
      setIsGenerating(false);
    }, 900);
  };

  return (
    <div id="main-content" role="main" tabIndex={-1} className="bg-slate-900 flex-1 min-h-0 text-slate-100 flex flex-col">
      {/* Simple chat heading. Demo menus and persona shortcuts were removed for clarity. */}
      <header className="border-b border-slate-800 bg-slate-950 px-4 py-5 sm:px-6">
        <div className="mx-auto flex max-w-5xl items-center gap-3">
          <div aria-hidden="true" className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-emerald-600/50 bg-emerald-50">
            <SproutMascot className="h-12 w-12" />
          </div>
          <div className="min-w-0">
            <h1 className="text-xl font-semibold tracking-tight text-white">
              {currentLanguage === 'en' ? 'Ask Sackie' : 'Preguntar a Sackie'}
            </h1>
            <p className="mt-1 text-sm leading-relaxed text-slate-300">
              {currentLanguage === 'en'
                ? 'Meet Sackie, your friendly guide. This is a scripted demo.'
                : 'Conozca a Sackie, su guía. Esta es una demostración con respuestas preparadas.'}
            </p>
          </div>
        </div>
      </header>

      <p role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {currentLanguage === 'en'
          ? `${messages.filter((message) => message.sender === 'llm').length} responses in the conversation.`
          : `${messages.filter((message) => message.sender === 'llm').length} respuestas en la conversación.`}
        {isGenerating ? (currentLanguage === 'en' ? ' Loading an answer.' : ' Cargando una respuesta.') : ''}
      </p>
      {/* Main Chat Stream Container */}
      <div ref={messagesContainerRef} className="flex-1 min-h-0 max-w-5xl w-full mx-auto p-4 sm:p-6 overflow-y-auto space-y-5">
        {messages.map((msg, messageIndex) => {
          const isLlm = msg.sender === 'llm';
          const replyLanguage = msg.language ?? currentLanguage;
          const messageText = msg.scriptedAnswer?.answer[replyLanguage]
            ?? (msg.id === 'msg-init-1' ? greetingMessage.text : msg.text);
          const recommendedFollowUpIds = isLlm && msg.scriptedAnswer
            ? getRelevantFollowUpIds(msg.scriptedAnswer)
            : [];
          const isLatestReply = isLlm && !messages.slice(messageIndex + 1).some((message) => message.sender === 'llm');

          return (
            <div
              key={msg.id}
              data-chat-message-id={msg.id}
              className={`flex gap-3 sm:gap-4 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {isLlm && (
                <div aria-hidden="true" className="h-10 w-10 shrink-0 rounded-xl border border-emerald-300/50 bg-emerald-50 p-1">
                  <SproutMascot className="h-full w-full" />
                </div>
              )}

              <div className={`max-w-2xl w-full rounded-2xl p-4 sm:p-5 shadow-xs ${
                msg.sender === 'user'
                  ? 'bg-emerald-700 text-white ml-8 rounded-tr-xs'
                  : 'bg-slate-800/90 text-slate-100 border border-slate-700/80 rounded-tl-xs'
              }`}>
                {/* Message Header */}
                <div className="flex flex-wrap items-center justify-between gap-1 mb-2 pb-2 border-b border-slate-700/40 text-sm">
                  <span className="font-bold flex items-center gap-1.5">
                    {msg.sender === 'user' ? (
                      <>
                        <User className="w-3.5 h-3.5 text-emerald-200" />
                        <span>{msg.personaName ? `${msg.personaName}` : (currentLanguage === 'en' ? 'You asked' : 'Tu pregunta')}</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{currentLanguage === 'en' ? 'Sackie guide' : 'Guía de Sackie'}</span>
                        {isLlm && <AnswerSpeaker id={msg.id} language={replyLanguage} text={messageText} />}
                      </>
                    )}
                  </span>
                  <span className="text-slate-400 text-sm">{msg.timestamp}</span>
                </div>

                {/* Message Text Content */}
                <div className="text-base leading-7 whitespace-pre-wrap font-sans space-y-2 break-words">
                  {isLlm ? renderScriptedAnswer(messageText) : messageText}
                </div>

                {isLlm && msg.scriptedAnswer?.topic === 'fallback' && onOpenIntroductionForm && (
                  <div className="mt-4 space-y-3">
                    <img src="data:image/webp;base64,UklGRlQFAABXRUJQVlA4IEgFAACQJgCdASqKAJYAPtViqk4oJaQiKrK7eQAaiWUA1FXGMf9f6h9Mh8HVQLr6JFhJGdsX6q/0Ob18SJRM0yoDK2A9+PAyWNywcC1vAt0N0Z8ADQ3xafvPrzOYGgpfWWRMvgnUsC6GQJ6rKfzRXmtfnKOGAMLp2tEbaBlI0ttfi+7G+GTUoLY0nIq1CHG5utD/NW/VjZT2U19+NNSs0u0Ji4t2epBr41dITznYYmXa1+0rD0PvGWQcjFz47Gbn1SQzQumNm57Nd7JyKN6KfKZY/3ZRH1hDXbrm/3Xd8//U7lwQVW9Fy/rA9HABPJtNQFYSFlePljhFDNqymEfEdzU1592PR26MBwxTq6IeA5OnuXOizeXY1s3jMbgP7EzRoJw78DYkm68sbewl5Pzjqu2dIx4fqAvSLTYWURN+IR3sAAD+9lCEMcYmVHomZG+uOvzAc+KKd4gmqp9Xlqhk1i/k7gzcJkOhMtOln3xetAX7NtAljVGL34G/qhlLCvLXDwwOatAA1sY86UKLu+WzHUqtZ6krXqCUXUeAVQ0NsszIDHxVQk6XLLhiYaRMoFoD+ok5XDWa8xxJLs22RjvHcxWcRNtjI45OJrhkbSu9VWpUgQnOOrje76M8kwJwr9F+AbXGrTH/BXfk4ue3ceoWmXgmVjVK1qrY7/eGdS9Ae8iudhQlQhYpVhmSzxbJhRZjeICiSxM8chmB9bwBP530duyGbs+pGNB4vOy/ZMgJMp1WVds6TD3aQm1fZidfPRLjqZErUbgLSvv2zhhxSnjyXaB9J26p2ZifDnONBDgVIZQmoSpJ3wpltpDXzLmP5wO2KbT5yzc80iVeGJ2oW0X6SEcPy+J7ncHTBNofo2MZn9dZG4ndoesfQNw8crShW1N2W0XniQ9NT9jp6s5UGZWsaa6BCbPyvhDMQwNldItrznwD7vISgaadFIElbNJajZjeQO9Srg/VDUFnJPoLbPxe82AYUg2zmuipxR+U1P48HMIAO+NihXQC0GnABhsDmwx0NEd44bh1BpX+j6oO0RbU85eFMsjry7NAyEnZAkWI/TFMb3UGjvBM9nKfl9ZljY6J+WHXJEkCDexK3RkdD+FJaasQXQbkOoYRTTYhVYPoOT3gwHZYfUdLXUmLqrViXR84x6TvYLiYzFl5H/jdPRwWun43uq0q/2lyRcN5dOLUXCMb+UDqgAmbtzGe9Cmy1SJFpZUI8jMQzYZ5RnXyKLqa9bxFUR6ZYAt4+/RqLRhI7pqi3duo0uRqnljJWsHiJuBpzzbPfkOZh9TxGuZcHrl2qzygbXVp7B9Ih5/OMlPfKKehn/I/MVMDKlfit/YLpIT4vNVigHxZqfczSQm/ez+Kw/Q1NTvR5m0xRrPCiMp4vvaMuPjuZNBMSYVI9KGim2ttbnU3SGdJifEs0UmDem1CPhIV4wTKexypzdpE+y9l4wa5CAxlAGlwTRCcl5VSCrJTNWVfMlIOP1hKfMuSctO2nLQ1es0sXN+tv/L3/SxpAUTAbhQMWUSBkANX4Lqlh/VTSVHrYNrRGeixiPOAQVSMcU4ecbZlRJki2qcpuTrM81JM5pMx/CbRc85EIaqKwKF7fO7TQRSE1k+xxVd/z09oY8VHweZe05+PbKAlGg9+4WN7AMW9kMjXDAsMo1CjWP9lwAIWLaPmHgrr/TrWckjzj3QoUhKNYD5LHkv0bsa/ypbBTnKUzQvzjWWEQ+wqjJzNJjDDigT+/dp9+JcPuP+paiuSz2Tbjg5JTzi8MfuZjqaQ2NLgcrsZ1CHdceXIWUzZGBnnoSMrodcwAAAAAA==" alt="" width={138} height={150} className="block max-w-full rounded-lg object-contain" />
                    <button type="button" onClick={() => onOpenIntroductionForm('assistant-chip')}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 font-bold text-white hover:bg-emerald-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300">
                      {(msg.language ?? currentLanguage) === 'en' ? 'Find My Support' : 'Encuentra mi apoyo'}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}

                {/* Goal-first, non-sensitive exploration choices for Sofia and Daniel. */}
                {isLlm && !!msg.scriptedAnswer?.pathwayChoices?.length && (
                  <PathwayChoiceList
                    choices={msg.scriptedAnswer.pathwayChoices}
                    currentLanguage={msg.language ?? currentLanguage}
                    onSelect={(answerId, label) => handlePathwayChoiceClick(answerId, label, msg.language ?? currentLanguage)}
                    disabled={isGenerating}
                  />
                )}

                {/* Grounded Resource Cards Preview */}
                {isLlm && msg.recommendedResourceIds && msg.recommendedResourceIds.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-slate-700/60 space-y-2">
                    <span className="text-sm font-bold uppercase tracking-wider text-slate-400 block">
                      {currentLanguage === 'en' ? 'Grounded Demonstration Resources:' : 'Recursos de Demostración Vinculados:'}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {msg.recommendedResourceIds.map((resId) => {
                        const res = demonstrationResources.find(r => r.id === resId);
                        if (!res) return null;

                        return (
                          <div
                            key={res.id}
                            className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-700 hover:border-emerald-500/50 transition-colors flex flex-col justify-between"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-1 mb-1">
                                <span className="text-sm font-bold px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-400">
                                  {res.costType}
                                </span>
                                <span className="text-sm text-slate-400 font-mono">{res.location.city}</span>
                              </div>
                              <h5 className="font-bold text-base text-white">
                                {res.title[currentLanguage]}
                              </h5>
                              <p className="text-sm text-slate-300 mt-1">
                                {res.organization[currentLanguage]}
                              </p>
                            </div>

                            <button
                              onClick={() => onOpenInsights(res)}
                              className="mt-2 inline-flex min-h-[44px] items-center gap-2 rounded-lg py-2 text-sm font-bold text-emerald-300 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
                            >
                              <span>{t.resourceCard.viewInsights}</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Approved answer extras: context, official links, NextStep actions */}
                {isLlm && msg.scriptedAnswer && (
                  <ScriptedAnswerExtras
                    answer={msg.scriptedAnswer}
                    currentLanguage={msg.language ?? currentLanguage}
                    savedResourceIds={savedResourceIds}
                    onSavePlan={(resourceId) => onSavePlanAction?.(resourceId)}
                    savedSteps={savedScriptedSteps}
                    onSaveStep={(step) => onSaveScriptedStep?.(step)}
                  />
                )}

                {/* Suggested follow-ups — only answers that actually exist are shown */}
                {isLlm && msg.scriptedAnswer?.topic !== 'fallback' && (recommendedFollowUpIds.length > 0 || (isLatestReply && recommendedFollowUpIds.length === 0 && !msg.scriptedAnswer?.pathwayChoices?.length && shouldOfferQuickQuestions(messages.filter((message) => message.sender === 'user').slice(-1)[0]?.text))) && (
                  <div className="mt-4 pt-3 border-t border-slate-700/60">
                    <span className="text-sm font-bold tracking-wider text-slate-400 block mb-1.5">
                      {currentLanguage === 'en' ? 'You may also want to ask' : 'También puedes preguntar'}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {resolveFollowUps(recommendedFollowUpIds).filter((followUp) => followUp.topic !== 'roleplay').map((followUp) => (
                        <button
                          key={followUp.id}
                          type="button"
                          onClick={() => handleFollowUpClick(followUp.id, msg.language ?? currentLanguage)}
                          className="min-h-[44px] text-sm px-3 py-2.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-white border border-slate-600 hover:border-emerald-400 text-left leading-snug transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
                        >
                          💬 {(followUp.suggestedQuestion ?? followUp.question)[msg.language ?? currentLanguage]}
                        </button>
                      ))}
                      {isLatestReply && !msg.scriptedAnswer?.pathwayChoices?.length && recommendedFollowUpIds.length === 0 && shouldOfferQuickQuestions(messages.filter((message) => message.sender === 'user').slice(-1)[0]?.text) && (
                        <button
                          type="button"
                          onClick={() => onOpenIntroductionForm?.('assistant-chip')}
                          className="min-h-[44px] text-sm px-3 py-2.5 rounded-lg bg-emerald-900/60 text-white border border-emerald-500/80 hover:bg-emerald-800 text-left leading-snug transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
                        >
                          {currentLanguage === 'en' ? 'Ask me a few quick questions instead' : 'Hazme algunas preguntas rápidas en su lugar'}
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Optional, non-presumptive discovery across the OTHER WhatSack categories. */}
                {isLlm && isLatestReply && msg.scriptedAnswer && msg.scriptedAnswer.topic !== 'fallback' && canExploreOtherSupport(msg.scriptedAnswer) && (
                  <ExploreOtherSupport
                    areas={getOtherSupportAreas(msg.scriptedAnswer)}
                    currentLanguage={msg.language ?? currentLanguage}
                    onSelect={(answerId, label) => handleOtherSupportSelection(answerId, label, msg.language ?? currentLanguage)}
                    disabled={isGenerating}
                  />
                )}
              </div>

              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center text-white shrink-0 shadow-xs">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {/* Live Generating & Thinking Animation */}
        {isGenerating && (
          <div className="flex gap-3 items-start animate-in fade-in duration-200">
            <div aria-hidden="true" className="h-10 w-10 shrink-0 rounded-xl border border-emerald-300/50 bg-emerald-50 p-1">
              <SproutMascot className="h-full w-full" />
            </div>
            <div className="p-4 rounded-2xl bg-slate-800 border border-slate-700 text-sm text-slate-200 max-w-md space-y-2">
              <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm">
                <Brain className="w-4 h-4 animate-pulse" />
                <span>{t.aiCopilot.thinking}</span>
              </div>
              <ul className="text-sm text-slate-400 space-y-1">
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{t.aiCopilot.retrievalStep2}</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                  <span>{t.aiCopilot.retrievalStep3}</span>
                </li>
              </ul>
            </div>
          </div>
        )}

        <div aria-hidden="true" className="h-screen shrink-0" />
      </div>

      {/* Input Bar Form */}
      <div className="bg-slate-950 border-t border-slate-800 p-4 sm:p-5">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="max-w-4xl mx-auto relative flex items-center gap-2"
        >
          <label htmlFor="civic-copilot-input" className="sr-only">
            {t.aiCopilot.chatPlaceholder}
          </label>
          <input
            id="civic-copilot-input"
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={t.aiCopilot.chatPlaceholder}
            className="min-w-0 flex-1 bg-slate-900 border border-slate-500 focus:border-emerald-400 text-white placeholder-slate-300 text-base rounded-2xl px-4 py-3 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-emerald-300 transition-colors min-h-[48px]"
          />

          <button
            type="submit"
            disabled={!inputText.trim() || isGenerating}
            className="min-h-[48px] px-4 sm:px-6 py-3 bg-emerald-700 hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-base rounded-2xl flex items-center gap-2 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
            aria-label={t.aiCopilot.send}
          >
            <span className="hidden sm:inline">{t.aiCopilot.send}</span>
            <Send className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>

        <p className="text-center text-sm leading-relaxed text-slate-300 font-medium mt-3">
          {currentLanguage === 'en'
            ? 'WhatSack uses scripted example answers for this class project. Check official sources before making decisions.'
            : 'WhatSack usa respuestas de ejemplo para este proyecto de clase. Consulte fuentes oficiales antes de tomar decisiones.'}
        </p>
      </div>
    </div>
  );
};
