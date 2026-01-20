"use client";

import { useState } from "react";

type Personality = "zen" | "social" | "cozy" | "indulgent";

interface Answer {
  text: string;
  icon: string;
  personality: Personality;
}

interface Question {
  question: string;
  answers: Answer[];
}

const questions: Question[] = [
  {
    question: "What's your ideal weekend morning?",
    answers: [
      { text: "Sleeping in, no alarm, total peace", icon: "🧘", personality: "zen" },
      { text: "Brunch with friends at a new spot", icon: "👥", personality: "social" },
      { text: "Cozy blanket + book + rain sounds", icon: "📖", personality: "cozy" },
      { text: "Treating myself to something fancy", icon: "✨", personality: "indulgent" },
    ],
  },
  {
    question: "You're planning a vacation. What matters most?",
    answers: [
      { text: "A quiet retreat with minimal plans", icon: "🏔️", personality: "zen" },
      { text: "A city with great nightlife and social scenes", icon: "🎉", personality: "social" },
      { text: "Somewhere familiar and comfortable", icon: "🏡", personality: "cozy" },
      { text: "Luxury hotel with all the extras", icon: "🏨", personality: "indulgent" },
    ],
  },
  {
    question: "How do you unwind after a long day?",
    answers: [
      { text: "Meditation or quiet alone time", icon: "🧘", personality: "zen" },
      { text: "Call a friend or meet up with people", icon: "📱", personality: "social" },
      { text: "Comfort food and my favorite show", icon: "📺", personality: "cozy" },
      { text: "A long bath with candles and wine", icon: "🛁", personality: "indulgent" },
    ],
  },
  {
    question: "What's your approach to food?",
    answers: [
      { text: "Simple, clean, quality ingredients", icon: "🥗", personality: "zen" },
      { text: "I'll try anything if someone recommends it", icon: "🍽️", personality: "social" },
      { text: "Classics I know and love", icon: "🍝", personality: "cozy" },
      { text: "Life's too short for boring meals", icon: "🍰", personality: "indulgent" },
    ],
  },
  {
    question: "Pick a Friday night:",
    answers: [
      { text: "Home alone, and happy about it", icon: "🏠", personality: "zen" },
      { text: "Out with friends, wherever the night takes us", icon: "🌃", personality: "social" },
      { text: "Movie night with my favorite people", icon: "🎬", personality: "cozy" },
      { text: "Fancy dinner reservation I've been waiting for", icon: "🥂", personality: "indulgent" },
    ],
  },
];

const personalityData: Record<Personality, { name: string; coffee: string; tagline: string }> = {
  zen: {
    name: "Zen Minimalist",
    coffee: "Black Coffee, Single Origin",
    tagline: "Simple. Clean. Perfect.",
  },
  social: {
    name: "Social Butterfly",
    coffee: "Cappuccino",
    tagline: "Coffee is better with company",
  },
  cozy: {
    name: "Cozy Classic",
    coffee: "Medium Roast Drip",
    tagline: "Comfort in every cup",
  },
  indulgent: {
    name: "Indulgent Treat",
    coffee: "Mocha with Whip",
    tagline: "Coffee is dessert",
  },
};

export default function Home() {
  const [quizState, setQuizState] = useState<"welcome" | "quiz" | "results">("welcome");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Record<Personality, number>>({
    zen: 0,
    social: 0,
    cozy: 0,
    indulgent: 0,
  });

  const handleStart = () => {
    setQuizState("quiz");
  };

  const handleAnswer = (personality: Personality) => {
    const newScores = { ...scores, [personality]: scores[personality] + 1 };
    setScores(newScores);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setQuizState("results");
    }
  };

  const handleRetake = () => {
    setQuizState("welcome");
    setCurrentQuestion(0);
    setScores({ zen: 0, social: 0, cozy: 0, indulgent: 0 });
  };

  const calculateResults = () => {
    const total = Object.values(scores).reduce((a, b) => a + b, 0);
    const results = (Object.keys(scores) as Personality[])
      .map((personality) => ({
        personality,
        percentage: total > 0 ? Math.round((scores[personality] / total) * 100) : 0,
        ...personalityData[personality],
      }))
      .sort((a, b) => b.percentage - a.percentage);
    return results;
  };

  // Welcome Screen
  if (quizState === "welcome") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6">
        <div className="max-w-xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
            Discover Your{" "}
            <span className="text-amber-500">Coffee Personality</span>
          </h1>
          <p className="text-zinc-400 text-lg mb-10">
            Answer 5 quick questions to find out which coffee matches your vibe.
          </p>
          <button
            onClick={handleStart}
            className="px-8 py-4 bg-amber-500 text-black font-semibold text-lg rounded-lg hover:bg-amber-400 transition-colors"
          >
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  // Quiz Questions
  if (quizState === "quiz") {
    const question = questions[currentQuestion];
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-2xl">
          {/* Progress */}
          <div className="mb-8 text-center">
            <span className="text-amber-500 font-medium">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <div className="mt-3 h-1 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-500 transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
            {question.question}
          </h2>

          {/* Answers */}
          <div className="space-y-4">
            {question.answers.map((answer, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(answer.personality)}
                className="w-full p-5 text-left bg-zinc-900 border-2 border-zinc-800 rounded-xl hover:border-amber-500 transition-colors group"
              >
                <span className="text-2xl mr-4">{answer.icon}</span>
                <span className="text-lg group-hover:text-amber-500 transition-colors">
                  {answer.text}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Results
  const results = calculateResults();
  const topResult = results[0];

  return (
    <div className="min-h-screen flex flex-col items-center px-6 py-12">
      <div className="w-full max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-3 text-center">
          Your Coffee Personality
        </h2>
        <p className="text-zinc-400 text-center mb-10">
          Here&apos;s what your answers reveal about you
        </p>

        {/* Results List */}
        <div className="space-y-4">
          {results.map((result, index) => (
            <div
              key={result.personality}
              className={`p-6 rounded-xl border-2 transition-all ${
                index === 0
                  ? "bg-zinc-900 border-amber-500"
                  : "bg-zinc-900/50 border-zinc-800"
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3
                    className={`text-xl font-bold ${
                      index === 0 ? "text-amber-500" : "text-white"
                    }`}
                  >
                    {result.name}
                  </h3>
                  <p className="text-zinc-400 text-sm mt-1">{result.tagline}</p>
                </div>
                <span
                  className={`text-2xl font-bold ${
                    index === 0 ? "text-amber-500" : "text-zinc-500"
                  }`}
                >
                  {result.percentage}%
                </span>
              </div>
              <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    index === 0 ? "bg-amber-500" : "bg-zinc-600"
                  }`}
                  style={{ width: `${result.percentage}%` }}
                />
              </div>
              <p className="mt-3 text-zinc-300">
                <span className="text-zinc-500">Your drink:</span> {result.coffee}
              </p>
            </div>
          ))}
        </div>

        {/* Retake Button */}
        <div className="mt-10 text-center">
          <button
            onClick={handleRetake}
            className="px-8 py-4 border-2 border-zinc-700 text-white font-semibold text-lg rounded-lg hover:border-amber-500 hover:text-amber-500 transition-colors"
          >
            Retake Quiz
          </button>
        </div>
      </div>
    </div>
  );
}
