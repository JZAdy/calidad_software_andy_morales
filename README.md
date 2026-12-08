# Calidad de Software

# Andy Morales
Este repositorio tiene como objetivo documentar y apoyar los conceptos fundamentales de la materia **Calidad de Software**, con especial atención a la validación del software mediante pruebas automatizadas.

## Introducción

La calidad de software se refiere a la capacidad de un sistema para cumplir con los requisitos funcionales, no funcionales y las expectativas del usuario, entregando software confiable, mantenible y seguro.

Un producto de software de calidad no solo funciona, sino que además:

- cumple con los requisitos del cliente;
- es fácil de mantener y evolucionar;
- presenta un bajo nivel de defectos;
- es seguro y estable;
- ofrece una buena experiencia de uso.

## Conceptos básicos

### 1. Requisitos
Los requisitos describen lo que debe hacer el sistema. Pueden ser:

- funcionales: comportamiento esperado del software;
- no funcionales: rendimiento, seguridad, usabilidad, escalabilidad, disponibilidad, entre otros.

### 2. Defectos y errores
Un defecto es una falla en el software que puede provocar un error. Un error ocurre cuando el sistema no cumple con el comportamiento esperado.

### 3. Mantenibilidad
La mantenibilidad hace referencia a la facilidad con la que el software puede corregirse, mejorarse o adaptarse a nuevos cambios.

### 4. Robustez y confiabilidad
La robustez implica que el sistema responde adecuadamente ante entradas inesperadas o condiciones adversas. La confiabilidad mide la capacidad del sistema de operar sin fallas durante un tiempo determinado.

### 5. Usabilidad
La usabilidad evalúa qué tan fácil es utilizar una aplicación, considerando claridad, accesibilidad, ergonomía y comprensión por parte del usuario.

### 6. Seguridad
La seguridad protege la información y los procesos del sistema frente a accesos no autorizados, fallos o ataques.

## Pruebas de software

Las pruebas de software permiten verificar que el sistema cumple con lo esperado y detectar fallas antes de que el software llegue al usuario final.

### Tipos de pruebas

- pruebas unitarias;
- pruebas de integración;
- pruebas de sistema;
- pruebas de regresión;
- pruebas end-to-end (E2E);
- pruebas de aceptación.

## Pruebas unitarias

Las pruebas unitarias validan componentes o funciones individuales del software de manera aislada. Su objetivo es comprobar que una unidad de código realiza correctamente la tarea para la que fue diseñada.

### Características principales

- se enfocan en pequeñas partes del sistema;
- suelen ejecutarse de forma rápida;
- ayudan a detectar errores en lógica y validaciones;
- facilitan la refactorización y el mantenimiento;
- son la base para una integración más segura.

### Ejemplo de objetivo

Verificar que una función de suma, validación de entrada o cálculo de descuento devuelva el resultado correcto en distintos escenarios.

## Pruebas E2E (End-to-End)

Las pruebas end-to-end evalúan el flujo completo del sistema, desde la interacción del usuario hasta la respuesta final del software. Se prueban escenarios reales o muy similares a los reales, verificando que todos los componentes trabajen correctamente juntos.

### Características principales

- validan flujos completos de negocio;
- simulan la experiencia del usuario final;
- detectan fallas de integración entre módulos o servicios;
- ayudan a garantizar que la aplicación funciona en un entorno más realista.

### Ejemplo de objetivo

Validar que un usuario puede iniciar sesión, navegar a una sección, completar un formulario y guardar la información correctamente.

## Importancia de las pruebas en la calidad de software

Las pruebas son esenciales para mejorar la calidad del software porque permiten:

- reducir errores y defectos;
- detectar fallas antes de producción;
- aumentar la confianza en los cambios realizados;
- mejorar la documentación y comprensión del sistema;
- ahorrar tiempo y costos en correcciones posteriores.

## Conclusión

La calidad de software no depende solo de escribir código funcional, sino también de garantizar que ese código sea mantenible, seguro, confiable y probado. Las pruebas unitarias y las pruebas E2E son herramientas clave para validar que el sistema cumple con los objetivos esperados y ofrece una experiencia estable al usuario.

---

Este repositorio se puede utilizar como referencia para estudiar y practicar conceptos básicos de calidad de software, automatización de pruebas y mejora continua.
