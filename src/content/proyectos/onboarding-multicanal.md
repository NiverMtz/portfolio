---
titulo: Ecosistema Empresarial de Onboarding Multicanal
desde: 2022
anio: 2026
categoria: caso
resumen: Cuatro años de participación en la evolución técnica y operativa de una plataforma multicanal de alta criticidad.
stack: [Angular 13–20, Signals, RxJS, Nx, Ionic/Cordova, Kotlin, CameraX, OpenCV]
tipo: Portales web y apps móviles
reto: Dar soporte a portales web (internos y públicos para sucursales y centros de operaciones) y a dos aplicaciones móviles, una de flujo asistido para asesores y otra de autogestión.
resultado: Reducción de memory leaks con Signals y suscripciones RxJS controladas, desacoplando el bridge nativo de Android (Kotlin/OpenCV/CameraX) para despliegues independientes sin tocar el WebView legacy.
portada: ../../assets/proyectos/onboarding-puente.jpg
diagrama: [Angular + Signals, Cordova Bridge, Android / Kotlin / OpenCV]
nota: NDA — Código privado
---

## Arquitectura & Modernización

Participación en la migración progresiva desde Angular 13 (`NgModules`, RxJS) hacia Angular 20 (Standalone Components, Control Flow, Signals), con librerías internas reutilizables y límites tipo monorepo (`Nx`) para dar soporte a múltiples portales y apps.

![Migración progresiva de Angular: v13 con NgModules y RxJS, v17 con Standalone Components y v20 con Signals y Control Flow](../../assets/proyectos/onboarding-migracion.jpg)

## Puente Híbrido → Nativo

Integración y mantenimiento de la comunicación bidireccional entre WebView (`Angular / Ionic`) y la capa nativa de Android vía `Cordova`, incluyendo un plugin nativo de escaneo de documentos con `Kotlin`, `CameraX` y `OpenCV`.

![Arquitectura híbrida: las aplicaciones en Angular se comunican en ambos sentidos con la capa nativa de Android en Kotlin mediante un plugin de Cordova](../../assets/proyectos/onboarding-puente.jpg)

## Operación, AppSec & UX Multicanal

Resolución de los incidentes productivos que me asignan en formularios complejos tanto asistidos como autogestivos, cumplimiento de controles de seguridad (`AppSec`) e integridad de datos, y reducción continua de fricción en la experiencia de usuario.

![Estabilidad en producción: triage de incidentes, validación de AppSec y mejora de experiencia y formularios](../../assets/proyectos/onboarding-operacion.jpg)

## Ingeniería Asistida por IA

Estandarización de flujos con LLMs (prompt engineering estructurado) para acelerar la entrega desde especificaciones técnicas hasta `POCs` y features productivas validadas con tipado estricto, code reviews y pruebas.

![Desarrollo asistido por IA: prompting avanzado, prototipado y POC, agentes y skills](../../assets/proyectos/onboarding-ia.jpg)
