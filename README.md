# 🍳 Digital Recipe Treasure Hunt

A fun, interactive web-based game where players solve culinary clues to unlock hidden cooking tips and discover a delicious recipe!

## 🎮 Game Overview

Players answer food-related riddles to progress through 7 levels. Each correct answer reveals a valuable cooking tip and earns points. Complete all clues to unlock the treasure recipe!

### Features

- 🍕 **7 Interactive Clues** - Solve fun food-related riddles
- ⏱️ **5-Minute Timer** - Race against the clock
- 💡 **Hint System** - Get help if you're stuck (-10 points)
- 🎵 **Sound Effects** - Audio feedback for correct/incorrect answers
- 🌙 **Dark Mode** - Toggle between light and dark themes
- 💾 **Auto-Save** - Progress saved automatically to localStorage
- 🏆 **Score System** - Earn points with time bonuses

## 🚀 How to Play

1. Open `index.html` in your browser
2. Click "Start Game" to begin
3. Read each clue and type your answer
4. Press Enter or click Submit to check your answer
5. Collect cooking tips and advance through all 7 clues
6. Complete the game to reveal your treasure recipe!

## 📁 Project Structure

```
Digitl Recipe/
├── index.html    # Main HTML structure
├── script.js     # Game logic and functionality
├── style.css     # Visual styling and animations
└── README.md     # This file
```

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables, animations
- **JavaScript** - Game logic, localStorage, Web Audio API

## 🎨 Design

- Colorful gradient theme with warm colors
- Fun food emojis throughout
- Smooth animations and transitions
- Responsive design for all screen sizes
- Dark mode support

## 📋 Game Mechanics

| Feature | Details |
|---------|---------|
| Total Clues | 7 |
| Base Score per Answer | 100 points |
| Time Bonus | timeLeft / 10 |
| Hint Penalty | -10 points |
| Time Limit | 5 minutes |
| Completion Bonus | 50 points |

## 🔧 Customization

### Adding New Clues

Edit the `gameData.clues` array in [`script.js`](script.js:5):

```javascript
{
    question: "Your riddle here",
    answer: "answer",
    hint: "Your hint here",
    reward: "Your cooking tip here"
}
```

### Changing the Final Recipe

Edit `gameData.finalRecipe` in [`script.js`](script.js:49):

```javascript
finalRecipe: {
    name: "Your Recipe Name",
    description: "Recipe description",
    ingredients: ["ingredient 1", "ingredient 2"],
    steps: ["step 1", "step 2"]
}
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 License

This project is for educational purposes.

---

Made with ❤️ for food lovers and puzzle enthusiasts!