---
titulo: Enterprise Multichannel Onboarding Ecosystem
resumen: Four years contributing to the technical and operational evolution of a mission-critical multichannel platform.
tipo: Web portals and mobile apps
reto: Supporting internal and public web portals (for branches and operations centers) alongside two mobile applications, one advisor-assisted and one self-service.
resultado: Fewer memory leaks through Signals and controlled RxJS subscriptions, with the native Android bridge (Kotlin/OpenCV/CameraX) decoupled so it can be deployed independently, without touching the legacy WebView.
nota: NDA — Private codebase
---

## Architecture & Modernization

Contributed to the progressive migration from legacy Angular 13 (`NgModules`, heavy RxJS) to Angular 20 (Standalone Components, Control Flow, Signals), helping maintain reusable internal UI libraries and `Nx`-based monorepo boundaries across multiple portals and apps.

![Progressive Angular migration: v13 with NgModules and RxJS, v17 with Standalone Components, and v20 with Signals and Control Flow](../../../assets/proyectos/onboarding-migracion.jpg)

## Hybrid-to-Native Bridge

Integration and maintenance of bidirectional communication between the WebView (`Angular / Ionic`) and the native Android layer through `Cordova`, including a native document-scanning plugin built with `Kotlin`, `CameraX` and `OpenCV`.

![Hybrid architecture: the Angular applications communicate both ways with the native Android layer in Kotlin through a Cordova plugin](../../../assets/proyectos/onboarding-puente.jpg)

## Operations, AppSec & Multichannel UX

Resolution of the production incidents assigned to me across complex multi-step forms, in both assisted and self-service channels, along with compliance with security controls (`AppSec`), data integrity and continuous reduction of UX friction.

![Production stability: incident triage, AppSec validation, and UX and form improvements](../../../assets/proyectos/onboarding-operacion.jpg)

## AI-Assisted Engineering

Standardized LLM workflows (structured prompt engineering) to accelerate delivery, from technical specs to functional `POCs` and production features backed by strict typing, code reviews and testing.

![AI-assisted development: advanced prompting, prototyping and POCs, agents and skills](../../../assets/proyectos/onboarding-ia.jpg)
