
import React, { useState } from 'react';
import { Leaf, RefreshCw, ArrowRight, Sparkles } from 'lucide-react';
interface QuizQuestion {
  questionText: string;
  options: {
    answerText: string;
    value: number;
  }[];
}

// questions
const quizQuestions: QuizQuestion[] = [
  {
    questionText: 'How do you typically travel for short distances (under 3 miles)?',
    options: [
      { answerText: 'Walk or cycle', value: 1 },
      { answerText: 'Public transport', value: 3 },
      { answerText: 'Electric vehicle', value: 2 },
      { answerText: 'Gas/Diesel car', value: 10 },
    ],
  },
  {
    questionText: 'Which of these best describes your diet?',
    options: [
      { answerText: 'Vegan (no animal products)', value: 2 },
      { answerText: 'Vegetarian (no meat)', value: 4 },
      { answerText: 'Omnivore (a bit of everything)', value: 7 },
      { answerText: 'Meat-heavy (meat in most meals)', value: 10 },
    ],
  },
  {
    questionText: 'How conscious are you of your home energy use?',
    options: [
      { answerText: 'Very. I use energy-saving devices and turn everything off.', value: 3 },
      { answerText: 'Somewhat. I try my best when I remember.', value: 6 },
      { answerText: "Not much. I tend to leave lights and devices on.", value: 10 },
    ],
  },
  {
    questionText: 'What\'s your approach to shopping for clothes?',
    options: [
      { answerText: 'I rarely buy new and prefer second-hand or repairing.', value: 2 },
      { answerText: 'I buy new items a few times a year, when needed.', value: 5 },
      { answerText: 'I enjoy shopping frequently and follow the latest trends.', value: 10 },
    ],
  },
  {
    questionText: 'How do you manage your household waste?',
    options: [
      { answerText: 'I compost food scraps and recycle almost everything.', value: 2 },
      { answerText: 'I make sure to recycle all my recyclables.', value: 5 },
      { answerText: 'Most of it goes into the general trash bin.', value: 9 },
    ],
  },
  {
    questionText: 'How many round-trip flights do you take per year?',
    options: [
      { answerText: 'None, I prefer to travel by land', value: 1 },
      { answerText: '1-2 short-haul flights', value: 4 },
      { answerText: '1-2 long-haul flights', value: 8 },
      { answerText: 'More than 2 long-haul flights', value: 12 },
    ],
  },
  {
    questionText: 'How would you describe your water usage habits at home?',
    options: [
      { answerText: 'Very conservative (short showers, full laundry loads, etc.)', value: 2 },
      { answerText: 'Average (I am mindful but could do more)', value: 5 },
      { answerText: 'High (long showers, frequent baths, small laundry loads)', value: 8 },
    ],
  },
  {
    questionText: 'When buying electronics or appliances, what is your main priority?',
    options: [
      { answerText: 'Longevity and repairability', value: 2 },
      { answerText: 'A high energy efficiency rating', value: 3 },
      { answerText: 'The lowest price and latest features', value: 7 },
      { answerText: 'I upgrade to the newest model frequently', value: 10 },
    ],
  },
];

//tips
const genericTips = [
  {
    title: 'Reduce, Reuse, Recycle',
    description: 'Prioritize reducing consumption, then reuse items, and finally, recycle correctly to minimize landfill waste.',
  },
  {
    title: 'Conserve Energy at Home',
    description: 'Switch to LED bulbs, unplug electronics when not in use, and use energy-efficient appliances to lower your carbon footprint.',
  },
  {
    title: 'Choose Sustainable Transport',
    description: 'Whenever possible, opt for walking, cycling, or public transport over driving a car to reduce emissions.',
  },
];

export default function Quiz() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const handleAnswerClick = (value: number, index: number) => {
    setSelectedOption(index);
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = value;
    setAnswers(newAnswers);
  };

  const handleNextClick = () => {
    if (selectedOption === null) return;

    const isLastQuestion = currentQuestionIndex === quizQuestions.length - 1;
    if (isLastQuestion) {
      setShowResults(true);
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOption(null);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setShowResults(false);
    setSelectedOption(null);
  };

  const progressPercentage = showResults ? 100 : (currentQuestionIndex / quizQuestions.length) * 100;

  const getResults = () => {
    const totalScore = answers.reduce((sum, value) => sum + value, 0);

    // min score: 15, max verstappen score: 79
    if (totalScore <= 28) {
      return {
        title: "Eco Champion",
        description: "Fantastic! Your choices reflect a deep commitment to sustainability. You're a true leader in low-impact living. Keep up the amazing work!",
      };
    }
    if (totalScore <= 50) {
      return {
        title: "Conscious Consumer",
        description: "Great work! You're making thoughtful choices for the planet. There's a solid foundation here, and with a few more tweaks, you can make an even bigger impact.",
      };
    }
    return {
      title: "Room for Improvement",
      description: "This is your starting line. Your current habits have a high environmental impact, but identifying this is a crucial first step. Let's explore the simple, effective changes you can make today.",
    };
  };

  const results = showResults ? getResults() : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr,0.8fr] gap-12 items-start">
      <div data-animate="fade-in-right" className="bg-white text-gray-900 p-6 sm:p-10 rounded-3xl w-full border border-gray-200/60 min-h-[600px] flex flex-col">
        {showResults && results ? (
          <div className="flex-grow flex flex-col justify-center">
            <div className="text-center transition-all duration-500 ease-in-out py-8 reveal-stagger">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                <Sparkles className="h-10 w-10 text-brand-green" strokeWidth={2} />
              </div>
              <h2 className="text-4xl font-extrabold mb-3 text-brand-green">{results.title}</h2>
              <p className="text-gray-600 mb-8 text-lg max-w-xl mx-auto">{results.description}</p>

              <div className="text-left my-10 space-y-4">
                <h3 className="text-xl font-bold text-gray-800 px-1">Some General Tips:</h3>
                {genericTips.map((tip, index) => (
                  <div key={index} className="bg-green-50/50 p-5 rounded-xl border border-green-200 flex items-start gap-4">
                    <div className="flex-shrink-0 bg-brand-green/10 text-brand-green p-3 rounded-full mt-1">
                      <Leaf className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 text-lg">{tip.title}</h4>
                      <p className="text-gray-600">{tip.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={handleRestartQuiz}
                className="inline-flex items-center gap-2 bg-gray-200 text-gray-900 font-semibold px-6 py-3 rounded-full hover:bg-gray-800 hover:text-white transition-colors shadow-md"
                aria-label="Restart the quiz"
              >
                <RefreshCw className="w-5 h-5" />
                Take Quiz Again
              </button>
            </div>
          </div>
        ) : (
          <div className="transition-all duration-500 ease-in-out">
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-semibold text-brand-green uppercase tracking-wider">
                  Question {currentQuestionIndex + 1}
                </span>
                <span className="text-sm font-bold text-gray-500">
                  {currentQuestionIndex + 1} / {quizQuestions.length}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5" role="progressbar" aria-valuenow={progressPercentage} aria-valuemin={0} aria-valuemax={100}>
                <div
                  className="bg-brand-green h-2.5 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
            </div>

            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-8 min-h-[64px] lg:min-h-[80px]">
              {quizQuestions[currentQuestionIndex].questionText}
            </h3>

            <div className="space-y-4 mb-10" role="group" aria-labelledby="question-heading">
              {quizQuestions[currentQuestionIndex].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerClick(option.value, index)}
                  className={`w-full text-left p-5 rounded-xl border-2 transition-all duration-200 text-lg text-gray-800 font-medium flex items-center gap-4 ${selectedOption === index
                    ? 'bg-green-50 border-brand-green ring-2 ring-green-500/20'
                    : 'bg-white border-gray-200 hover:border-gray-400'
                    }`}
                >
                  <span className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${selectedOption === index ? 'border-brand-green bg-brand-green' : 'border-gray-400'}`}>
                    {selectedOption === index && <div className="w-2 h-2 bg-white rounded-full"></div>}
                  </span>
                  {option.answerText}
                </button>
              ))}
            </div>

            <div className="flex justify-end mt-8">
              <button
                onClick={handleNextClick}
                disabled={selectedOption === null}
                className="inline-flex items-center gap-3 bg-brand-green text-white font-bold px-8 py-4 rounded-full hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed shadow-lg shadow-green-500/30 text-lg"
              >
                <span>{currentQuestionIndex === quizQuestions.length - 1 ? 'See My Results' : 'Next'}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>

      <div data-animate="fade-in-left" className="lg:sticky top-28">
        <div className="bg-gray-50 p-8 rounded-3xl border border-gray-200/60">
          <div className="relative mb-6 overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=2070&auto=format&fit=crop"
              alt="A lush, green landscape with a river winding through mountains"
              className="w-full h-64 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent rounded-2xl"></div>
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-3">Your Journey to a Greener Lifestyle</h3>
          <p className="text-gray-600 leading-relaxed mb-6">
            This quick quiz is the first step. By understanding your current footprint, you gain the power to make impactful, positive changes for our planet.
          </p>
          <div className="border-t border-gray-200 pt-5 flex items-center gap-4">
            <div className="bg-brand-green/10 text-brand-green p-3 rounded-full flex-shrink-0">
              <Leaf className="h-6 w-6" />
            </div>
            <div>
              <p className="font-semibold text-gray-700">Honest answers give the best results.</p>
              <p className="text-sm text-gray-500">Your results will provide personalized tips.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
