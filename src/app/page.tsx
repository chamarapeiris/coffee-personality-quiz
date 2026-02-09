"use client";

import { useState } from "react";
import Image from "next/image";

type Personality = "bold" | "zen" | "health" | "indulgent";

interface Answer {
  emoji: string;
  text: string;
  description: string;
  personality: Personality;
}

interface Question {
  question: string;
  answers: Answer[];
}

const questions: Question[] = [
  {
    question: "Pick a Hogwarts house.",
    answers: [
      { emoji: "🦁", text: "Gryffindor", description: "Brave and bold", personality: "bold" },
      { emoji: "🦅", text: "Ravenclaw", description: "Wise and thoughtful", personality: "zen" },
      { emoji: "🦡", text: "Hufflepuff", description: "Kind and wholesome", personality: "health" },
      { emoji: "🐍", text: "Slytherin", description: "Ambitious and indulgent", personality: "indulgent" },
    ],
  },
  {
    question: "Which Netflix show are you binging?",
    answers: [
      { emoji: "🎮", text: "Squid Game", description: "High stakes, all in", personality: "bold" },
      { emoji: "🔮", text: "The OA", description: "Mysterious and meditative", personality: "zen" },
      { emoji: "🌿", text: "Blue Zones", description: "Learning to live better", personality: "health" },
      { emoji: "🔥", text: "The Bear", description: "Food, drama, perfection", personality: "indulgent" },
    ],
  },
  {
    question: "Pick a superpower.",
    answers: [
      { emoji: "💪", text: "Super strength", description: "Raw power", personality: "bold" },
      { emoji: "🧠", text: "Telekinesis", description: "Mind over matter", personality: "zen" },
      { emoji: "⏰", text: "Time control", description: "Optimize everything", personality: "health" },
      { emoji: "✨", text: "Shape-shifting", description: "Become anything you want", personality: "indulgent" },
    ],
  },
  {
    question: "Your ideal vacation?",
    answers: [
      { emoji: "🏔️", text: "Mountain climbing in Patagonia", description: "", personality: "bold" },
      { emoji: "🏯", text: "Silent retreat in Kyoto", description: "", personality: "zen" },
      { emoji: "🥾", text: "Hiking the Camino de Santiago", description: "", personality: "health" },
      { emoji: "🏖️", text: "All-inclusive resort with room service", description: "", personality: "indulgent" },
    ],
  },
  {
    question: "Pick a fictional character.",
    answers: [
      { emoji: "🤠", text: "Indiana Jones", description: "Lives for the thrill", personality: "bold" },
      { emoji: "🧘", text: "Yoda", description: "Wisdom and calm", personality: "zen" },
      { emoji: "🛡️", text: "Captain America", description: "Disciplined and principled", personality: "health" },
      { emoji: "😎", text: "Tony Stark", description: "Lives large, loves luxury", personality: "indulgent" },
    ],
  },
  {
    question: "It's Friday night. What are you doing?",
    answers: [
      { emoji: "🔓", text: "Trying that new extreme escape room", description: "", personality: "bold" },
      { emoji: "🕯️", text: "Reading with candles and tea", description: "", personality: "zen" },
      { emoji: "🏃", text: "Evening run then an early bedtime", description: "", personality: "health" },
      { emoji: "🛋️", text: "Couch, blanket, snacks, movie marathon", description: "", personality: "indulgent" },
    ],
  },
];

const personalities: Record<
  Personality,
  { name: string; coffee: string; tagline: string; image: string; color: string }
> = {
  bold: {
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live for intensity.",
    image: "/bold-adventurer.jpg",
    color: "#8B4513",
  },
  zen: {
    name: "Zen Minimalist",
    coffee: "Black Coffee, Single Origin",
    tagline: "Simple. Clean. Perfect.",
    image: "/zen-minimalist.jpg",
    color: "#6B7B5E",
  },
  health: {
    name: "Health Nut",
    coffee: "Oat Milk Americano",
    tagline: "Wellness in every sip.",
    image: "/health-nut.jpg",
    color: "#7BA05B",
  },
  indulgent: {
    name: "Indulgent Treat",
    coffee: "Mocha with Whip",
    tagline: "Coffee is dessert.",
    image: "/indulgent-treat.jpg",
    color: "#A0522D",
  },
};

type Screen = "welcome" | "quiz" | "results";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Personality[]>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleStart = () => {
    setScreen("quiz");
    setCurrentQuestion(0);
    setAnswers([]);
  };

  const handleAnswer = (personality: Personality) => {
    if (isTransitioning) return;
    const newAnswers = [...answers, personality];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
        setIsTransitioning(false);
      }, 300);
    } else {
      setIsTransitioning(true);
      setTimeout(() => {
        setScreen("results");
        setIsTransitioning(false);
      }, 300);
    }
  };

  const handleRetake = () => {
    setScreen("welcome");
    setCurrentQuestion(0);
    setAnswers([]);
  };

  const getResults = () => {
    const counts: Record<Personality, number> = { bold: 0, zen: 0, health: 0, indulgent: 0 };
    answers.forEach((a) => counts[a]++);
    const total = answers.length || 1;
    const results = (Object.keys(counts) as Personality[])
      .map((key) => ({
        personality: key,
        count: counts[key],
        percentage: Math.round((counts[key] / total) * 100),
      }))
      .sort((a, b) => b.count - a.count);
    return results;
  };

  // Welcome Screen
  if (screen === "welcome") {
    return (
      <main style={styles.main}>
        <div style={styles.card}>
          <div style={{ fontSize: "64px", marginBottom: "24px" }}>☕</div>
          <p style={styles.label}>BASECAMP COFFEE</p>
          <h1 style={styles.title}>What&apos;s Your Coffee Personality?</h1>
          <p style={styles.subtitle}>
            Answer 6 fun questions and discover which coffee drink matches your
            personality.
          </p>
          <button style={styles.button} onClick={handleStart}>
            Start Quiz
          </button>
        </div>
      </main>
    );
  }

  // Quiz Screen
  if (screen === "quiz") {
    const q = questions[currentQuestion];
    return (
      <main style={styles.main}>
        <div style={styles.card}>
          <p style={styles.label}>QUESTION {currentQuestion + 1} OF {questions.length}</p>

          {/* Progress dots */}
          <div style={styles.progressContainer}>
            {questions.map((_, i) => (
              <div
                key={i}
                style={{
                  ...styles.dot,
                  ...(i < currentQuestion
                    ? styles.dotDone
                    : i === currentQuestion
                    ? styles.dotActive
                    : {}),
                }}
              />
            ))}
          </div>

          <h2
            style={{
              ...styles.question,
              opacity: isTransitioning ? 0 : 1,
              transform: isTransitioning ? "translateY(10px)" : "translateY(0)",
              transition: "opacity 0.3s, transform 0.3s",
            }}
          >
            {q.question}
          </h2>

          <div
            style={{
              ...styles.optionsContainer,
              opacity: isTransitioning ? 0 : 1,
              transform: isTransitioning ? "translateY(10px)" : "translateY(0)",
              transition: "opacity 0.3s, transform 0.3s",
            }}
          >
            {q.answers.map((answer, i) => (
              <button
                key={i}
                style={styles.option}
                onClick={() => handleAnswer(answer.personality)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.9)";
                  e.currentTarget.style.borderColor = "#B8956A";
                  e.currentTarget.style.boxShadow = "0 4px 15px rgba(139,111,71,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.5)";
                  e.currentTarget.style.borderColor = "rgba(139,111,71,0.1)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <span style={{ fontSize: "22px", flexShrink: 0 }}>{answer.emoji}</span>
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontSize: "16px", fontWeight: 500, color: "#3D2E1F" }}>
                    {answer.text}
                  </div>
                  {answer.description && (
                    <div style={{ fontSize: "13px", color: "#8B6F47", marginTop: "2px" }}>
                      {answer.description}
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </main>
    );
  }

  // Results Screen
  const results = getResults();
  const topResult = results[0];
  const topPersonality = personalities[topResult.personality];

  return (
    <main style={styles.main}>
      <div style={{ ...styles.card, maxWidth: "540px" }}>
        <p style={styles.label}>YOUR RESULT</p>

        {/* Top personality image */}
        <div style={styles.imageContainer}>
          <Image
            src={topPersonality.image}
            alt={topPersonality.name}
            fill
            style={{ objectFit: "cover", borderRadius: "16px" }}
          />
        </div>

        <h2 style={{ ...styles.resultName, color: topPersonality.color }}>
          {topPersonality.name}
        </h2>
        <p style={styles.resultCoffee}>{topPersonality.coffee}</p>
        <p style={styles.resultTagline}>{topPersonality.tagline}</p>

        {/* Percentage breakdown */}
        <div style={styles.breakdownContainer}>
          <p style={{ ...styles.label, marginBottom: "16px" }}>YOUR BREAKDOWN</p>
          {results.map((r) => {
            const p = personalities[r.personality];
            return (
              <div key={r.personality} style={styles.breakdownRow}>
                <div style={styles.breakdownHeader}>
                  <span style={{ fontSize: "14px", fontWeight: 500, color: "#3D2E1F" }}>
                    {p.name}
                  </span>
                  <span style={{ fontSize: "14px", color: "#8B6F47" }}>
                    {r.percentage}%
                  </span>
                </div>
                <div style={styles.barTrack}>
                  <div
                    style={{
                      ...styles.barFill,
                      width: `${r.percentage}%`,
                      backgroundColor:
                        r.personality === topResult.personality
                          ? "#8B6F47"
                          : "#B8956A",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* All personality cards */}
        <div style={styles.allPersonalities}>
          {results
            .filter((r) => r.percentage > 0)
            .map((r) => {
              const p = personalities[r.personality];
              const isTop = r.personality === topResult.personality;
              return (
                <div
                  key={r.personality}
                  style={{
                    ...styles.personalityCard,
                    borderColor: isTop ? "#B8956A" : "rgba(139,111,71,0.1)",
                  }}
                >
                  <div style={styles.personalityCardImage}>
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      style={{ objectFit: "cover", borderRadius: "10px" }}
                    />
                  </div>
                  <div>
                    <div style={{ fontSize: "14px", fontWeight: 600, color: "#3D2E1F" }}>
                      {p.name}
                    </div>
                    <div style={{ fontSize: "12px", color: "#8B6F47" }}>{p.coffee}</div>
                  </div>
                </div>
              );
            })}
        </div>

        <button style={styles.button} onClick={handleRetake}>
          Retake Quiz
        </button>
      </div>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  main: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    padding: "24px",
    width: "100%",
  },
  card: {
    background: "rgba(255,255,255,0.6)",
    border: "1px solid rgba(255,255,255,0.5)",
    borderRadius: "24px",
    padding: "50px 40px",
    maxWidth: "500px",
    width: "100%",
    textAlign: "center" as const,
    backdropFilter: "blur(20px)",
    boxShadow: "0 10px 40px rgba(139,111,71,0.1)",
  },
  label: {
    fontFamily: "var(--font-playfair), 'Playfair Display', serif",
    fontSize: "14px",
    fontWeight: 600,
    color: "#8B6F47",
    letterSpacing: "2px",
    textTransform: "uppercase" as const,
    marginBottom: "8px",
  },
  title: {
    fontFamily: "var(--font-playfair), 'Playfair Display', serif",
    fontSize: "36px",
    fontWeight: 700,
    color: "#3D2E1F",
    lineHeight: 1.3,
    marginBottom: "16px",
  },
  subtitle: {
    fontSize: "16px",
    color: "#5C4A32",
    lineHeight: 1.6,
    marginBottom: "32px",
  },
  button: {
    fontFamily: "var(--font-playfair), 'Playfair Display', serif",
    fontSize: "16px",
    fontWeight: 600,
    color: "#fff",
    background: "#8B6F47",
    border: "none",
    borderRadius: "12px",
    padding: "16px 48px",
    cursor: "pointer",
    letterSpacing: "1px",
    transition: "background 0.3s",
  },
  progressContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "6px",
    marginBottom: "28px",
  },
  dot: {
    width: "8px",
    height: "8px",
    borderRadius: "4px",
    background: "rgba(139,111,71,0.15)",
    transition: "all 0.3s",
  },
  dotDone: {
    background: "#8B6F47",
  },
  dotActive: {
    width: "24px",
    background: "#B8956A",
  },
  question: {
    fontFamily: "var(--font-playfair), 'Playfair Display', serif",
    fontSize: "28px",
    fontWeight: 400,
    fontStyle: "italic" as const,
    color: "#3D2E1F",
    lineHeight: 1.4,
    marginBottom: "28px",
  },
  optionsContainer: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "12px",
  },
  option: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    background: "rgba(255,255,255,0.5)",
    border: "1px solid rgba(139,111,71,0.1)",
    borderRadius: "16px",
    padding: "20px 24px",
    cursor: "pointer",
    transition: "all 0.3s",
    textAlign: "left" as const,
    width: "100%",
    fontFamily: "var(--font-lora), 'Lora', serif",
  },
  imageContainer: {
    position: "relative" as const,
    width: "100%",
    height: "220px",
    borderRadius: "16px",
    overflow: "hidden",
    marginBottom: "20px",
  },
  resultName: {
    fontFamily: "var(--font-playfair), 'Playfair Display', serif",
    fontSize: "32px",
    fontWeight: 700,
    marginBottom: "8px",
  },
  resultCoffee: {
    fontFamily: "var(--font-playfair), 'Playfair Display', serif",
    fontSize: "18px",
    fontWeight: 600,
    color: "#8B6F47",
    marginBottom: "4px",
  },
  resultTagline: {
    fontSize: "16px",
    fontStyle: "italic" as const,
    color: "#5C4A32",
    marginBottom: "32px",
  },
  breakdownContainer: {
    background: "rgba(255,255,255,0.4)",
    borderRadius: "16px",
    padding: "24px",
    marginBottom: "24px",
  },
  breakdownRow: {
    marginBottom: "12px",
  },
  breakdownHeader: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "6px",
  },
  barTrack: {
    height: "8px",
    borderRadius: "4px",
    background: "rgba(139,111,71,0.1)",
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    borderRadius: "4px",
    transition: "width 0.8s ease-out",
  },
  allPersonalities: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "12px",
    marginBottom: "28px",
  },
  personalityCard: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "rgba(255,255,255,0.5)",
    border: "1px solid rgba(139,111,71,0.1)",
    borderRadius: "12px",
    padding: "10px",
    textAlign: "left" as const,
  },
  personalityCardImage: {
    position: "relative" as const,
    width: "50px",
    height: "50px",
    borderRadius: "10px",
    overflow: "hidden",
    flexShrink: 0,
  },
};
