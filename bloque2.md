# Bloque 2: Exploración y diseño de casos de prueba

**Historia:** HU-07, Encontrar productos y gestionar el carrito
**Aplicación explorada:** https://with-bugs.practicesoftwaretesting.com
**Entorno:** Windows 11, Chromium, ventana de 1280 × 900, cliente registrado con sesión iniciada

## 1. Preguntas al Product Owner

| Criterio | Qué no está claro | Preguntas |
| --- | --- | --- |
| CA1. Ordenar y filtrar por precio | No define el rango ni cómo se combinan las opciones. | ¿Los extremos del rango se incluyen? ¿El orden se conserva al filtrar o cambiar de página? ¿Qué se muestra si ningún producto cumple el filtro? |
| CA2. Elegir la cantidad | No dice qué valores son válidos. | ¿La cantidad mínima es 1? ¿Qué debe pasar con 0, negativos, decimales o el campo vacío: se corrige el valor o se muestra un error? ¿Se puede agregar un producto agotado? |
| CA3. Confirmar la acción | "Confirma" no indica cómo. | ¿Qué texto debe aparecer, dónde y durante cuánto tiempo? ¿Qué mensaje se muestra si falla? |
| CA4. El ícono refleja los productos | "Refleja" admite dos lecturas. | Con 3 unidades de un mismo producto, ¿el ícono muestra 3 (unidades) o 1 (productos distintos)? ¿Qué muestra con el carrito vacío? |
| CA5. Precio y total | No define qué incluye el total. | ¿Incluye impuestos, envío o descuentos? ¿Cómo se redondea? ¿Se debe mostrar un subtotal por producto? |
| CA6. Eliminar productos | No describe la interacción. | ¿Se pide confirmación antes de eliminar? ¿Se puede deshacer? ¿Qué se muestra cuando el carrito queda vacío? |
| CA7. "Límite razonable" | No es verificable: falta el número. | ¿Cuál es el límite exacto? ¿Es igual en la página del producto y en el carrito? ¿Aplica a cada acción de agregar o al acumulado en el carrito? ¿Depende del inventario? |
| Historia | Pide "cambiar sus cantidades", pero ningún criterio lo cubre. | ¿Se cambia la cantidad desde el carrito? Si el producto ya está en el carrito y se agrega otra vez, ¿las cantidades se suman o se reemplazan? ¿El carrito se conserva al cerrar sesión? |

**Supuestos usados mientras el Product Owner responde**, tomados del comportamiento de la versión normal:

- El límite es de 99 unidades por producto y el mínimo es 1.
- El ícono cuenta unidades, no productos distintos.
- Si se agrega un producto que ya está en el carrito, las cantidades se suman.
- El total es la suma de precio × cantidad, sin impuestos ni envío.

## 2. Casos de prueba

**Precondición común:** el cliente está registrado, tiene la sesión iniciada y el carrito está vacío.

Los precios corresponden al catálogo del momento de la exploración. Si cambian, se recalcula el resultado con el precio vigente.

### CP-01: Ordenar los productos por precio

- **Tipo:** positivo
- **Criterio:** CA1
- **Precondiciones:** la común. El catálogo tiene productos con precios diferentes.
- **Datos de prueba:** opciones `Price (Low - High)` y `Price (High - Low)`
- **Pasos:**
  1. Abrir la página principal.
  2. Elegir `Price (Low - High)` en el selector de orden.
  3. Anotar los precios de la primera página.
  4. Elegir `Price (High - Low)`.
  5. Anotar los precios de la primera página.
- **Resultado esperado:** en el paso 3 cada precio es mayor o igual al anterior. En el paso 5 cada precio es menor o igual al anterior.

### CP-02: Filtrar los productos por rango de precio

- **Tipo:** positivo
- **Criterio:** CA1
- **Precondiciones:** la común. Hay productos dentro y fuera del rango.
- **Datos de prueba:** rango de $1 a $20. Dentro: Pliers ($12.01). Fuera: Bolt Cutters ($48.41).
- **Pasos:**
  1. Abrir la página principal.
  2. Mover el extremo derecho de `Price Range` hasta 20.
  3. Revisar los precios de todas las páginas de resultados.
- **Resultado esperado:** todos los productos cuestan entre $1 y $20. Pliers aparece y Bolt Cutters no.

### CP-03: Agregar un producto con una cantidad elegida

- **Tipo:** positivo
- **Criterios:** CA2, CA3 y CA4
- **Precondiciones:** la común. El producto tiene existencias.
- **Datos de prueba:** Bolt Cutters, cantidad 3
- **Pasos:**
  1. Abrir la página del producto Bolt Cutters.
  2. Pulsar dos veces el botón `+`.
  3. Pulsar `Add to cart`.
- **Resultado esperado:** la cantidad pasa de 1 a 3. Aparece el mensaje `Product added to shopping cart.` y el ícono del carrito muestra 3.

### CP-04: Ver el precio de cada producto y el total de la compra

- **Tipo:** positivo
- **Criterios:** CA2, CA3, CA4 y CA5
- **Precondiciones:** la común. Los dos productos tienen existencias.
- **Datos de prueba:** Combination Pliers ($14.15), cantidad 1. Bolt Cutters ($48.41), cantidad 3.
- **Pasos:**
  1. Abrir Combination Pliers y agregar 1 unidad.
  2. Abrir Bolt Cutters, escribir la cantidad 3 y agregarlo.
  3. Abrir el carrito desde el ícono.
- **Resultado esperado:** cada vez que se agrega un producto aparece la confirmación. El ícono muestra 1 y luego 4. El carrito tiene solo esos dos productos:

  | Producto | Cantidad | Precio | Total |
  | --- | --- | --- | --- |
  | Combination Pliers | 1 | $14.15 | $14.15 |
  | Bolt Cutters | 3 | $48.41 | $145.23 |
  | **Total de la compra** | | | **$159.38** |

- **Automatizado en:** `tests/carrito.spec.ts`

### CP-05: Cambiar la cantidad desde el carrito

- **Tipo:** positivo
- **Criterios:** CA4, CA5 y la historia ("cambiar sus cantidades")
- **Precondiciones:** la común, más 1 unidad de Combination Pliers ($14.15) en el carrito.
- **Datos de prueba:** cantidad nueva 5
- **Pasos:**
  1. Abrir el carrito.
  2. Cambiar la cantidad de 1 a 5 y salir del campo.
- **Resultado esperado:** el total del producto y el total de la compra muestran $70.75. El ícono muestra 5.

### CP-06: Eliminar un producto del carrito

- **Tipo:** positivo
- **Criterios:** CA4, CA5 y CA6
- **Precondiciones:** la común, más 1 Combination Pliers ($14.15) y 3 Bolt Cutters ($48.41) en el carrito.
- **Datos de prueba:** producto a eliminar: Combination Pliers
- **Pasos:**
  1. Abrir el carrito.
  2. Pulsar la `X` de la fila Combination Pliers.
- **Resultado esperado:** la fila desaparece y Bolt Cutters permanece. El total baja a $145.23 y el ícono muestra 3.

### CP-07: Rechazar una cantidad superior al límite

- **Tipo:** negativo, valor límite
- **Criterio:** CA7
- **Precondiciones:** la común. El producto tiene existencias.
- **Datos de prueba:** Combination Pliers, cantidad 100 (límite 99 + 1)
- **Pasos:**
  1. Abrir la página de Combination Pliers.
  2. Escribir 100 en la cantidad y salir del campo.
  3. Pulsar `Add to cart`.
  4. Abrir el carrito.
- **Resultado esperado:** aparece el mensaje `You can order at most 99 of this product.` y la cantidad se ajusta a 99. El ícono y el carrito muestran 99, nunca 100.
- **Automatizado en:** `tests/carrito.spec.ts`

### CP-08: Rechazar cantidades no válidas

- **Tipo:** negativo
- **Criterios:** CA2 y CA7
- **Precondiciones:** la común, más 2 unidades de Combination Pliers en el carrito.
- **Datos de prueba:** 0, -5 y 1.5
- **Pasos:**
  1. Abrir la página de Slip Joint Pliers.
  2. Escribir cada valor en la cantidad y salir del campo.
  3. Abrir el carrito.
  4. Escribir -5 en la cantidad de Combination Pliers y salir del campo.
- **Resultado esperado:** en el paso 2 la cantidad vuelve a 1. En el paso 4 el carrito no conserva el valor negativo, y la cantidad visible coincide con el ícono y con el total.

### Cobertura

| Criterio | Casos |
| --- | --- |
| CA1 | CP-01, CP-02 |
| CA2 | CP-03, CP-04, CP-08 |
| CA3 | CP-03, CP-04 |
| CA4 | CP-03, CP-04, CP-05, CP-06 |
| CA5 | CP-04, CP-05, CP-06 |
| CA6 | CP-06 |
| CA7 | CP-07, CP-08 |

## 3. Reporte de errores

Todos los errores se reprodujeron en la versión con errores. Los primeros diez afectan directamente a la HU-07; los demás se encontraron durante la exploración.

| ID | Título | Severidad | Criterio |
| --- | --- | --- | --- |
| BUG-01 | El orden por precio está invertido | Alta | CA1 |
| BUG-02 | El filtro por rango de precio no filtra | Alta | CA1 |
| BUG-03 | Los botones + y - no cambian la cantidad | Media | CA2 |
| BUG-04 | Al agregar un producto aparece un mensaje de error | Alta | CA3 |
| BUG-05 | Agregar un producto otra vez reemplaza su cantidad | Media | CA2, CA4 |
| BUG-06 | El total de cada producto siempre es $00.00 | Alta | CA5 |
| BUG-07 | El total de la compra muestra un centavo menos | Alta | CA5 |
| BUG-08 | No se pueden eliminar productos del carrito | Crítica | CA6 |
| BUG-09 | El límite de cantidad es distinto en el carrito y en el producto | Media | CA7 |
| BUG-10 | El carrito acepta una cantidad negativa en pantalla | Media | CA7 |
| BUG-11 | El menú muestra "User Data not found" en lugar del nombre | Media | Fuera de la HU |
| BUG-12 | El registro revela la pista de la contraseña de otra cuenta | Crítica | Fuera de la HU |
| BUG-13 | Las etiquetas de país y estado están intercambiadas | Media | Fuera de la HU |
| BUG-14 | Hay textos mal escritos y el logo no carga | Baja | Fuera de la HU |

### BUG-01: El orden por precio está invertido

- **Pasos para reproducir:**
  1. Abrir la página principal.
  2. Elegir `Price (Low - High)` en el selector de orden.
- **Resultado esperado:** los productos aparecen del más barato al más caro.
- **Resultado obtenido:** aparecen del más caro al más barato: $125.23, $119.24, $100.79... Con `Price (High - Low)` ocurre lo contrario: $4.92, $9.17, $11.14...
- **Captura:**

  ![Con Low - High, el primer producto cuesta $125.23](evidencias/BUG-01-orden-precio.png)

### BUG-02: El filtro por rango de precio no filtra

- **Pasos para reproducir:**
  1. Abrir la página principal.
  2. Mover el extremo derecho de `Price Range` hasta 20.
- **Resultado esperado:** solo aparecen productos entre $1 y $20.
- **Resultado obtenido:** el listado no cambia. Bolt Cutters, de $48.41, sigue visible.
- **Captura:**

  ![Rango de 1 a 20 con un producto de $48.41 visible](evidencias/BUG-02-filtro-precio.png)

### BUG-03: Los botones + y - no cambian la cantidad

- **Pasos para reproducir:**
  1. Abrir la página de Bolt Cutters.
  2. Pulsar tres veces el botón `+`.
  3. Escribir 5 en la cantidad y pulsar el botón `-`.
- **Resultado esperado:** la cantidad es 4 después del paso 2 y 4 después del paso 3.
- **Resultado obtenido:** la cantidad sigue en 1 después del paso 2 y en 5 después del paso 3. Solo se puede cambiar escribiendo el número.
- **Captura** (después del paso 2):

  ![La cantidad sigue en 1 tras pulsar tres veces el botón más](evidencias/BUG-03-botones-cantidad.png)

### BUG-04: Al agregar un producto aparece un mensaje de error

- **Pasos para reproducir:**
  1. Abrir la página de Combination Pliers.
  2. Pulsar `Add to cart`.
- **Resultado esperado:** aparece un mensaje que confirma que el producto se agregó.
- **Resultado obtenido:** aparece en rojo `Oeps, something went wrong.`, aunque el producto sí se agrega. El cliente puede creer que falló e intentarlo de nuevo.
- **Captura:**

  ![Mensaje de error rojo al agregar el producto](evidencias/BUG-04-mensaje-agregar.png)

### BUG-05: Agregar un producto otra vez reemplaza su cantidad

- **Pasos para reproducir:**
  1. Abrir Combination Pliers y agregar 1 unidad.
  2. Volver a la página del producto, escribir 2 y agregarlo.
  3. Abrir el carrito.
- **Resultado esperado:** el carrito tiene 3 unidades (1 + 2), como en la versión normal. Falta que el Product Owner confirme esta regla.
- **Resultado obtenido:** el carrito y el ícono muestran 2. La primera unidad se pierde sin aviso.
- **Captura:**

  ![El carrito muestra 2 unidades en lugar de 3](evidencias/BUG-05-reagregar-producto.png)

### BUG-06: El total de cada producto siempre es $00.00

- **Pasos para reproducir:**
  1. Agregar 2 Combination Pliers y 3 Bolt Cutters.
  2. Abrir el carrito.
- **Resultado esperado:** la columna `Total` muestra $28.30 y $145.23.
- **Resultado obtenido:** muestra $00.00 en las dos filas, aunque el total de la compra es $173.53. Además, la columna del botón de eliminar también se titula `Total`.
- **Captura:**

  ![Las dos filas del carrito muestran $00.00](evidencias/BUG-06-total-por-linea.png)

### BUG-07: El total de la compra muestra un centavo menos

- **Pasos para reproducir:**
  1. Agregar Combination Pliers ($14.15), Bolt Cutters ($48.41) y Slip Joint Pliers ($9.17).
  2. Abrir el carrito y dejar las cantidades en 5, 1 y 1.
- **Resultado esperado:** $70.75 + $48.41 + $9.17 = **$128.33**.
- **Resultado obtenido:** el total muestra **$128.32**. No ocurre con todas las combinaciones: con 2 Combination Pliers y 3 Bolt Cutters el total es correcto.
- **Captura:**

  ![El total muestra $128.32](evidencias/BUG-07-total-un-centavo.png)

### BUG-08: No se pueden eliminar productos del carrito

- **Pasos para reproducir:**
  1. Agregar 2 Combination Pliers y 3 Bolt Cutters.
  2. Abrir el carrito.
  3. Pulsar la `X` roja de Combination Pliers.
- **Resultado esperado:** Combination Pliers desaparece, el total baja a $145.23 y el ícono muestra 3.
- **Resultado obtenido:** no pasa nada. Siguen los dos productos, el total de $173.53 y el ícono en 5. Tampoco aparece un mensaje.
- **Captura** (después del paso 3):

  ![Los dos productos siguen en el carrito](evidencias/BUG-08-eliminar-producto.png)

### BUG-09: El límite de cantidad es distinto en el carrito y en el producto

- **Pasos para reproducir:**
  1. Abrir la página de un producto, escribir 100 y salir del campo. La cantidad se ajusta a 99 y un mensaje informa el límite.
  2. Agregar 2 Combination Pliers y abrir el carrito.
  3. Escribir 1000 en la cantidad y salir del campo.
- **Resultado esperado:** el carrito aplica el mismo límite de 99 y avisa al cliente.
- **Resultado obtenido:** el carrito ajusta la cantidad a 10 sin ningún mensaje.
- **Captura** (después del paso 3):

  ![La cantidad se ajustó a 10 sin aviso](evidencias/BUG-09-limite-carrito.png)

### BUG-10: El carrito acepta una cantidad negativa en pantalla

- **Pasos para reproducir:**
  1. Tener en el carrito 10 Combination Pliers y 3 Bolt Cutters.
  2. Escribir -5 en la cantidad de Combination Pliers y salir del campo.
- **Resultado esperado:** el campo rechaza el valor, vuelve a una cantidad válida y avisa al cliente.
- **Resultado obtenido:** el campo conserva -5, pero el ícono sigue en 13 y el total en $286.73. La cantidad visible no coincide con lo que se va a cobrar.
- **Captura:**

  ![Cantidad de -5 con el ícono en 13](evidencias/BUG-10-cantidad-negativa.png)

### BUG-11: El menú muestra "User Data not found" en lugar del nombre

- **Pasos para reproducir:**
  1. Registrar una cuenta con nombre y apellido.
  2. Iniciar sesión.
- **Resultado esperado:** el menú superior muestra el nombre del cliente.
- **Resultado obtenido:** muestra `User Data not found`, aunque la sesión está iniciada y se abre `My account`.
- **Captura:**

  ![El menú muestra User Data not found](evidencias/BUG-11-nombre-usuario.png)

### BUG-12: El registro revela la pista de la contraseña de otra cuenta

- **Pasos para reproducir:**
  1. Abrir el formulario de registro.
  2. Completarlo con un correo que ya está registrado.
  3. Pulsar `Register`.
- **Resultado esperado:** aparece un mensaje que no expone datos de la cuenta existente.
- **Resultado obtenido:** aparece `User already registered - Your password hint is: Name of your cat!`. Cualquier persona que conozca un correo puede ver esa pista sin iniciar sesión.
- **Captura:**

  ![El formulario muestra la pista de la contraseña](evidencias/BUG-12-pista-contrasena.png)

### BUG-13: Las etiquetas de país y estado están intercambiadas

- **Pasos para reproducir:**
  1. Abrir el formulario de registro.
  2. Revisar los campos `Country` y `State`.
- **Resultado esperado:** `Country` identifica la lista de países y `State` el campo de texto del estado.
- **Resultado obtenido:** la lista de países se titula `State` y el campo de texto del estado se titula `Country`.
- **Captura:**

  ![La lista con Colombia se titula State](evidencias/BUG-13-etiquetas-registro.png)

### BUG-14: Hay textos mal escritos y el logo no carga

- **Pasos para reproducir:**
  1. Abrir la página principal.
  2. Revisar el menú superior y la columna de filtros.
- **Resultado esperado:** los textos dicen `Contact`, `Sort` y `Search`, y el logo es visible.
- **Resultado obtenido:** dicen `Contakt`, `Sorth` y `Serch`, y en lugar del logo aparece una imagen rota.
- **Captura:**

  ![Textos Contakt, Sorth y Serch, y logo roto](evidencias/BUG-14-textos-interfaz.png)
