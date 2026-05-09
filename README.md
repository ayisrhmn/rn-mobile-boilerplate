# RN Mobile Boilerplate with Gluestack-UI

A React Native boilerplate (using Expo) fully configured with [Gluestack-UI v3](https://gluestack.io/) and NativeWind (Tailwind CSS).

This project has been cleaned of the default Expo starter code and features an interactive mini-documentation sample screen showcasing several pre-installed UI Components.

## 🛠 Tech Stack & Libraries Used

- **[React Native](https://reactnative.dev/)**: The core framework for cross-platform mobile development.
- **[Expo](https://expo.dev/)**: Meta-framework and SDK to simplify React Native development.
- **[Expo Router](https://docs.expo.dev/router/introduction/)**: File-system based routing.
- **[Gluestack-UI v3](https://gluestack.io/)**: A modern, customizable, and accessible UI component library.
- **[NativeWind](https://www.nativewind.dev/)**: React Native styling using Tailwind CSS utility classes (part of the built-in gluestack-ui v3 integration).

---

## 🚀 How to Run the App

Make sure you have [Bun](https://bun.sh/) installed as your package manager.

1. **Install dependencies:**

   ```bash
   bun install
   ```

2. **Start the Development Server:**
   To run the app on the iOS Simulator:
   ```bash
   bun run ios
   ```
   Or for the Android Emulator:
   ```bash
   bun run android
   ```
   Or open the interactive Expo menu:
   ```bash
   bun run start
   ```

---

## 🧩 How to Add Gluestack-UI Components

Gluestack v3 uses a smart CLI approach where components are added modularly to your project folder (specifically in `components/ui/`). This gives you full control over the component code.

To add a new component (for example, if you want to add an `Alert` or `Modal`), simply run the following CLI command in your terminal:

```bash
bunx gluestack-ui add <component-name>
```

**Example of adding the Checkbox component:**

```bash
bunx gluestack-ui add checkbox
```

**Example of adding multiple components at once:**

```bash
bunx gluestack-ui add switch radio fab
```

Once added, the component files will appear in the `components/ui/` folder, and you can immediately import them into your screens!

---

## 📚 Important Documentation Links

If you need further reference on properties, styling, or available components, visit the official documentation:

- **Gluestack-UI Official Docs:** [https://gluestack.io/ui/docs/home/overview/introduction](https://gluestack.io/ui/docs/home/overview/introduction)
- **Expo Documentation:** [https://docs.expo.dev/](https://docs.expo.dev/)
