# Angular Bootstrap Tabs Project

This is an Angular project featuring Bootstrap styling with multi-page navigation, a primary button, and tab component.

## Features

- **Multi-Page Navigation**: Navigate between different pages using the top navigation bar
- **Home Page**:
  - **Primary Button**: A large, styled primary button
  - **Tab Component**: Contains 3 scrollable tab items
    - Tab 1: Contains 2 links, scrollable content, and 1 hidden action button
    - Tab 2: Contains 2 links, scrollable content, and 1 hidden action button  
    - Tab 3: Contains 2 links, scrollable content, and 1 hidden action button
  - **Scroll-Triggered Buttons**: Hidden buttons that appear with smooth animation when user scrolls down in tab content
  - **Custom Scrollbars**: Styled scrollbars for better user experience
- **Page 2**: Empty page ready for your custom content

## Technology Stack

- Angular 17
- Bootstrap 5.3
- TypeScript
- CSS3

## Getting Started

### Prerequisites

Make sure you have Node.js and npm installed on your machine.

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open your browser and navigate to `http://localhost:5802`

## Project Structure

```
src/
├── app/
│   ├── pages/
│   │   ├── home/
│   │   │   ├── home.component.html    # Home page template with tabs
│   │   │   ├── home.component.css     # Home page styling
│   │   │   └── home.component.ts      # Home page logic
│   │   └── page2/
│   │       ├── page2.component.html   # Page 2 template
│   │       ├── page2.component.css    # Page 2 styling
│   │       └── page2.component.ts     # Page 2 logic
│   ├── app.component.html    # Root template with navigation
│   ├── app.component.css     # Root component styling
│   ├── app.component.ts      # Root component logic
│   └── app.routes.ts         # Application routing configuration
├── index.html               # Main HTML file
├── main.ts                 # Bootstrap file with router setup
└── styles.css              # Global styles
```

## Usage

- Use the **navigation bar** to switch between Home and Page 2
- Click on the **Primary Button** for main actions
- Switch between tabs by clicking **Tab 1**, **Tab 2**, or **Tab 3**
- Each tab contains:
  - 2 clickable links at the top
  - Scrollable content area (400px height with custom scrollbar)
  - 1 hidden action button that appears when you scroll down (after 50px scroll)
- **Scroll Interaction**: Scroll down within any tab to reveal the hidden button with smooth animation
- The hidden buttons have hover effects and slide-in animations

## Development

To build the project for production:
```bash
npm run build
```

To run tests:
```bash
npm test
```