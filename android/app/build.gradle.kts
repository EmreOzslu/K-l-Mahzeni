plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

val vCode = (System.getenv("GITHUB_RUN_NUMBER") ?: "1").toInt()

android {
    namespace = "com.emre.kulmahzeni"
    compileSdk = 35
    defaultConfig {
        applicationId = "com.emre.kulmahzeni"
        minSdk = 26
        targetSdk = 35
        versionCode = vCode
        versionName = "1.6.$vCode-beta1"
    }
    signingConfigs {
        create("km") {
            storeFile = file("../km.keystore")
            storePassword = System.getenv("KM_KS_PASS") ?: "kulmahzeni"
            keyAlias = "km"
            keyPassword = System.getenv("KM_KS_PASS") ?: "kulmahzeni"
        }
    }
    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
            signingConfig = signingConfigs.getByName("km")
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }
    androidResources { noCompress += listOf("glb", "webp", "html") }
    lint { checkReleaseBuilds = false; abortOnError = false }
}

// Oyun dosyası APK'ya web beta dengesiyle girer (android/denge.mjs). Yama tutmazsa derleme durur.
val webBetaDengesi by tasks.registering(Exec::class) {
    workingDir = rootDir
    commandLine("node", "denge.mjs", file("src/main/assets/index.html").path)
}
tasks.named("preBuild") { dependsOn(webBetaDengesi) }

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("androidx.webkit:webkit:1.11.0")
}
