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
resultado: Despliegues modulares independientes, mayor escalabilidad y una experiencia de usuario más fluida.
portada: ../../assets/proyectos/onboarding-app.jpg
nota: Código privado (NDA)
---
