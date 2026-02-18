import { useState } from 'react';
import { Modal } from '../shared/Modal';
import { Button } from '../shared/Button';
import { Card } from '../shared/Card';
import { mockQuizData } from '../../data/mockData';
import { CheckCircle2, XCircle } from 'lucide-react';

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function QuizModal({ isOpen, onClose }: QuizModalProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleSelectAnswer = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < mockQuizData.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    setShowResults(true);
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setShowResults(false);
    onClose();
  };

  const calculateScore = () => {
    let correct = 0;
    mockQuizData.questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correctAnswer) {
        correct++;
      }
    });
    return correct;
  };

  const question = mockQuizData.questions[currentQuestion];
  const score = calculateScore();
  const percentage = Math.round((score / mockQuizData.questions.length) * 100);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Portfolio Risk Assessment Quiz" size="lg">
      {!showResults ? (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">
              Question {currentQuestion + 1} of {mockQuizData.questions.length}
            </span>
            <div className="flex space-x-1">
              {mockQuizData.questions.map((_, index) => (
                <div
                  key={index}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${index === currentQuestion
                      ? 'bg-gold-500 scale-125'
                      : selectedAnswers[index] !== undefined
                        ? 'bg-navy-800'
                        : 'bg-gray-300'
                    }`}
                />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-navy-950 mb-4">{question.question}</h3>
            <div className="space-y-3">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleSelectAnswer(index)}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all ${selectedAnswers[currentQuestion] === index
                      ? 'border-gold-500 bg-gold-500/10'
                      : 'border-gray-200 hover:border-navy-200 bg-white'
                    }`}
                >
                  <div className="flex items-center">
                    <div
                      className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${selectedAnswers[currentQuestion] === index
                          ? 'border-gold-500 bg-gold-500'
                          : 'border-gray-300'
                        }`}
                    >
                      {selectedAnswers[currentQuestion] === index && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                    <span className="text-navy-900">{option}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <Button variant="outline" onClick={handlePrevious} disabled={currentQuestion === 0}>
              Previous
            </Button>
            {currentQuestion === mockQuizData.questions.length - 1 ? (
              <Button
                onClick={handleSubmit}
                disabled={selectedAnswers.length !== mockQuizData.questions.length}
              >
                Submit Quiz
              </Button>
            ) : (
              <Button onClick={handleNext} disabled={selectedAnswers[currentQuestion] === undefined}>
                Next
              </Button>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <Card className="p-6 bg-navy-gradient text-white border-0">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-2">Quiz Complete!</h3>
              <div className="text-5xl font-bold text-gold-400 mb-2">
                {score}/{mockQuizData.questions.length}
              </div>
              <p className="text-lg text-white/70">
                You scored {percentage}%
              </p>
              <div className="mt-4">
                {percentage >= 70 ? (
                  <div className="inline-flex items-center px-4 py-2 bg-green-500/20 text-green-300 rounded-full border border-green-500/30">
                    <CheckCircle2 size={20} className="mr-2" />
                    Great job! You've mastered this topic.
                  </div>
                ) : (
                  <div className="inline-flex items-center px-4 py-2 bg-orange-500/20 text-orange-300 rounded-full border border-orange-500/30">
                    <XCircle size={20} className="mr-2" />
                    Keep practicing to improve your understanding.
                  </div>
                )}
              </div>
            </div>
          </Card>

          <div className="space-y-4">
            <h4 className="font-semibold text-navy-950">Review Answers:</h4>
            {mockQuizData.questions.map((q, index) => {
              const isCorrect = selectedAnswers[index] === q.correctAnswer;
              return (
                <Card key={index} className="p-4">
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      {isCorrect ? (
                        <CheckCircle2 className="text-green-600" size={24} />
                      ) : (
                        <XCircle className="text-red-600" size={24} />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-navy-950 mb-2">{q.question}</p>
                      <p className="text-sm text-gray-600 mb-1">
                        Your answer: <span className={isCorrect ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>{q.options[selectedAnswers[index]]}</span>
                      </p>
                      {!isCorrect && (
                        <p className="text-sm text-gray-600 mb-2">
                          Correct answer: <span className="text-green-600 font-medium">{q.options[q.correctAnswer]}</span>
                        </p>
                      )}
                      <p className="text-sm text-gray-600 bg-navy-50 p-3 rounded-lg mt-2">
                        {q.explanation}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="flex justify-end">
            <Button onClick={handleReset}>Close</Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
