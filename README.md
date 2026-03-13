# Cloud-Native Service Booking Platform - Mobile App

A seamless, cross-platform mobile application for booking home maintenance services (AC repair, electrical, plumbing, etc.). Built with React Native, this app provides an intuitive user interface, secure authentication, and a smooth checkout experience integrated directly with a robust Spring Boot backend.

## 🚀 Tech Stack
* **React Native** (Cross-platform mobile framework)
* **JavaScript / TypeScript**
* **React Navigation** (App routing and flow)
* **Razorpay Mobile SDK** (Secure payment gateway integration)
* **Axios / Fetch API** (RESTful communication with the backend)

## ✨ Key Features
* **Cross-Platform Compatibility:** Runs smoothly on both Android and iOS devices from a single codebase.
* **Seamless Booking Flow:** Intuitive UI for browsing service categories and scheduling appointments.
* **Secure Checkout:** Native integration with Razorpay for safe, real-time payment processing.
* **Token-Based Security:** Handles JWTs from the backend to maintain secure user sessions.

## 🛠️ Prerequisites
To run this project locally, you will need:
* Node.js and npm (or Yarn)
* React Native CLI or Expo CLI
* Android Studio (for Android emulator) or Xcode (for iOS simulator)
* The Backend Spring Boot Server running locally

## ⚙️ Local Setup & Configuration

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/yourusername/your-frontend-repo-name.git](https://github.com/yourusername/your-frontend-repo-name.git)
   ```
2. **Install Dependencies:**
   Navigate into the project directory and install the required packages:
   ```bash
   npm install
   ```
3. **Environment Variables:**
   Create a `.env` file in the root directory to store your API endpoints and public keys securely:
   ```env
   API_BASE_URL=http://localhost:8080/api
   RAZORPAY_KEY_ID=Your_Razorpay_Key_Id
   ```
4. **Run the Application:**
   Start the Metro Bundler and launch the app:
   **For Android:**
   ```bash
   npx react-native run-android
   ```
   **For iOS:**
   ```bash
   npx react-native run-ios
   ```
   ```bash
   npx react-native run-ios
   ```
