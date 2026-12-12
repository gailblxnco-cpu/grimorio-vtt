# Grimorio VTT

Gestor de campañas y creador de personajes de D&D (reglas 2024) con auditoría automática:
el guardado se bloquea si el personaje o la entrada del mundo infringe las reglas
(se puede desactivar con el **Modo Homebrew**).

## Uso

```bash
npm install
npm run dev      # servidor de desarrollo
npm test         # pruebas de las reglas de validación
npm run build    # compilación de producción (carpeta dist/)
```

Requiere Node 20 o superior.

## Estructura

| Carpeta | Contenido |
| --- | --- |
| `source/data` | Reglas como datos: especies, clases, trasfondos, conjuros, tablas |
| `source/logic` | Validadores (funciones puras con pruebas `*.test.js`) |
| `source/components` | Interfaz por pestaña |
| `source/context` | Estado de la campaña (hoy en `localStorage`) |

## Qué valida hoy (personajes)

- Compra de puntos (27), arreglo estándar y tiradas manuales (3–18, con aviso de que no son verificables).
- Mejoras de característica del trasfondo 2024 (+2/+1 o +1/+1/+1, solo atributos permitidos).
- Nivel de cada clase (1–20) y nivel total máximo de 20.
- Requisitos de multiclase (13 en las características de ambas clases).
- Límite de 20 por característica (25 en Fuerza y Constitución para el Bárbaro de nivel 20).
- Conjuros: deben estar en la lista de tu clase (o venir de Iniciado en la Magia, máx. 2 trucos y 1 de nivel 1)
  y no superar tu nivel máximo de espacio de conjuro.

## Limitaciones conocidas

- No se valida la cantidad de trucos y conjuros conocidos/preparados por clase y nivel.
- No hay subclases: un Guerrero o Pícaro con subclase lanzadora no puede elegir conjuros.
- No se modelan mejoras de característica ni dotes por nivel.
- Los datos viven solo en el navegador: aún no hay cuentas, partidas ni lore con visibilidad por jugador.

## Licencias y atribución

Este trabajo incluye material del System Reference Document 5.2 («SRD 5.2») de Wizards of the Coast LLC,
disponible en <https://www.dndbeyond.com/srd>. El SRD 5.2 se licencia bajo
[Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/legalcode).

Grimorio VTT no está afiliado ni respaldado por Wizards of the Coast. Antes de añadir contenido,
comprueba que esté en el SRD; el texto de los manuales comerciales no se puede copiar.
