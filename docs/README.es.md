# FMHY Global

[简体中文](../README.md) · [English](README.en.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md)

[Abrir edición en español](https://fmhy-global.pages.dev/es/) · [Sitio oficial](https://fmhy.net/)

FMHY Global es una edición no oficial en 7 idiomas de [FMHY (Free Media Heck Yeah)](https://github.com/fmhy/edit). Conserva el diseño VitePress original, las categorías, el índice de página, las estrellas de recomendación y los enlaces externos, con rutas estáticas e índices de búsqueda propios para cada idioma.

![Vista previa de la interfaz de FMHY Global](preview-es.png)

## Idiomas y uso

Los enlaces de arriba cambian el idioma de este README. En el sitio web, cada idioma cuenta con su propia ruta estática (`/` para inglés, `/es/` para español, etc.). Pulsa el **icono de idioma** en la esquina superior derecha para cambiar de idioma conservando la página y la sección actuales.

- **Consultar el original**: Selecciona **English** para abrir la página original en inglés.
- **Alcance de la traducción**: La mayoría de los menús, títulos y descripciones se traducen automáticamente, con revisiones manuales puntuales. Los nombres de sitios y productos, el código y las URL suelen mantenerse intactos, y las entradas nuevas aún sin traducir se muestran temporalmente en inglés.
- **Buscador del sitio**: Cada idioma dispone de su propio índice de búsqueda local, así que puedes buscar directamente en español o por el nombre original en inglés.

## Comunicar problemas y proponer correcciones

- **Errores de traducción o visualización**: [Abre una incidencia](https://github.com/Haven-Lv/fmhy-global/issues) con la URL de la página, el idioma, el texto original y tu propuesta de mejora, o envía una Pull Request al [glosario en español (`locales/es.json`)](../locales/es.json).
- **Enlaces rotos o nuevos recursos**: Sigue la [guía de colaboración de FMHY](https://fmhy.net/other/contributing) para que el cambio se propague a todos los idiomas.

## Actualizaciones

Una automatización diaria con una comprobación de respaldo activa GitHub Actions. El flujo genera el sitio desde [fmhy/edit](https://github.com/fmhy/edit), reutiliza las [traducciones guardadas](https://github.com/Haven-Lv/fmhy-global/tree/translations) y traduce los textos nuevos de forma incremental con Workers AI dentro del presupuesto diario. Lo pendiente pasa a la siguiente ejecución. El sitio es completamente estático, por lo que navegar y cambiar de idioma no llama a ningún modelo de IA.

Estado de sincronización: [Historial de sincronización](https://github.com/Haven-Lv/fmhy-global/actions/workflows/sync.yml) · [Versión publicada](https://fmhy-global.pages.dev/version.json)

Consulta la [guía de mantenimiento (en chino)](maintenance.md) para ver los horarios exactos, el control de presupuesto, la vista previa local y el autoalojamiento.

## Agradecimientos

Gracias al [equipo de FMHY](https://github.com/fmhy) y a [quienes colaboran en el proyecto](https://github.com/fmhy/edit/graphs/contributors) por seleccionar los recursos y mantener las guías, así como a [taskylizard](https://github.com/taskylizard) y a quienes desarrollaron el tema original de VitePress. Este proyecto mantiene únicamente la capa de traducción y sincronización de forma independiente y no está afiliado oficialmente con FMHY.

[Repositorio original](https://github.com/fmhy/edit) · [Aviso de derechos de autor](../UPSTREAM-NOTICE.txt) · [Licencia del tema](../APACHE-2.0.txt)
