# Basic Calculator

A modern, cartoonish calculator web application built with HTML, CSS, and JavaScript. Features a soft pastel design with neumorphism-inspired elements, smooth animations, and a clean user interface.

![Calculator Preview](https://via.placeholder.com/400x500/f0f4f8/667eea?text=Basic+Calculator)

## Description

A fully functional basic calculator that performs arithmetic operations with a delightful, user-friendly interface. The calculator follows proper mathematical order of operations (BODMAS) and includes helpful features like memory functions, keyboard support, and error handling.

## Features

### Core Operations
- **Addition** (+)
- **Subtraction** (-)
- **Multiplication** (×)
- **Division** (÷)

### Mathematical Functions
- **Percentage** (%) - Calculate percentages
- **Square Root** (√) - Calculate square roots
- **BODMAS Support** - Follows proper order of operations

### Input Methods
- **Mouse/Touch** - Click buttons on screen
- **Keyboard Support** - Full keyboard input support

### Memory Functions
- **MC** - Memory Clear
- **MR** - Memory Recall
- **M+** - Memory Add
- **M-** - Memory Subtract
- Memory indicator shows when value is stored

### Error Handling
- Division by zero prevention
- Invalid expression detection
- Multiple decimal point prevention
- Input overflow protection

### UI/UX Features
- Soft pastel color palette
- Smooth hover and click animations
- Result calculation animation
- Error shake animation
- Responsive design (mobile, tablet, desktop)

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Styling with CSS variables, animations, flexbox, grid
- **JavaScript (ES6+)** - Modern JavaScript with clean module patterns
- **Google Fonts** - Nunito font family

## How to Run the Project

### Method 1: Direct File Opening
1. Navigate to the project folder
2. Open `index.html` in any modern web browser

### Method 2: Local Server
Using Python:
```bash
# Python 3
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

Using Node.js:
```bash
npx serve .
```

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `0-9` | Number input |
| `.` | Decimal point |
| `+` | Add |
| `-` | Subtract |
| `*` | Multiply |
| `/` | Divide |
| `Enter` or `=` | Calculate result |
| `Backspace` | Delete last digit |
| `Escape` | Clear all |
| `%` | Percentage |

## Extra Features Added

1. **Memory Functions** - Store and recall values during session
2. **Percentage Calculation** - Quick percentage calculations
3. **Square Root** - Calculate square roots
4. **Backspace** - Delete individual digits
5. **Input Overflow Protection** - Limits input to 15 characters
6. **Floating Point Precision** - Handles decimal calculations accurately
7. **Operator Highlighting** - Shows active operator
8. **Result Animation** - Visual feedback when calculating
9. **Error Animations** - Shake effect on errors

## Project Structure

```
basic-calculator/
├── index.html      # Main HTML structure
├── style.css       # All styling and animations
├── script.js       # Calculator logic
└── README.md       # This documentation
```

## Code Quality

- **Modular Design** - Separate functions for different operations
- **Clean Naming** - Descriptive variable and function names
- **Well Commented** - Every major section is documented
- **State Management** - Centralized state object for consistency
- **Event Listeners** - Proper event handling
- **No Global Pollution** - Clean scope management

## Browser Support

Works on all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Responsive Breakpoints

- **Mobile**: < 360px
- **Tablet**: 360px - 480px
- **Desktop**: > 480px

## Future Improvements

Possible enhancements for future versions:
- [ ] Scientific calculator functions (sin, cos, tan, log, etc.)
- [ ] History of calculations
- [ ] Copy/paste support
- [ ] Dark mode toggle
- [ ] Custom themes
- [ ] Sound effects
- [ ] Calculation history storage (localStorage)
- [ ] Keyboard shortcut customization

## License

This project is open source and available under the MIT License.

---

Created with care and a touch of whimsy! 🎨
