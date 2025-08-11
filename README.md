# 🧮 Two Operand Calculator – Simple Arithmetic Tool

A clean and intuitive calculator application built with **HTML5**, **Tailwind CSS**, and **JavaScript**.  
Perform basic arithmetic operations with a sleek dark theme interface designed for optimal user experience across all devices.

Crafted by **[Stephen William G. De Jesus](https://www.facebook.com/stephenwilliam.dejesus.5/)**, this project demonstrates modern UI design, mathematical operations handling, and responsive calculator functionality.

---

## 📸 Preview  

### 🎞️ Live Interaction (GIF)  
![Calculator App GIF](images/demo.gif)

### 🖼️ Application Screenshot  
![Calculator App Screenshot](images/demo.png)

---

## 🌐 Live Demo  
[View Live Demo](https://bogiiiie.github.io/16-javascript-two-operand-calculator/)

---

## ✨ Features

- 🔢 **Basic Arithmetic Operations** – Addition, subtraction, multiplication, division, and modulus
- 🖥️ **Large Display** – Easy-to-read monospace font with right-aligned numbers
- ⌫ **Backspace Function** – Remove the last entered digit with backspace button
- ±️ **Sign Toggle** – Switch between positive and negative numbers instantly
- 🔄 **Chained Calculations** – Perform consecutive operations without clearing
- 🚫 **Error Handling** – Division by zero protection with clear error messages
- 📱 **Fully Responsive** – Optimized for desktop, tablet, and mobile devices
- ♿ **Accessibility Ready** – ARIA labels, semantic HTML, and keyboard navigation
- 🎨 **Modern Dark Theme** – Sleek gray design with orange accent buttons
- ⌨️ **Touch Friendly** – Large buttons perfect for touchscreen devices

---

## 🖥️ How to Use

1. **Enter Numbers** – Click digit buttons (0-9) to input numbers
2. **Select Operation** – Choose from +, −, ×, ÷, or % operations
3. **Enter Second Number** – Input the second operand for calculation
4. **Get Result** – Press "=" to calculate and display the result
5. **Chain Operations** – Continue calculations using the previous result
6. **Special Functions:**
   - **C** – Clear all and reset calculator
   - **⌫** – Backspace (remove last digit)
   - **±** – Toggle positive/negative sign
   - **.** – Add decimal point

---

## 🧮 Supported Operations

```
Addition       (+)    Example: 5 + 3 = 8
Subtraction    (−)    Example: 10 − 4 = 6
Multiplication (×)    Example: 7 × 8 = 56
Division       (÷)    Example: 15 ÷ 3 = 5
Modulus        (%)    Example: 10 % 3 = 1
```

**Error Handling:** Division by zero returns "Error" instead of crashing

---

## 🛠️ Built With

- [HTML5](https://developer.mozilla.org/en-US/docs/Web/Guide/HTML/HTML5) – Semantic structure with ARIA accessibility
- [Tailwind CSS](https://tailwindcss.com/) – Utility-first styling and responsive grid layout  
- [JavaScript ES6+](https://developer.mozilla.org/en-US/docs/Web/JavaScript) – Calculation logic and DOM manipulation
- [Font Awesome 6.5.2](https://fontawesome.com/) – Social media icons
- [Google Material Icons](https://fonts.google.com/icons) – Backspace symbol
- [Google Fonts](https://fonts.google.com/) – Material Symbols for UI enhancement

---

## 📁 Project Structure

```
two-operand-calculator/
├── index.html          # Main HTML structure
├── script.js           # JavaScript calculation logic
├── output.css          # Tailwind CSS compiled styles
└── images/
    ├── demo.gif        # Live interaction demo
    └── demo.png        # Application screenshot
```

---

## 🚀 Getting Started

To run this project locally:

```bash
git clone https://github.com/bogiiiie/two-operand-calculator.git
cd two-operand-calculator
open index.html
```

No build process required — just open `index.html` in your browser!

---

## 🎯 Core Functions

### Number Input Functions
- `appendNumber(button)` – Adds clicked number to display
- `backspace()` – Removes last character from display
- `toggleSign()` – Multiplies current value by -1 for sign change

### Operation Functions
- `storeOperand()` – Saves current display value as first or second operand
- `storeOperator(button)` – Stores selected operation and clears display
- `calculateResult()` – Performs arithmetic based on stored values

### Display Functions
- `clearDisplay()` – Clears only the display value
- `reset()` – Complete calculator reset (display, operands, operator)
- `displayResult()` – Shows calculation result and prepares for next operation

### State Variables
```javascript
let firstOperand;       // First number in calculation
let secondOperand;      // Second number in calculation  
let operator;           // Selected operation (+, -, *, /, %)
let result;             // Calculation result
```

---

## ♿ Accessibility Features

- 🏷️ **ARIA Labels** – Descriptive labels for all buttons and display
- 📢 **Semantic HTML** – Proper button roles and navigation structure
- ⌨️ **Keyboard Navigation** – Full tab-through functionality
- 🎯 **Focus Management** – Clear focus indicators on interactive elements
- 📱 **Touch Targets** – Large 64px buttons for easy mobile interaction
- 🔊 **Screen Reader Support** – Meaningful button labels and roles
- 🎨 **High Contrast** – Sufficient color contrast for readability

---

## 📱 Responsive Design

### Layout Specifications
- **Container:** Fixed max-width of 380px for optimal button size
- **Button Grid:** 4-column CSS Grid with consistent 14px gaps
- **Button Size:** 64px height with rounded corners (32px border-radius)
- **Display:** Full-width input with large 24px font size

### Breakpoint Behavior
- **Mobile (< 380px)** – Full-width container with proper touch targets
- **Tablet & Desktop** – Centered calculator with optimal button spacing
- **All Devices** – Consistent button size and responsive text scaling

---

## 🎨 Design System

### Color Palette
- **Background:** `bg-gray-900` – Dark primary background
- **Calculator Body:** `bg-gray-800` – Secondary dark container
- **Display:** `bg-gray-900` – Input field background
- **Number Buttons:** `bg-gray-600` – Standard button color
- **Operation Buttons:** `bg-orange-600` – Accent color for operators
- **Text:** `text-white` – High contrast white text
- **Border:** `ring-gray-700` – Subtle border accents

### Button States
- **Hover:** Lighter shade transition (`hover:bg-gray-500`)
- **Active:** Scale down effect (`active:scale-95`) + color change
- **Focus:** Visible focus rings for keyboard navigation
- **Transitions:** Smooth 150ms transitions for all interactions

---

## ⚡ Calculator Logic

### Operation Flow
1. **Number Entry** → Appends digits to display
2. **Operator Selection** → Stores first operand and clears display
3. **Second Number** → User enters second operand
4. **Equals Press** → Calculates result and displays output
5. **Chain Operations** → Result becomes first operand for next calculation

### Error Prevention
```javascript
// Division by zero protection
result = (secondOperand == 0) ? `Error` : firstOperand / secondOperand;
```

### Memory Management
- Automatic state cleanup after each calculation
- Proper variable reset on calculator clear
- Chained calculation support with result persistence

---

## 🔗 Connect with Me

- 💻 **GitHub:** [@bogiiiie](https://github.com/bogiiiie)
- 📘 **Facebook:** [Stephen William De Jesus](https://www.facebook.com/stephenwilliam.dejesus.5/)
- 📷 **Instagram:** [@stephenwilliamdejesus](https://instagram.com/stephenwilliamdejesus)

---

## 👨‍💻 Author

Created by **Stephen William G. De Jesus**

---

## 📄 License

© 2025 All rights reserved. Created by Stephen William G. De Jesus.

---

## 🚀 Future Enhancements

- 📊 **Scientific Functions** – Add trigonometric and logarithmic functions
- 🧠 **Memory Functions** – M+, M-, MR, MC memory operations
- 📈 **History Log** – Display previous calculations in a sidebar
- 🎨 **Theme Switcher** – Multiple color themes and customization options
- ⌨️ **Keyboard Input** – Full keyboard support for number and operation entry
- 📱 **PWA Support** – Install as standalone mobile application
- 🔊 **Sound Effects** – Audio feedback for button presses
- 📐 **Advanced Operations** – Square root, power, factorial functions
- 💾 **Settings Storage** – Save user preferences across sessions
- 🌐 **Multi-language** – Support for different number formats and languages

---

## 🔥 Technical Specifications

| Feature | Implementation |
|---------|----------------|
| **Operation Types** | Addition, Subtraction, Multiplication, Division, Modulus |
| **Number Format** | Floating-point with JavaScript Number precision |
| **Display Capacity** | Limited by input field width (responsive) |
| **Error Handling** | Division by zero protection |
| **Button Layout** | 4×5 grid (20 buttons total) |
| **Responsive Design** | Mobile-first approach with touch optimization |
| **Browser Support** | Modern browsers with ES6+ support |
| **Accessibility** | WCAG 2.1 AA compliant |

---

## 🧪 Browser Compatibility

- ✅ **Chrome** 90+
- ✅ **Firefox** 88+  
- ✅ **Safari** 14+
- ✅ **Edge** 90+
- ✅ **Mobile browsers** (iOS Safari, Chrome Mobile, Samsung Internet)
- ✅ **Internet Explorer** Not supported (uses modern CSS Grid)

---

## 📋 Testing Checklist

- [ ] All number buttons (0-9) append correctly
- [ ] Decimal point functionality works
- [ ] All arithmetic operations calculate accurately
- [ ] Division by zero shows "Error" message
- [ ] Backspace removes last digit properly
- [ ] Sign toggle switches positive/negative
- [ ] Clear button resets all calculator state
- [ ] Chained calculations work correctly
- [ ] Responsive design on all device sizes
- [ ] Keyboard navigation and accessibility features
- [ ] Button hover and active states function properly
