# Spendly — Google Play Store Upload Guide

Google Play Store requires a **signed Android App Bundle (`.aab`)** built and signed with your own private upload keystore. Because this machine does not have Java (JDK) or Android Studio installed, both ready-to-use packaging paths are prepared for you below.

---

## Option 1: Fastest (No Android Studio needed — PWABuilder)

Use the pre-built zip file: **`spendly-web-dist.zip`**

1. **Host the web app on HTTPS (free):**
   - Go to [Netlify Drop](https://app.netlify.com/drop) and drag **`spendly-web-dist.zip`** onto the page (or deploy `dist/` via Vercel / Cloudflare Pages).
   - Copy the generated `https://...` URL.
2. **Generate your Play Store `.aab`:**
   - Open [PWABuilder](https://www.pwabuilder.com/), paste your HTTPS URL, and click **Start**.
   - Click **Package For Stores → Android → Generate Package**.
   - Set Package ID (e.g. `com.spendly.expenses`), keep the signing option set to **New** (PWABuilder generates a keystore for you), and download the zip.
   - Inside that downloaded zip you will find **`app-release-signed.aab`**, ready to upload to Google Play Console.
   - **Important:** Save the generated `signing.keystore` and password somewhere safe — you need the same key for every future app update.

---

## Option 2: Native Offline Android App (Capacitor + Android Studio)

The complete Capacitor Android project is already generated in **`android/`**, pre-configured with:
- App name: `Spendly`
- Package ID: `com.spendly.expenses`
- Custom Spendly launcher icons across all Android densities (`mdpi` → `xxxhdpi` + adaptive icon)
- Bundled offline web assets from `dist/`

1. Install [Android Studio](https://developer.android.com/studio) (includes JDK and Android SDK).
2. Open the **`android/`** folder in Android Studio (or run `npm.cmd run cap:open`).
3. Wait for Gradle sync to finish.
4. Go to **Build → Generate Signed App Bundle / APK…**
5. Choose **Android App Bundle** → **Next**.
6. Click **Create new…** to create your upload keystore (back up the `.jks` file and passwords safely!).
7. Select the **`release`** build variant → **Create**.
8. Your signed file will be saved at:
   `android/app/release/app-release.aab`

Whenever you edit the web app later, refresh the Android assets with:
```powershell
npm.cmd run cap:sync
```

*(Before your first upload, you can change the package ID in both `capacitor.config.ts` and `android/app/build.gradle` if you want a custom domain-based ID.)*

---

## Google Play Console Upload Checklist

1. Create a **Google Play Developer account** ($25 one-time fee).
2. Click **Create app** → Name: `Spendly`, Default language: English, Type: App, Free/Paid.
3. Under **Release → Testing / Production**, upload your signed **`.aab`** file.
4. Upload store assets:
   - **App icon (512×512 PNG):** already generated at `public/icon-512.png`
   - **Feature graphic (1024×500 PNG):** create in Canva/Figma
   - **Phone screenshots:** at least 2 screenshots (e.g., Today + Budgets in light/dark mode)
5. **Privacy Policy URL & Data Safety:** Spendly stores all expense data **locally on the device** with no server, account, ads, or analytics — note this in your privacy policy and Data Safety form ("No data collected or shared").
