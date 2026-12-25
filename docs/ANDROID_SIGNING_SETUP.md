# Chemistry Lab Android signing (one-time setup)

The Android package can update an existing installation only when the new APK is signed with the same private signing key and keeps the same application ID. The current application ID is `com.chemistrylab.app`.

## Important

- Never commit a `.jks` / `.keystore` file or its passwords to this repository.
- If an APK already installed on a phone was signed with a different temporary CI debug key, it cannot be updated in place with a new key. A one-time uninstall/reinstall may be unavoidable.
- After the stable key is configured, keep a secure offline backup. Losing it prevents future in-place APK updates.

## Create a stable key (run once on a trusted computer)

Install a JDK that includes `keytool`, then run:

```bash
keytool -genkeypair -v -keystore chemlab-release.jks -alias chemlab -keyalg RSA -keysize 2048 -validity 10000
```

Choose and securely save the keystore password, key password, and alias (`chemlab`). Do not share passwords in chat.

## Add GitHub Actions repository secrets

Open the repository on GitHub:

Settings → Secrets and variables → Actions → New repository secret

Add these four secrets:

1. `CHEMLAB_KEYSTORE_BASE64`: Base64 text of the entire `chemlab-release.jks` file.
   - macOS/Linux: `base64 -w 0 chemlab-release.jks` (on macOS, use `base64 chemlab-release.jks | tr -d '\n'`)
   - Windows PowerShell: `[Convert]::ToBase64String([IO.File]::ReadAllBytes("chemlab-release.jks"))`
2. `CHEMLAB_STORE_PASSWORD`: keystore password.
3. `CHEMLAB_KEY_ALIAS`: `chemlab`.
4. `CHEMLAB_KEY_PASSWORD`: key password.

Then run the **Build Android APK** workflow manually. The workflow already reads these exact secret names and signs the debug APK with the persistent key when all four are present.

## Existing installation compatibility

The first APK signed with this new key will replace an existing installation only if that installation was signed with the same key. If Android reports a signature conflict, back up any app data you need, uninstall the old app once, and install the newly signed APK. Later APKs with the same key and a higher versionCode should install as updates without uninstalling.
