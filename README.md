# Nuar App
Controla tus gastos, construye tu futuro.

## 1. Publicar la web
1. Crea un repositorio público y sube TODO el contenido de esta carpeta (no la carpeta en sí).
2. Comprueba que exista `.github/workflows/apk.yml`. Si no subió (es una carpeta oculta), usa Add file > Create new file, escribe esa ruta y pega el contenido.
3. Settings > Pages > Deploy from a branch > main > / (root) > Save.

## 2. Crear el APK (Android)
1. Pestaña Actions > Crear APK > Run workflow.
2. Al terminar en verde, descarga **nuar-apk** (abajo, en Artifacts) y descomprímelo.
3. Pasa `app-debug.apk` al teléfono y permite instalar apps desconocidas.

Es un APK de prueba: para instalar una compilación nueva quizá debas desinstalar la anterior (se borran los datos).

## 3. iPhone
iOS no usa APK. Sin Mac: abre la web en Safari > Compartir > Añadir a pantalla de inicio.

App nativa (requiere Mac con Xcode; para distribuirla, cuenta Apple Developer):

    npm ci
    npm run www
    npx cap add ios
    npx capacitor-assets generate --ios
    npx cap sync ios
    npx cap open ios

En Xcode elige tu equipo de firma y ejecuta en tu iPhone.

## Antes de publicar en tiendas
La cuenta y los datos viven solo en el dispositivo y los pagos son simulados. Google Play y App Store exigen su propio sistema de compras para funciones digitales.

## Si cambias la web
Sube el nuevo `index.html` y vuelve a ejecutar Crear APK.
