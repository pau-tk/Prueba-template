# 🎨 Alegra Design Template (Smile + MCP)

Un template listo para usar por el equipo de **Product Designers de Alegra**.  
Permite crear prototipos reales con los mismos componentes de **Smile UI** usados en producción, sin depender del equipo de desarrollo.

---

## 🚀 ¿Qué puedes hacer con este template?

- ✨ Crear pantallas en **Vue 3 + Smile UI** idénticas al diseño real
- 🎨 Usar componentes nativos como `<SButton />`, `<SIcon />`, `<SCard />`, etc.
- 📐 Probar layouts reales con **sidebar**, **topbar** y **área de contenido**
- 🔣 Agregar o cambiar íconos fácilmente desde **Tabler Icons**
- 🤖 Usar el **MCP** (Model Context Protocol) para pedir ayuda a la IA directamente dentro del editor
- 🎯 Construir prototipos funcionales sin escribir código complejo

---

## 🧰 Requisitos previos

Antes de comenzar, asegúrate de tener:

- 🧩 **Node.js** 18 o superior ([Descargar aquí](https://nodejs.org/))
- 📦 **npm** (se instala automáticamente con Node.js)
- 🔧 **Git** ([Descargar desde aquí](https://git-scm.com/) si estás en Windows)
- 🪪 Acceso a la organización `alegradesign` en GitHub
- 💬 **Cursor** o **VS Code** instalado

> 💡 **¿No tienes Node.js?** Es como el "motor" que hace funcionar el proyecto. Solo descárgalo, instálalo y listo.
>
> 💡 **¿No tienes Git?** En Windows necesitas instalarlo manualmente. En Mac/Linux ya viene instalado. Git te permite clonar y versionar el proyecto.

---

## 🔄 1. Crear tu propio proyecto desde el template

🚨 **¡IMPORTANTE!** Este es un **template de GitHub**. **NO lo clones directamente**. Primero crea tu propia copia así:

### ¿Por qué hacer esto?

- ✅ Tendrás tu propio espacio para experimentar sin afectar a otros
- ✅ No romperás el template original (está protegido)
- ✅ Podrás compartir tu proyecto con el equipo
- ✅ Tendrás historial de cambios independiente

### 🎯 Paso a paso:

1. **Ve al repositorio del template:**
   - Abre [github.com/alegradesign/alegra-smile-starter](https://github.com/alegradesign/alegra-smile-starter)

2. **Crea tu repositorio desde el template:**
   - Haz clic en el botón verde **"Use this template"** (arriba a la derecha)
   - Selecciona **"Create a new repository"**

3. **Configura tu nuevo repositorio:**
   - **Owner:** Selecciona **`alegradesign`** (recomendado) 🏢
     - El repositorio se creará dentro de la organización
     - URL: `github.com/alegradesign/smile-[tu-nombre]-prototype`
     - El equipo de Alegra tendrá acceso y podrán colaborar contigo
   - **Repository name:** `smile-[tu-nombre]-prototype` (ej: `smile-juan-prototype`)
   - **Description:** "Prototipo de [nombre del proyecto]"
   - **Visibilidad:** Selecciona **Private** 🔒
   - **NO** marques "Include all branches" (solo necesitas `main`)
   - Clic en **"Create repository"**
   
   > ⚠️ **Nota:** Si seleccionas tu usuario personal en vez de `alegradesign`, el repo será tuyo y la organización NO tendrá acceso automático.

4. **Clona tu nuevo repositorio:**
   
   **🖱️ Con GitHub Desktop (Recomendado):**
   - Ve a **File** → **Clone Repository**
   - Busca tu nuevo repo: `alegradesign/smile-[tu-nombre]-prototype`
   - Selecciona la carpeta donde lo guardarás
   - Clic en **"Clone"**
   
   > 💡 **¿No tienes GitHub Desktop?** Descárgalo aquí: [desktop.github.com](https://desktop.github.com/)

   **⌨️ Con Terminal:**
   ```bash
   git clone https://github.com/alegradesign/smile-[tu-nombre]-prototype.git
   cd smile-[tu-nombre]-prototype
   ```

¡Listo! Ya tienes tu proyecto basado en el template. 🎉

### ✅ Verifica tu configuración de Git (Solo si usas Terminal)

> 💡 **Si usaste GitHub Desktop, puedes saltar este paso** - GitHub Desktop ya configuró tu usuario automáticamente.

Si trabajas con **Terminal**, verifica que Git sepa quién eres:

```bash
git config user.name    # Debe mostrar tu nombre
git config user.email   # Debe mostrar tu email de GitHub
```

**Si no aparece nada o está incorrecto**, configúralo así:

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu.email@alegra.com"
```

> 🔍 **¿Por qué es importante?** Tus commits mostrarán tu nombre como autor. Si no está configurado, Git mostrará tu usuario de sistema en vez de tu identidad de GitHub.

### 📝 Convenciones de nombre sugeridas:

| Tipo de proyecto | Nombre ejemplo |
|-----------------|----------------|
| Prototipo personal | `smile-juan-prototype` |
| Proyecto específico | `smile-checkout-redesign` |
| Experimento de feature | `smile-new-dashboard-2024` |
| Prueba de concepto | `smile-poc-mobile-first` |

### 🔒 Protección del template

El template original tiene protecciones activadas para que solo los administradores puedan hacer cambios directos. 

**Si necesitas actualizar el template original:**
- Crea un Pull Request con tus cambios
- Solicita revisión de al menos 2 administradores
- Una vez aprobado, los administradores podrán hacer merge

> 💡 **Tip:** Para tus prototipos personales, trabaja siempre en tu copia creada desde el template, nunca directamente en el template original.

---

## 🔑 2. Configurar tu acceso al registro privado

**Smile UI** y **MCP** son paquetes privados de Alegra alojados en GitHub Packages. Para poder instalarlos, necesitas autenticarte con un **token personal (PAT)**.

### Paso 1: Crear tu token de GitHub

1. Ve a: [https://github.com/settings/tokens](https://github.com/settings/tokens)
2. Haz clic en **"Generate new token"** → **"Generate new token (classic)"**
3. Dale un nombre identificable, por ejemplo:
   - `Alegra Design Token - Juan Pérez`
   - `Alegra Design Token - MacBook Pro Juan`
   - `Smile Starter - [Nombre de tu computadora]`
   
   > 💡 **Tip:** Usa tu nombre o el nombre de tu computadora para identificar fácilmente este token después
   
4. Selecciona el permiso: **`read:packages`** ✅
5. Haz clic en **"Generate token"**
6. 🚨 **¡IMPORTANTE!** Copia el token y guárdalo en un lugar seguro (solo se muestra una vez)

### Paso 2: Configurar el token en tu computadora

> ⚠️ **Este paso SIEMPRE se hace en la terminal**, sin importar si clonaste el proyecto con GitHub Desktop o con comandos de git.

En tu terminal, dentro de la carpeta del proyecto, ejecuta:

```bash
npm login --registry=https://npm.pkg.github.com --scope=@alegradesign
```

Te pedirá:

- **Username:** Tu usuario de GitHub (ej. `juan.perez`)
- **Password:** 🔑 Pega el **token** que generaste (no tu contraseña de GitHub)
- **Email:** Tu correo de GitHub (ej. `juan.perez@alegra.com`) — _A veces no lo pide_

> 💡 **Nota:** En algunas versiones solo pide el usuario y el token (sin email). Si no te pide el email, no te preocupes, es normal.

✅ **Si todo salió bien**, verás el mensaje: `Logged in to scope @alegradesign on https://npm.pkg.github.com`.

### ⚠️ ¿Algo salió mal? Errores comunes:

| Error | Solución |
|-------|----------|
| 🔴 **"Unable to authenticate"** | Verifica que estés usando el **token** (no tu contraseña de GitHub) en el campo Password |
| 🔴 **"401 Unauthorized"** | 1. Confirma que tu token tenga el permiso `read:packages` ✅<br>2. Verifica que tienes acceso a la organización `alegradesign` en GitHub |
| 🔴 **"Package not found"** | Tu usuario no está agregado a la organización. Contacta al equipo de Design Systems |
| 🔴 **"Token expired"** | Genera un nuevo token siguiendo el Paso 1 otra vez |

> 💬 **¿Ninguna de estas soluciones funcionó?** Escribe en el canal de Google Chat [**tts-product-design-smile-template**](https://chat.google.com/room/AAQAUK_8KaQ?cls=7) con una captura del error.

---

## ⚙️ 3. Instalar dependencias

Ahora instala todos los paquetes necesarios.

> 🚨 **IMPORTANTE:** Asegúrate de estar **dentro de la carpeta de tu proyecto** antes de ejecutar este comando.

Si usas la terminal:

```bash
cd smile-[tu-nombre]-prototype    # Primero entra a la carpeta de tu proyecto
npm install                       # Luego instala las dependencias
```

Si usaste GitHub Desktop, abre la terminal en la carpeta del proyecto:
- En **Mac/Linux**: Botón derecho en la carpeta → "New Terminal at Folder"
- En **Windows**: Botón derecho en la carpeta → "Git Bash Here"

Esto descargará:

- 🎨 **`@alegradesign/smile-ui-next`** → Componentes visuales de Smile
- 🤖 **`@alegradesign/smile-mcp`** → Integración con IA (opcional)
- 🔣 **`@tabler/icons-vue`** → Librería de íconos
- ⚡ **Vue 3, Vite, Tailwind CSS** → El framework y herramientas del proyecto

> ⏳ Esto puede tomar 1-2 minutos la primera vez.

---

## 🧑‍🎨 4. Ejecutar el proyecto

¡Es hora de ver tu template en acción! 🎉

### 📍 Primero: Asegúrate de estar en la carpeta correcta

> ⚠️ **Importante:** Este comando solo funciona si estás **dentro de la carpeta de tu proyecto**.

**¿Cómo saber si estás en la carpeta correcta?**

En tu terminal verás algo como esto (fíjate que aparece el **nombre de tu proyecto** al final):
```
tu-usuario@computadora smile-juan-prototype %
```

**Si NO estás en la carpeta correcta:**

1. **¿Usaste GitHub Desktop?** 
   - Abre la terminal desde la carpeta del proyecto:
     - **Mac**: Botón derecho en la carpeta → "New Terminal at Folder"
     - **Windows**: Botón derecho en la carpeta → "Git Bash Here" o "Open in Terminal"

2. **¿Clonaste por terminal?** 
   - Navega a la carpeta de tu proyecto:
   ```bash
   cd smile-[tu-nombre]-prototype
   ```

3. **¿Clonaste en otra ubicación?**
   - Navega a donde lo clonaste, por ejemplo:
   ```bash
   cd ~/Documents/Proyectos/smile-juan-prototype
   # o
   cd /Users/tunombre/Desktop/smile-juan-prototype
   ```

### ▶️ Ahora sí, ejecuta el proyecto:

```bash
npm run dev
```

Verás algo como:

```
  VITE v5.x.x  ready in 1234 ms

  ➜  Local:   http://localhost:5173/
```

Abre tu navegador en:  
👉 **`http://localhost:5173`**

> 💡 **Tip:** Deja esta terminal abierta mientras trabajas. Si necesitas detenerlo, presiona `Ctrl + C`.

---

## 🧩 5. Estructura del proyecto (Guía rápida)

```
src/
 ├── views/              # 📄 Tus pantallas (aquí trabajarás más)
 ├── components/         # 🧩 Sidebar, Topbar y componentes reutilizables
 ├── layouts/            # 📐 Estructura base del template
 └── assets/             # 🖼️ Logos, imágenes, iconos
```

> 💡 **Para crear una nueva pantalla:** Duplica `MainTemplateView.vue` en la carpeta `views/` y pídele al MCP que la modifique según tu diseño de Figma.

---

## 🧠 6. Conectar el MCP (para IA en el editor)

El **MCP (Model Context Protocol)** te permite pedirle a la IA que genere componentes de Smile UI directamente desde Figma.

> 🚨 **IMPORTANTE:** Configura esto ANTES de intentar usar el MCP en las siguientes secciones.

### Si usas **Cursor** (Recomendado):

1. **Abre la configuración de MCP:**
   - Ve al menú **Cursor** (arriba a la izquierda) → **Cursor Settings**
   - En el menú lateral, haz clic en **"Tools & MCP"**
   - Haz clic en el botón **"+ New MCP Server"**

2. **Se abrirá un archivo `mcp.json`**. Agrega esta configuración:

```json
{
  "mcpServers": {
    "Smile | Alegra Design": {
      "command": "npx -y @alegradesign/smile-mcp",
      "env": {
        "FIGMA_TOKEN": "TU_TOKEN_DE_FIGMA_AQUÍ"
      },
      "args": []
    }
  }
}
```

3. **Obtén tu token de Figma:**
   - Ve a [figma.com/settings](https://www.figma.com/settings)
   - En el menú lateral, haz clic en **"Security"**
   - Baja hasta encontrar **"Personal access tokens"**
   - Haz clic en **"Generate new token"**
   - Configura tu token:
     - **Token name:** Elige cualquier nombre (ej. "Alegra MCP Token")
     - **Expiration:** Selecciona **90 días** (recomendado)
     - **Scopes:** Marca **todas las casillas** ✅
   - Haz clic en **"Generate token"**
   - 🚨 **¡Copia el token inmediatamente!** (solo se muestra una vez)
   - Pégalo en el `mcp.json` reemplazando `TU_TOKEN_DE_FIGMA_AQUÍ`

4. **Guarda el archivo y reinicia Cursor**

### Si usas **VS Code**:

1. Instala la extensión **"MCP Client"** desde el marketplace
2. Configura los servidores igual que en Cursor
3. Reinicia VS Code

### ✅ Verifica que funciona:

Con el MCP activado, deberías poder escribir prompts como:

> "Genera el diseño de este frame de Figma: [link]  
> Usa componentes de Smile UI y aplica el design system de Alegra"

Si la IA responde y puede ver tu diseño de Figma, ¡ya está listo! 🎉

---

## 🤖 7. Cómo usar el MCP de Figma + Smile (Tu herramienta principal)

Esta es **la forma más fácil** de crear interfaces. No necesitas escribir código manualmente, solo:

### 🎯 Paso a paso:

1. **Abre tu diseño en Figma**
   - Selecciona el frame o componente que quieres implementar
   - Copia el link del frame (botón derecho → Copy link)

2. **Abre Cursor y selecciona el archivo donde quieres trabajar**
   - Por ejemplo: `src/views/MainTemplateView.vue`

3. **Pídele a la IA con el MCP:**

```
Genera esta interfaz desde Figma usando componentes de Smile UI:
[pega aquí el link de Figma]

Asegúrate de usar:
- Componentes nativos de @alegradesign/smile-ui-next
- Tailwind CSS para estilos
- Los colores del design system de Alegra
```

4. **La IA generará el código automáticamente** usando los componentes correctos de Smile UI

### 💡 Prompts útiles:

**Para crear una pantalla nueva:**
```
Crea una nueva vista en src/views/MiPantalla.vue 
basada en este diseño de Figma: [link]
Usa componentes de Smile UI y respeta el layout del template
```

**Para modificar una pantalla existente:**
```
Modifica src/views/Dashboard.vue para que se vea como 
este diseño de Figma: [link]
Mantén la estructura actual pero actualiza los componentes
```

**Para agregar un componente específico:**
```
Agrega un formulario de contacto usando componentes de Smile UI
basado en este frame de Figma: [link]
Incluye validación y manejo de errores
```

### 🚀 Tips para mejores resultados:

✅ **Sé específico** - Menciona que quieres usar Smile UI  
✅ **Incluye contexto** - Di en qué archivo estás trabajando  
✅ **Pide mejoras** - Si algo no quedó bien, pide ajustes  
✅ **Usa Figma links** - El MCP entiende los diseños directamente  

---

## 💡 8. Tips rápidos para designers (Lo que SÍ puedes tocar)

Estas son cosas que **puedes cambiar sin miedo** a romper algo:

### ✅ Cambios seguros:

#### 📝 **Textos y contenido**
Puedes cambiar cualquier texto que esté entre comillas o dentro de tags HTML:
- Títulos: `<h1>Mi nuevo título</h1>`
- Párrafos: `<p>Mi descripción</p>`
- Botones: `<SButton label="Mi botón" />`

#### 🎨 **Colores (usando clases de Tailwind)**
```vue
<!-- Colores de texto -->
<p class="text-slate-900">Texto oscuro (principal)</p>
<p class="text-slate-700">Texto medio (secundario)</p>
<p class="text-slate-400">Texto claro (placeholder)</p>

<!-- Fondos -->
<div class="bg-white">Fondo blanco</div>
<div class="bg-slate-100">Fondo gris claro (página)</div>
```

#### 📐 **Espaciados**
```vue
<!-- Padding (espacio interno) -->
<div class="p-4">Padding normal (16px)</div>
<div class="p-6">Más padding (24px)</div>

<!-- Margin (espacio externo) -->
<div class="m-4">Margin normal</div>
<div class="mb-6">Solo margin abajo</div>

<!-- Gap (espacio entre elementos flex) -->
<div class="flex gap-4">...</div>
```

#### 🖼️ **Imágenes y logos**
Solo tienes que reemplazar las imágenes en la carpeta `src/assets/`:
```vue
<img src="@/assets/mi-logo.svg" alt="Mi Logo" />
```

### ⚠️ NO toques (mejor pide ayuda al MCP):

- ❌ **Imports** (las líneas que empiezan con `import`)
- ❌ **`<script setup>`** (la sección de lógica)
- ❌ **Props de componentes** (`:icon`, `:size`, `@click`, etc.)
- ❌ **Directivas Vue** (`v-for`, `v-if`, `v-model`, etc.)

### 🆘 Si algo se rompe:

1. **Deshacer:** `Cmd/Ctrl + Z` (como en cualquier editor)
2. **Revertir archivo:** En GitHub Desktop, clic derecho → "Discard changes"
3. **Pedir ayuda:** [Google Chat tts-product-design-smile-template](https://chat.google.com/room/AAQAUK_8KaQ?cls=7)

---

## 🎨 9. Paleta de colores y clases útiles

### Colores del Design System

| Token de Diseño | Clase Tailwind | Uso | Hex |
|----------------|----------------|-----|-----|
| **Text & Icons / Primary** | `text-slate-900` | Texto principal, iconos activos | `#0F172A` |
| **Text & Icons / Secondary** | `text-slate-700` | Texto secundario | `#334155` |
| **Text & Icons / Placeholder** | `text-slate-400` | Placeholders, iconos normales | `#94A3B8` |
| **Background / Page** | `bg-slate-100` | Fondo de página | `#F1F5F9` |
| **Background / Card** | `bg-white` | Fondo de tarjetas/componentes | `#FFFFFF` |
| **Border** | `border-slate-200` | Bordes sutiles | `#E2E8F0` |
| **Primary / Turquoise** | `bg-[#30ABA9]` o `text-[#30ABA9]` | Color principal de Alegra | `#30ABA9` |

### Clases de Tailwind más usadas

#### Tamaños de texto:
```vue
<p class="text-xs">Extra pequeño</p>    <!-- 12px -->
<p class="text-sm">Pequeño</p>          <!-- 14px -->
<p class="text-base">Normal</p>          <!-- 16px -->
<p class="text-lg">Grande</p>           <!-- 18px -->
<p class="text-xl">Extra grande</p>     <!-- 20px -->
```

#### Peso de fuente:
```vue
<p class="font-normal">Normal</p>       <!-- 400 -->
<p class="font-medium">Medium</p>       <!-- 500 -->
<p class="font-semibold">Semibold</p>   <!-- 600 -->
<p class="font-bold">Bold</p>           <!-- 700 -->
```

#### Bordes redondeados:
```vue
<div class="rounded">Esquinas redondeadas (4px)</div>
<div class="rounded-lg">Más redondeado (8px)</div>
<div class="rounded-xl">Muy redondeado (12px)</div>
<div class="rounded-2xl">Extra redondeado (16px)</div>
<div class="rounded-full">Círculo completo</div>
```

> 📖 **Referencia completa:** [tailwindcss.com/docs](https://tailwindcss.com/docs)

---

## 📚 10. Recursos útiles

| Recurso | Link | Para qué sirve |
|---------|------|----------------|
| 📚 Documentación Smile UI | [smile-ui-next.alegra.com](https://smile-ui-next.alegra.com/) | Ver todos los componentes disponibles |
| 🔣 Galería Tabler Icons | [tabler-icons.io](https://tabler-icons.io/) | Buscar íconos para tu interfaz |
| 🎨 Tailwind CSS Docs | [tailwindcss.com/docs](https://tailwindcss.com/docs) | Referencia de clases CSS |
| 📖 Guía de Vue 3 | [vuejs.org/guide](https://vuejs.org/guide/) | Aprender Vue (opcional) |
| ⚡ Documentación Vite | [vitejs.dev/guide](https://vitejs.dev/guide/) | Conocer más sobre Vite |
| 🤖 Cursor AI | [cursor.sh](https://cursor.sh/) | Descargar el editor con IA |

---

## 🐛 11. Solución de problemas comunes

### ❌ Error: "Cannot authenticate with GitHub"

**Solución:** Revisa que tu token de GitHub tenga el permiso `read:packages` y vuelve a ejecutar:

```bash
npm login --registry=https://npm.pkg.github.com --scope=@alegradesign
```

### ❌ Error: "Module not found: @alegradesign/smile-ui-next"

**Solución:** Asegúrate de haber ejecutado `npm install` después de autenticarte con GitHub.

### ❌ Los cambios no se reflejan en el navegador

**Solución:** 
1. Guarda el archivo (`Cmd/Ctrl + S`)
2. Espera unos segundos (Vite recarga automáticamente)
3. Si no funciona, recarga el navegador (`Cmd/Ctrl + R`)

### ❌ El proyecto no inicia (error al ejecutar `npm run dev`)

**Solución:** 
1. Verifica que estés en la carpeta correcta del proyecto
2. Ejecuta `npm install` de nuevo
3. Si persiste, borra la carpeta `node_modules/` y ejecuta `npm install` otra vez

### ❌ TypeScript muestra errores rojos en el editor

**Solución:** En VS Code/Cursor, presiona `Cmd+Shift+P` (Mac) o `Ctrl+Shift+P` (Windows) y busca:
- "TypeScript: Restart TS Server"

### ❌ El MCP no genera código desde Figma

**Solución:**
1. Verifica que el MCP esté configurado correctamente (ve a la **sección 6: Conectar el MCP**)
2. Asegúrate de tener el token de Figma configurado en el archivo `mcp.json`
3. Intenta con un prompt más específico mencionando Smile UI, por ejemplo:
   > "Genera este componente de Figma [link] usando Smile UI"

---

## 🚀 12. Próximos pasos

Una vez que domines el template, puedes:

### Nivel 1: Básico
- ✅ Crear tus propias pantallas duplicando `MainTemplateView.vue`
- ✅ Cambiar textos, colores y espaciados
- ✅ Usar el MCP para generar código desde Figma

### Nivel 2: Intermedio
- 🔄 **Agregar Vue Router** para navegación entre páginas
- 📦 **Integrar Pinia** para manejar estado global
- 🎨 **Personalizar el tema** de Tailwind CSS

### Nivel 3: Avanzado
- 🔌 **Conectar con APIs reales** para datos dinámicos
- ✅ **Agregar validación** de formularios
- 🧪 **Crear tests** para tus componentes

> 💡 **Tip:** Siempre puedes pedirle ayuda al MCP para implementar estas funcionalidades avanzadas.

---

## ❤️ Créditos

Creado con 💚 por el equipo de **Alegra Design**  
Desarrollado por: **Deiby Rayo**

Basado en:
- **Smile UI** - Sistema de diseño de Alegra
- **MCP (Model Context Protocol)** - Integración con IA
- **Vue 3 + Vite + Tailwind CSS** - Stack moderno de frontend

---

## 📬 13. ¿Necesitas ayuda?

Si tienes dudas o encuentras problemas:

1. 💬 Pregunta en el canal de Google Chat: [**tts-product-design-smile-template**](https://chat.google.com/room/AAQAUK_8KaQ?cls=7)
2. 🐛 Reporta bugs en: [GitHub Issues](https://github.com/alegradesign/alegra-smile-starter/issues)

---

**¡Feliz diseño! 🎨✨**
