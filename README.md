<img width="1850" height="1036" alt="Screenshot from 2026-07-16 19-31-21" src="https://github.com/user-attachments/assets/03c7ed06-1564-4322-90ae-cb04ea4da49f" />
# Coupon Engine App

A React Native and Expo app for browsing coupons, viewing coupon details, validating a coupon against a mock cart, and managing applied coupons for the current session.

## GitHub Repository

Add your GitHub repository link here:

```text
https://github.com/your-username/coupon-engine-app
```

## Setup Instructions

Install dependencies:

```bash
npm install
```

Run the app:

```bash
npm start
```

You can open the app with Expo Go, Android emulator, iOS simulator, or web from the Expo terminal.

Useful commands:

```bash
npm run android
npm run ios
npm run web
npm run test:smoke
npm run export:web
```

## Main Features

- Browse all available coupons from a mock API.
- Search coupons by code or description.
- Filter coupons by Percentage Off, Flat Discount, and Free Shipping.
- View full coupon details.
- Copy coupon code to clipboard.
- Validate coupon code against cart total.
- Show discount amount and final price when valid.
- Show clear error messages when invalid or expired.
- Apply coupons in the current session.
- Remove applied coupons.

## Screenshots


### 1. Displaying All Coupons

<img width="1850" height="1036" alt="Screenshot from 2026-07-16 19-31-21" src="https://github.com/user-attachments/assets/02a0b7c8-57ac-4c9f-ae9c-9cdf6b6586fe" />
<img width="1850" height="1036" alt="Screenshot from 2026-07-16 19-31-30" src="https://github.com/user-attachments/assets/41c407bd-37a2-4eb1-9f73-69af2e6bade3" />


### 2. Validate Page

<img width="1850" height="1036" alt="Screenshot from 2026-07-16 19-34-08" src="https://github.com/user-attachments/assets/6474b37a-c719-4c1a-9839-8bfd0e004dcb" />


### 3. Applied Page
<img width="1850" height="1036" alt="Screenshot from 2026-07-16 19-34-28" src="https://github.com/user-attachments/assets/920287b0-c73b-4f71-8202-bc18f221a04d" />



## Project Structure

```text
src/
├── components/      Reusable UI components
├── navigation/      Navigation setup
├── screens/         App screens
├── services/        Mock API and applied-coupon context
├── utils/           Validation and formatting helpers
└── theme.js         Shared colors, spacing, and styles
```

## Design Decisions

The app is split into screens, components, services, and utilities so each part has a clear job.

Screen files handle user flows. Reusable components keep the UI consistent. The mock API is kept in `src/services/couponApi.js` so it can be replaced later with real backend calls. Applied coupons are stored with React Context because the state is simple and only needs to live during the current app session.

Coupon validation is separated into `src/utils/validationUtils.js`. This keeps business logic away from the UI and makes it easier to test and reuse.

If this had a real backend, coupon validation and discount calculation should happen on the server. The frontend would send the coupon code and cart details, then display the backend result.

## AI Usage

I used OpenAI Codex as an AI-assisted development tool within my IDE to improve development speed, code quality, and project organization. AI was used as a development assistant, while all implementation decisions, testing, and final verification were performed manually.

### Example Prompts Used

```text
Build a React Native coupon engine app with list, detail, validation, and applied-coupon screens.
```

```text
Create a scalable folder structure using reusable components, custom hooks, and utility functions.
```

```text
Design a modern React Native UI with responsive layouts, clean typography, and reusable styling.
```

```text
Implement coupon validation logic based on expiry date, minimum order value, and coupon availability.
```

```text
Generate React Navigation setup with stack navigation and proper screen organization.
```

```text
Optimize the code by separating business logic from UI components and improving maintainability.
```

```text
Review this project against the Coupon Engine assignment requirements and identify any missing features.
```

```text
Simplify and improve the README for assignment submission while keeping it professional.
```

### How AI Was Used

AI assisted with:

- Creating the initial project structure.
- Designing reusable React Native components.
- Organizing files into scalable folders.
- Generating boilerplate React Native code.
- Improving UI layout and styling consistency.
- Writing helper functions and utility methods.
- Suggesting React hooks usage and state management improvements.
- Creating sample mock coupon data.
- Generating validation logic for coupons.
- Improving navigation flow between screens.
- Reviewing code quality and suggesting refactoring.
- Writing documentation and README content.
- Checking whether the implementation satisfied the assignment requirements.

### Manual Work Performed

Although AI accelerated development, I manually:

- Designed the final application flow.
- Implemented and verified coupon application logic.
- Fixed navigation issues between screens.
- Corrected coupon expiry dates and validation rules.
- Managed the applied coupon state.
- Customized the UI and improved user experience.
- Removed unnecessary generated code.
- Refactored components for better readability.
- Tested different coupon scenarios.
- Fixed bugs and runtime errors.
- Updated README content for clarity.
- Verified that all assignment requirements were fulfilled before submission.

### Development Approach

AI was used as a productivity tool rather than a replacement for software engineering decisions. Every AI-generated suggestion was reviewed, modified where necessary, tested within the application, and integrated only after confirming it met the project requirements and maintained clean, maintainable code.

### Outcome

Using AI significantly reduced development time while allowing greater focus on application architecture, user experience, testing, and code quality. The final project reflects manual engineering decisions supported by AI-assisted development..

## Validation

Smoke test:

```bash
npm run test:smoke
```

Web export check:

```bash
npm run export:web
```

Manual checks:

- Browse coupon list.
- Search and filter coupons.
- Open coupon details.
- Copy coupon code.
- Validate valid and invalid coupon codes.
- Apply and remove coupons.

## Notes

The app uses mock coupon data with a mix of active, expired, percentage, flat discount, and free shipping coupons.

This project was created for the React Native App Development Intern Coupon Engine case study assignment.
