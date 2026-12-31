---
titulo: Onboarding App
anio: 2026
categoria: caso
resumen: App híbrida para el alta de nuevas cuentas, con firma digital, reconocimiento biométrico y escaneo de documentos.
stack: [Angular, Ionic/Cordova, Bridge nativo, Signals, RxJS]
tipo: App híbrida
reto: Adaptar una aplicación legacy, con un bridge propio dentro de un WebView, para desplegar un portal de alta de cuentas que identifica y valida los datos del usuario.
hice:
  - Desacoplé los componentes que hacen de puente con la capa nativa de Android.
  - Aislé servicios para la comunicación entre el backend y los plugins nativos.
  - Refiné el uso de control flow, Signals y RxJS, con suscripciones controladas para reducir memory leaks.
resultado: Reducción de memory leaks con Signals y suscripciones RxJS controladas, desacoplando el bridge nativo de Android (Kotlin/OpenCV/CameraX) para despliegues independientes sin tocar el WebView legacy.
portada: ../../assets/proyectos/onboarding-app.jpg
diagrama: [Angular + Signals, Cordova Bridge, Android / Kotlin / OpenCV]
nota: Código privado (NDA)
---
