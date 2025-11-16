'use client'

import { useState } from 'react'

const storyScenes = [
  {
    text: "One bright morning, Officer Snowball stood proudly in the street and announced:",
    dialog: '"Today, NO one will break the law! Especially you two."',
    speaker: 'Officer Snowball',
    background: 'bg-gradient-to-b from-blue-300 to-blue-100'
  },
  {
    text: 'Ricky Rat fixed his giant gold chain and said:',
    dialog: '"Bro, I don\'t break laws… I break dance moves!"',
    speaker: 'Ricky Rat',
    background: 'bg-gradient-to-b from-orange-200 to-yellow-100'
  },
  {
    text: 'Gogo crossed his wings and complained:',
    dialog: '"I just want peace. Every day someone steals my corn!"',
    speaker: 'Gogo',
    background: 'bg-gradient-to-b from-green-200 to-green-100'
  },
  {
    text: 'Suddenly, a tiny SCREEECH! echoed behind them.',
    dialog: 'A mini scooter zoomed past—driven by a squirrel wearing sunglasses.',
    speaker: 'Narrator',
    background: 'bg-gradient-to-b from-purple-300 to-pink-200'
  },
  {
    text: 'The squirrel shouted:',
    dialog: '"Catch me if you can!"',
    speaker: 'Cool Squirrel',
    background: 'bg-gradient-to-b from-gray-300 to-gray-100'
  },
  {
    text: 'Officer Snowball gasped.',
    dialog: '"A criminal! Let\'s go!"',
    speaker: 'Officer Snowball',
    background: 'bg-gradient-to-b from-blue-400 to-blue-200'
  },
  {
    text: 'The chase begins!',
    dialog: 'Ricky tried to run but tripped over his own tail. Gogo tried to fly but only managed a tiny, awkward hop. Snowball sprinted with full energy… but stopped midway because he got distracted by a butterfly.',
    speaker: 'Narrator',
    background: 'bg-gradient-to-b from-red-200 to-orange-100'
  },
  {
    text: 'Meanwhile, the squirrel escaped easily.',
    dialog: 'All three stood in the street, out of breath and embarrassed.',
    speaker: 'Narrator',
    background: 'bg-gradient-to-b from-yellow-200 to-orange-200'
  },
  {
    text: 'Gogo sighed:',
    dialog: '"This town is doomed…"',
    speaker: 'Gogo',
    background: 'bg-gradient-to-b from-green-300 to-teal-200'
  },
  {
    text: 'Ricky smirked and said:',
    dialog: '"Nah bro… THIS is the entertainment!"',
    speaker: 'Ricky Rat',
    background: 'bg-gradient-to-b from-yellow-300 to-orange-200'
  },
  {
    text: 'And Officer Snowball proudly added:',
    dialog: '"Teamwork makes the dream work!"',
    speaker: 'Officer Snowball',
    background: 'bg-gradient-to-b from-blue-300 to-indigo-200'
  },
  {
    text: 'THE END',
    dialog: '🎬 Thanks for reading!',
    speaker: '',
    background: 'bg-gradient-to-b from-pink-300 to-purple-300'
  }
]

const characterEmojis: { [key: string]: string } = {
  'Officer Snowball': '⛄',
  'Ricky Rat': '🐀',
  'Gogo': '🦢',
  'Cool Squirrel': '🐿️',
  'Narrator': '📖'
}

export default function Home() {
  const [currentScene, setCurrentScene] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const nextScene = () => {
    if (currentScene < storyScenes.length - 1) {
      setIsAnimating(true)
      setTimeout(() => {
        setCurrentScene(currentScene + 1)
        setIsAnimating(false)
      }, 300)
    }
  }

  const prevScene = () => {
    if (currentScene > 0) {
      setIsAnimating(true)
      setTimeout(() => {
        setCurrentScene(currentScene - 1)
        setIsAnimating(false)
      }, 300)
    }
  }

  const restart = () => {
    setIsAnimating(true)
    setTimeout(() => {
      setCurrentScene(0)
      setIsAnimating(false)
    }, 300)
  }

  const scene = storyScenes[currentScene]

  return (
    <main className={`min-h-screen ${scene.background} transition-all duration-700 flex flex-col items-center justify-center p-4`}>
      <div className={`max-w-3xl w-full bg-white rounded-3xl shadow-2xl p-8 md:p-12 transform transition-all duration-300 ${isAnimating ? 'scale-95 opacity-0' : 'scale-100 opacity-100'}`}>
        {/* Character Emoji */}
        <div className="text-center mb-6">
          <span className="text-8xl animate-bounce inline-block">
            {characterEmojis[scene.speaker] || '✨'}
          </span>
        </div>

        {/* Speaker Name */}
        {scene.speaker && scene.speaker !== 'Narrator' && (
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-4">
            {scene.speaker}
          </h2>
        )}

        {/* Scene Text */}
        <p className="text-lg md:text-xl text-gray-700 text-center mb-6 leading-relaxed">
          {scene.text}
        </p>

        {/* Dialog */}
        <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 mb-8 border-l-4 border-purple-500">
          <p className="text-xl md:text-2xl font-semibold text-gray-800 text-center italic">
            {scene.dialog}
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-6">
          <div className="flex justify-center gap-2 mb-2">
            {storyScenes.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentScene
                    ? 'w-8 bg-purple-600'
                    : index < currentScene
                    ? 'w-2 bg-purple-400'
                    : 'w-2 bg-gray-300'
                }`}
              />
            ))}
          </div>
          <p className="text-center text-sm text-gray-600">
            Scene {currentScene + 1} of {storyScenes.length}
          </p>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center gap-4">
          <button
            onClick={prevScene}
            disabled={currentScene === 0}
            className="px-6 py-3 bg-gray-300 text-gray-700 rounded-full font-semibold hover:bg-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 active:scale-95"
          >
            ← Previous
          </button>

          {currentScene === storyScenes.length - 1 ? (
            <button
              onClick={restart}
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 active:scale-95"
            >
              🔄 Restart
            </button>
          ) : (
            <button
              onClick={nextScene}
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 active:scale-95"
            >
              Next →
            </button>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 text-center text-gray-700">
        <p className="text-sm">
          🎭 An interactive story by Officer Snowball & Friends
        </p>
      </div>
    </main>
  )
}
