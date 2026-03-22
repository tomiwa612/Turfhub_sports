# TurfHub — Player Registration App

A clean and modern React Native (Expo) mobile app that allows players to register for TurfHub football sessions.

---

## Screens

| Registration                                           | Confirmation                                    |
| ------------------------------------------------------ | ----------------------------------------------- |
| Animated form with input fields and position selection | Success screen showing submitted player details |

---

## Features

* **Player Registration** — Collect name, email, and preferred playing position (Goalkeeper, Defender, Midfielder, Forward)
* **Form Validation** — Required fields and basic email validation
* **Local Persistence** — Data saved using AsyncStorage and pre-filled on return
* **Confirmation Screen** — Displays submitted details with option to edit
* **Modern UI/UX** — Gradient headers, clean layout, and smooth animations
* **Reusable Components** — InputField and PositionCard for better structure and maintainability
* **Graceful Fallback** — Handles unknown routes with a custom Not Found screen

---

## Tech Stack

| Tool                    | Purpose                                    |
| ----------------------- | ------------------------------------------ |
| Expo                    | React Native framework                     |
| Expo Router             | File-based navigation                      |
| React Hooks             | State management (`useState`, `useEffect`) |
| AsyncStorage            | Local data persistence                     |
| React Native Reanimated | Animations                                 |
| Expo Vector Icons       | Icons                                      |

---

## Project Structure

```
app/
  index.tsx            # Registration screen
  confirmation.tsx     # Confirmation screen
  +not-found.tsx       # Fallback for unknown routes

components/
  InputField.tsx       # Reusable input component
  PositionCard.tsx     # Position selection card
```

---

## Getting Started

### Install dependencies

```bash
npm install
```

### Start the app

```bash
npx expo start
```

---

## AI Assistance

ChatGPT was used to help refine the README and improve documentation clarity.
---

## Key Decisions

* Used **React state (`useState`)** instead of external libraries to keep the app simple
* Built reusable components to improve readability and reduce duplication
* Focused on clean UI and smooth user experience

---

## Future Improvements

* Stronger form validation
* Backend integration
* Improved accessibility
* More advanced animations

---

## License

MIT
