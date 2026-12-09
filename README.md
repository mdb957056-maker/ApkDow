# ApkDow

HTML / ZIP / PHP (শুধু HTML অংশ) / যেকোনো ফাইল থেকে ফোনেই APK বানিয়ে ইনস্টল করার অ্যাপ।

## কীভাবে কাজ করে
1. `template` মডিউল = একটি খালি WebView অ্যাপ (`assets/www/index.html` লোড করে)।
2. Gradle বিল্ডের সময় সেই APK `ApkDow`-এর ভেতরে `template.apk` হিসেবে ঢোকে।
3. ফোনে ফাইল বাছাই করলে ApkDow ম্যানিফেস্টে প্যাকেজ/নাম বদলায়, ফাইলগুলো `assets/www`-এ বসায়,
   `apksig` দিয়ে সাইন করে এবং ইনস্টলার খুলে দেয়।

## APK বানানোর উপায়
- **Android Studio:** ফোল্ডারটি Open করুন → Build > Build APK(s) (`app-debug.apk`)।
- **কমান্ড লাইন:** `gradle :app:assembleDebug` (JDK 17 + Android SDK লাগবে)।
- **শুধু ফোন থেকে:** GitHub-এ নতুন রিপো বানিয়ে এই ফোল্ডার আপলোড করুন → Actions ট্যাবে
  "Build ApkDow" চলবে → Artifacts থেকে `ApkDow` ডাউনলোড করুন।

## সীমাবদ্ধতা
- PHP ফোনে চলে না (সার্ভার-সাইড ভাষা); শুধু HTML/CSS/JS কাজ করে।
- সব তৈরি অ্যাপ একই সাইনিং কী (`assets/key.pk8`, `cert.der`) দিয়ে সাইন হয়। নিজের কী চাইলে ফাইল দুটি বদলান।
- তৈরি অ্যাপের আইকন ডিফল্ট (template-এর `ic_launcher.xml` বদলে পাল্টানো যায়)।
