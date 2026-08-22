plugins { id("com.android.application"); id("org.jetbrains.kotlin.android") }
android { namespace="com.verix.wallet"; compileSdk=35; defaultConfig { applicationId="com.verix.wallet"; minSdk=26; targetSdk=35; versionCode=13; versionName="13.0.0" } }
dependencies { implementation("androidx.core:core-ktx:1.15.0"); implementation("androidx.activity:activity-compose:1.10.1"); implementation("androidx.compose.ui:ui:1.7.8"); implementation("androidx.compose.material3:material3:1.3.1"); implementation("androidx.biometric:biometric:1.1.0") }
