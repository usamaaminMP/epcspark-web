# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### yarn start

Runs the app in development mode.
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.
You may also see any lint errors in the console.

### yarn test

Launches the test runner in interactive watch mode.
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information..

### yarn build

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified, and the filenames include the hashes.
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

# EPCAI Website details

A modern, responsive website for EPCAI built with React and Bootstrap. The website showcases EPCAI's features, pricing plans, and provides easy access to downloads and contact information.

## Features

- Responsive design using Bootstrap's 12-grid system
- Modern UI with smooth animations and transitions
- Interactive components and smooth scrolling
- Mobile-first approach
- Optimized performance
- Firebase Hosting for reliable deployment

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v16.0.0 or higher)
- Yarn (v1.22.0 or higher)
- Git

## Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/epcai-website.git
cd epcai-website
```

2. Install dependencies:

```bash
yarn install
```

3. Start the development server:

```bash
yarn start
```

# nvm use 22

The website will be available at `http://localhost:3000`

## Firebase Setup and Deployment

### 1. Install Firebase Tools

```bash
yarn global add firebase-tools
```

### 2. Login to Firebase

```bash
firebase login
```

This will open a browser window for you to authenticate with your Google account.

### 3. Initialize Firebase in your project

```bash
firebase init
```

During initialization:

- Select "Hosting" when prompted for features
- Select your Firebase project
- Use "build" as your public directory
- Configure as a single-page app: Yes
- Set up automatic builds and deploys with GitHub: No (unless you want to set up CI/CD)

### 4. Build your project

```bash
yarn build
```

### 5. Deploy to Firebase

```bash
firebase deploy
```

After deployment, Firebase will provide you with a hosting URL where your site is live.

### Additional Firebase Commands

- View deployment history:

```bash
firebase hosting:history
```

- Deploy only hosting:

```bash
firebase deploy --only hosting
```

- Serve your site locally:

```bash
firebase serve
```

## Project Structure

```
epcai-website/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── assets/
│   │   └── images/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Home.jsx
│   │   ├── Features.jsx
│   │   ├── HowItWorks.jsx
│   │   ├── Pricing.jsx
│   │   ├── Downloads.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── App.css
│   └── index.js
├── package.json
├── firebase.json
├── .firebaserc
└── README.md
```

## Available Scripts

- `yarn start` - Runs the app in development mode
- `yarn build` - Builds the app for production
- `yarn test` - Launches the test runner
- `yarn lint` - Runs ESLint to check code quality
- `yarn lint:fix` - Fixes ESLint issues automatically
- `yarn format` - Formats code using Prettier
- `yarn type-check` - Runs TypeScript type checking
- `yarn clean` - Removes build directory
- `yarn clean:all` - Removes build, node_modules, and cache
- `yarn clean:modules` - Removes node_modules directory
- `yarn clean:cache` - Removes cache directory

## Customization

The website uses CSS variables for easy customization. You can modify the following variables in `App.css`:

```css
:root {
  --primary-color: #33ce85;
  --secondary-color: #ffb800;
  --dark-bg: #0d121f;
  --text-color: #ffffff;
  --text-muted: rgba(255, 255, 255, 0.7);
}
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@epcai.com or join our Slack channel.

## Stripe Environment & Deployment Troubleshooting

If you see Stripe key or payment intent errors in production:

1. **Run the Stripe environment sanity check:**
   ```sh
   yarn stripe:check
   ```
   or
   ```sh
   bash scripts/stripe-env-check.sh
   ```
2. **Ensure only `.env` (with the live key) is present during production build.**
3. **Clean all build artifacts and caches:**
   ```sh
   yarn clean:all
   ```
4. **Rebuild and redeploy:**
   ```sh
   yarn build
   firebase deploy --only hosting
   ```
5. **Check the browser console for the correct Stripe key.**
6. **Monitor backend logs for Stripe key verification:**
   ```sh
   firebase functions:log --only createPaymentIntent
   ```

For more, see:

- [STRIPE_ENV_SANITY_CHECK.md](./STRIPE_ENV_SANITY_CHECK.md)
- [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
- [TESTING_GUIDE.md](./TESTING_GUIDE.md)

## Deployment Instructions

### Environment Setup

- For **local testing**, use `NODE_ENV=development` (this loads `.env.test`).
- For **production**, use `NODE_ENV=production` (this loads `.env.live`).

### Example Commands

**Local Testing:**

```
NODE_ENV=development firebase emulators:start
```

**Production Deployment:**

```
NODE_ENV=production firebase deploy
```

Make sure you have the appropriate environment files (`.env.test` and `.env.live`) in your `functions` directory.

## Running the Firebase Emulator and Testing Cloud Functions

This section explains how to run the Firebase Functions emulator locally and test the Stripe payment integration.

### Prerequisites

- Node.js (v16 or higher, v22 recommended)
- Yarn
- Firebase CLI (`yarn global add firebase-tools`)
- Stripe secret key (add to `.env.live` and `.env.test` in `functions/` directory)

### 1. Install Dependencies

In the project root:

```bash
yarn install
```

In the `functions` directory:

```bash
cd functions
yarn install
```

### 2. Set Up Environment Variables

In the `functions` directory, create two files: `.env.live` and `.env.test` with the following content:

```env
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
```

Replace `sk_test_your_stripe_secret_key_here` with your actual Stripe secret key.

### 3. Set the Active Firebase Project

In the project root:

```bash
firebase use epc-ai-project
```

### 4. Start the Firebase Functions Emulator

From the project root (`epcai-website`):

```bash
firebase emulators:start --only functions --project epc-ai-project
```

You should see output like:

```
✔  functions: Loaded functions definitions from source: createPaymentIntent.
✔  functions[us-central1-createPaymentIntent]: http function initialized (http://127.0.0.1:5001/epc-ai-project/us-central1/createPaymentIntent).
```

### 5. Test the Cloud Function

In a new terminal, run:

```bash
curl -X POST http://127.0.0.1:5001/epc-ai-project/us-central1/createPaymentIntent \
  -H "Content-Type: application/json" \
  -d '{"amount": 1000, "currency": "usd"}'
```

You should receive a response with a `clientSecret` and `paymentIntentId`.

### 6. Emulator UI

You can view the Emulator UI at [http://localhost:4000](http://localhost:4000) to monitor the status of your emulators.

---

This section helps you develop and test your Firebase Cloud Functions and Stripe integration locally before deploying to production.

# Clears cache

rm -rf build/ && rm -rf node_modules/.cache
