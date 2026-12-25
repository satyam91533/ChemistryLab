plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "com.chemistrylab.app"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.chemistrylab.app"
        minSdk = 23
        targetSdk = 35
        versionCode = 10
        versionName = "0.8.2"
    }

    val path = System.getenv("CHEMLAB_KEYSTORE_PATH")
    val storePass = System.getenv("CHEMLAB_STORE_PASSWORD")
    val alias = System.getenv("CHEMLAB_KEY_ALIAS")
    val keyPass = System.getenv("CHEMLAB_KEY_PASSWORD")
    if (!path.isNullOrBlank() && !storePass.isNullOrBlank() &&
        !alias.isNullOrBlank() && !keyPass.isNullOrBlank()) {
        val persistent = signingConfigs.create("persistent") {
            storeFile = file(path)
            storePassword = storePass
            keyAlias = alias
            keyPassword = keyPass
        }
        buildTypes.getByName("debug").signingConfig = persistent
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }
}
