# Ecuaciones lineales homogéneas con coeficientes constantes

**Prerrequisitos:** [reducción de orden](reduccion-de-orden.md), ecuación cuadrática, números complejos y la fórmula de Euler.

## La idea

Queremos resolver ecuaciones del tipo

\\[ a\\,y'' + b\\,y' + c\\,y = 0, \qquad a, b, c \text{ constantes},\ a \neq 0. \\]

Como la derivada de una exponencial es otra exponencial, probamos con soluciones de la forma \\(y = e^{mx}\\). Esto convierte la ecuación diferencial en una **ecuación algebraica** para \\(m\\), la *ecuación auxiliar*, y según el signo de su discriminante aparecen tres casos.

## Punto de partida: el caso de primer orden

![Ecuaciones homogéneas con coeficientes constantes: observación de primer orden](../imagenes/cconstantes/cc1.jpeg)

La ecuación de primer orden \\(a\\,y' + b\\,y = 0\\) equivale a \\(y' + \frac{b}{a}\\,y = 0\\). Si llamamos \\(m = \frac{b}{a}\\), queda

\\[ y' + m\\,y = 0, \\]

cuya solución es \\(y = e^{-mx}\\) (salvo un múltiplo constante). Entonces \\(y' = -m\\,e^{-mx}\\) y el coeficiente del exponente cumple

\\[ -m = -\frac{b}{a}. \\]

Ese exponente \\(-\frac{b}{a}\\) es justamente la solución de la ecuación lineal \\(a\\,m + b = 0\\). **Idea clave:** la solución exponencial se obtiene resolviendo una ecuación algebraica asociada.

> **Corrección sobre la foto:** el cuaderno dice "\\(m = a/b\\)", pero por la línea anterior y por la conclusión \\(-m = -(b/a)\\), debe ser \\(m = b/a\\).

## La ecuación auxiliar

![Ecuación auxiliar y los tres casos](../imagenes/cconstantes/cc2.jpeg)

Usamos el mismo razonamiento con la ecuación de segundo orden

\\[ a\\,y'' + b\\,y' + c\\,y = 0. \\]

> **Corrección sobre la foto:** en el cuaderno aparece "\\(ay'' + by' + c = 0\\)"; falta la \\(y\\) en el último término.

**1. Sustituimos \\(y = e^{mx}\\).** Como \\(y' = m\\,e^{mx}\\) y \\(y'' = m^2 e^{mx}\\):

\\[ a\\,m^2 e^{mx} + b\\,m\\,e^{mx} + c\\,e^{mx} = (a\\,m^2 + b\\,m + c)\\,e^{mx} = 0. \\]

**2. Simplificamos.** Como \\(e^{mx} \neq 0\\) para todo \\(x\\), la igualdad se cumple si y solo si

\\[ a\\,m^2 + b\\,m + c = 0. \qquad \text{(ecuación auxiliar)} \\]

Es decir, \\(e^{mx}\\) es solución de la ecuación diferencial si y solo si \\(m\\) es una raíz de la ecuación auxiliar.

**3. Resolvemos la cuadrática:**

\\[ m_{1,2} = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}. \\]

## Los tres casos

El discriminante \\(b^2 - 4ac\\) determina el tipo de raíces:

| Caso | Discriminante | Raíces de la ecuación auxiliar |
|---|---|---|
| 1 | \\(b^2 - 4ac > 0\\) | dos raíces reales diferentes |
| 2 | \\(b^2 - 4ac = 0\\) | una raíz real doble |
| 3 | \\(b^2 - 4ac < 0\\) | dos raíces complejas conjugadas, \\(\alpha + \beta i\\) y \\(\alpha - \beta i\\) |

### Caso 1: raíces reales diferentes

Las funciones \\(y_1 = e^{m_1 x}\\) y \\(y_2 = e^{m_2 x}\\) son soluciones linealmente independientes (su wronskiano es \\((m_2 - m_1)\\,e^{(m_1 + m_2)x} \neq 0\\), porque \\(m_1 \neq m_2\\)). La solución general es

\\[ y_g = C_1\\,e^{m_1 x} + C_2\\,e^{m_2 x}. \\]

![Caso 2 y caso 3, con el inicio de un ejemplo](../imagenes/cconstantes/cc3.jpeg)

### Caso 2: una raíz real doble

Si \\(b^2 - 4ac = 0\\), la única raíz es \\(m = -\frac{b}{2a}\\). Una solución es \\(y_1 = e^{mx}\\), y la segunda se obtiene por **reducción de orden**, como en la página anterior. En forma estándar \\(P(x) = \frac{b}{a}\\), y como \\(m = -\frac{b}{2a}\\) se tiene \\(-\frac{b}{a} = 2m\\):

\\[ y_2 = e^{mx}\int \frac{e^{-\int P\\,dx}}{y_1^2}\\,dx = e^{mx}\int \frac{e^{2mx}}{e^{2mx}}\\,dx = e^{mx}\int dx = x\\,e^{mx}. \\]

La solución general es

\\[ y_g = C_1\\,e^{mx} + C_2\\,x\\,e^{mx} = (C_1 + C_2\\,x)\\,e^{mx}. \\]

### Caso 3: raíces complejas conjugadas

Si \\(m_1 = \alpha + \beta i\\) y \\(m_2 = \alpha - \beta i\\), las funciones \\(e^{m_1 x}\\) y \\(e^{m_2 x}\\) son las **soluciones complejas** de la ecuación. Para obtener soluciones reales usamos la fórmula de Euler:

\\[ e^{i\beta x} = \cos \beta x + i\\,\operatorname{sen} \beta x, \qquad e^{-i\beta x} = \cos \beta x - i\\,\operatorname{sen} \beta x. \\]

Como \\(e^{(\alpha \pm \beta i)x} = e^{\alpha x}\\,e^{\pm i\beta x}\\), al sumar y restar:

\\[ e^{m_1 x} + e^{m_2 x} = 2\\,e^{\alpha x}\cos \beta x, \qquad e^{m_1 x} - e^{m_2 x} = 2i\\,e^{\alpha x}\operatorname{sen} \beta x. \\]

Cualquier combinación lineal de soluciones es solución (linealidad), así que podemos tomar

\\[ y_1 = \frac{1}{2}\left(e^{m_1 x} + e^{m_2 x}\right) = e^{\alpha x}\cos \beta x, \\]

\\[ y_2 = -\frac{i}{2}\left(e^{m_1 x} - e^{m_2 x}\right) = -\frac{i}{2}\left(2i\\,e^{\alpha x}\operatorname{sen} \beta x\right) = e^{\alpha x}\operatorname{sen} \beta x. \\]

> **Observación sobre la foto:** en la primera línea del cuaderno se omiten el factor \\(\frac{1}{2}\\) y la \\(i\\) en los exponentes; aquí quedan escritos completos, y con el factor \\(\frac{1}{2}\\) se obtiene \\(y_1 = e^{\alpha x}\cos \beta x\\).

Entonces \\(\\{e^{\alpha x}\cos \beta x,\ e^{\alpha x}\operatorname{sen} \beta x\\}\\) es un **conjunto fundamental de soluciones**, y

\\[ y_g = e^{\alpha x}\left(C_1\cos \beta x + C_2\operatorname{sen} \beta x\right). \\]

## Resumen de los tres casos

| Raíces de \\(a m^2 + b m + c = 0\\) | Soluciones base | Solución general |
|---|---|---|
| Reales diferentes \\(m_1 \neq m_2\\) | \\(e^{m_1 x},\ e^{m_2 x}\\) | \\(C_1 e^{m_1 x} + C_2 e^{m_2 x}\\) |
| Real doble \\(m\\) | \\(e^{mx},\ x\\,e^{mx}\\) | \\((C_1 + C_2 x)\\,e^{mx}\\) |
| Complejas \\(\alpha \pm \beta i\\) | \\(e^{\alpha x}\cos \beta x,\ e^{\alpha x}\operatorname{sen} \beta x\\) | \\(e^{\alpha x}(C_1\cos \beta x + C_2\operatorname{sen} \beta x)\\) |

---

## Ejemplo 1: PVI con raíces complejas (caso 3)

Resuelve el problema de valor inicial

\\[ 4y'' + 4y' + 17y = 0, \qquad y(0) = -1, \quad y'(0) = 2. \\]

**Ecuación auxiliar y raíces:**

\\[ 4m^2 + 4m + 17 = 0 \\;\Longrightarrow\\; m_1 = -\frac{1}{2} + 2i, \quad m_2 = -\frac{1}{2} - 2i. \\]

Aquí \\(\alpha = -\frac{1}{2}\\) y \\(\beta = 2\\), así que

![Continuación del ejemplo 1 y ejercicios](../imagenes/cconstantes/cc4.jpeg)

\\[ y_1 = e^{-x/2}\cos 2x, \qquad y_2 = e^{-x/2}\operatorname{sen} 2x, \\]

\\[ y_g = C_1\\,e^{-x/2}\cos 2x + C_2\\,e^{-x/2}\operatorname{sen} 2x. \\]

**Condición \\(y(0) = -1\\):** \\(y_g(0) = C_1 = -1\\).

**Derivada:**

\\[ y_g' = e^{-x/2}\left[\left(-\frac{C_1}{2} + 2C_2\right)\cos 2x + \left(-2C_1 - \frac{C_2}{2}\right)\operatorname{sen} 2x\right]. \\]

**Condición \\(y'(0) = 2\\):**

\\[ y_g'(0) = -\frac{C_1}{2} + 2C_2 = \frac{1}{2} + 2C_2 = 2 \\;\Longrightarrow\\; C_2 = \frac{3}{4}. \\]

**Solución del PVI:**

\\[ \boxed{\\,y(x) = -e^{-x/2}\cos 2x + \frac{3}{4}\\,e^{-x/2}\operatorname{sen} 2x\\,} \\]

---

## Ejemplo 2: solución general en cada caso

Obtén la solución general de:

**a)** \\(y'' - 36y = 0\\). La ecuación auxiliar es \\(m^2 - 36 = 0\\), con \\(m = \pm 6\\) (**caso 1**):

\\[ y_g = C_1\\,e^{6x} + C_2\\,e^{-6x}. \\]

**b)** \\(y'' - 3y' + 2y = 0\\). La ecuación auxiliar es \\(m^2 - 3m + 2 = 0\\), con \\(m_1 = 2\\) y \\(m_2 = 1\\) (**caso 1**):

\\[ y_g = C_1\\,e^{2x} + C_2\\,e^{x}. \\]

**c)** \\(y'' - 10y' + 25y = 0\\). La ecuación auxiliar es \\(m^2 - 10m + 25 = 0\\), con \\(m_1 = m_2 = 5\\) (**caso 2**):

\\[ y_g = C_1\\,e^{5x} + C_2\\,x\\,e^{5x}. \\]

![Ejemplo d y problemas de valor inicial](../imagenes/cconstantes/cc5.jpeg)

**d)** \\(3y'' + y = 0\\). La ecuación auxiliar es \\(3m^2 + 1 = 0\\), de donde \\(m^2 = -\frac{1}{3}\\) y \\(m_{1,2} = \pm\frac{1}{\sqrt{3}}\\,i\\) (**caso 3** con \\(\alpha = 0\\) y \\(\beta = \frac{1}{\sqrt{3}}\\)). Con exponenciales complejas se escribe \\(y_g = C_1 e^{ix/\sqrt{3}} + C_2 e^{-ix/\sqrt{3}}\\), y la solución general **real** es

\\[ y_g = C_1\cos\left(\frac{x}{\sqrt{3}}\right) + C_2\operatorname{sen}\left(\frac{x}{\sqrt{3}}\right). \\]

---

## Ejemplo 3: PVI con \\(\alpha = 0\\) (caso 3)

\\[ \frac{d^2 y}{d\theta^2} + y = 0, \qquad y\\!\left(\frac{\pi}{3}\right) = 0, \quad y'\\!\left(\frac{\pi}{3}\right) = 2. \\]

La ecuación auxiliar \\(m^2 + 1 = 0\\) da \\(m = \pm i\\), así que

\\[ y_g(\theta) = C_1\cos\theta + C_2\operatorname{sen}\theta, \qquad y_g'(\theta) = -C_1\operatorname{sen}\theta + C_2\cos\theta. \\]

Evaluamos en \\(\theta = \frac{\pi}{3}\\):

\\[ y_g\\!\left(\frac{\pi}{3}\right) = C_1\cos\frac{\pi}{3} + C_2\operatorname{sen}\frac{\pi}{3}, \qquad y_g'\\!\left(\frac{\pi}{3}\right) = -C_1\operatorname{sen}\frac{\pi}{3} + C_2\cos\frac{\pi}{3}. \\]

> **Nota:** en la foto este ejemplo queda planteado hasta aquí. Lo que sigue es la continuación.

Con \\(\cos\frac{\pi}{3} = \frac{1}{2}\\) y \\(\operatorname{sen}\frac{\pi}{3} = \frac{\sqrt{3}}{2}\\), las condiciones dan el sistema

\\[ \frac{C_1}{2} + \frac{\sqrt{3}}{2}\\,C_2 = 0, \qquad -\frac{\sqrt{3}}{2}\\,C_1 + \frac{C_2}{2} = 2. \\]

De la primera ecuación, \\(C_1 = -\sqrt{3}\\,C_2\\). Al sustituir en la segunda, \\(\frac{3}{2}\\,C_2 + \frac{1}{2}\\,C_2 = 2\\,C_2 = 2\\), de donde \\(C_2 = 1\\) y \\(C_1 = -\sqrt{3}\\). La solución del PVI es

\\[ y(\theta) = -\sqrt{3}\cos\theta + \operatorname{sen}\theta. \\]

---

## Ejemplo 4: PVI con raíces reales diferentes (caso 1)

\\[ 4y'' - 4y' - 3y = 0, \qquad y(0) = 1, \quad y'(0) = 5. \\]

La ecuación auxiliar es \\(4m^2 - 4m - 3 = 0\\), con \\(m_1 = \frac{3}{2}\\) y \\(m_2 = -\frac{1}{2}\\). Entonces

\\[ y_g = C_1\\,e^{3x/2} + C_2\\,e^{-x/2}, \qquad y_g' = \frac{3}{2}\\,C_1\\,e^{3x/2} - \frac{1}{2}\\,C_2\\,e^{-x/2}. \\]

![Final del ejemplo 4, ejemplo con raíz doble y primera ecuación importante](../imagenes/cconstantes/cc6.jpeg)

Las condiciones iniciales dan

\\[ C_1 + C_2 = 1 \\;\Longrightarrow\\; C_1 = 1 - C_2, \\]

\\[ \frac{3}{2}\\,C_1 - \frac{1}{2}\\,C_2 = \frac{3}{2}(1 - C_2) - \frac{1}{2}\\,C_2 = \frac{3}{2} - 2\\,C_2 = 5 \\;\Longrightarrow\\; C_2 = -\frac{7}{4}, \quad C_1 = \frac{11}{4}. \\]

La solución del PVI es

\\[ \boxed{\\,y(x) = \frac{11}{4}\\,e^{3x/2} - \frac{7}{4}\\,e^{-x/2}\\,} \\]

---

## Ejemplo 5: PVI con raíz doble (caso 2)

\\[ y'' - 2y' + y = 0, \qquad y(0) = 5, \quad y'(0) = 10. \\]

La ecuación auxiliar \\(m^2 - 2m + 1 = 0\\) tiene la raíz doble \\(m = 1\\). Entonces

\\[ y_g(x) = C_1\\,e^{x} + C_2\\,x\\,e^{x}, \qquad y_g'(x) = C_1\\,e^{x} + C_2\\,e^{x} + C_2\\,x\\,e^{x}. \\]

De \\(y(0) = C_1 = 5\\) y \\(y'(0) = C_1 + C_2 = 10\\) se obtiene \\(C_2 = 5\\). La solución del PVI es

\\[ \boxed{\\,y(x) = 5\\,e^{x} + 5x\\,e^{x} = 5\\,e^{x}(1 + x)\\,} \\]

---

## Ecuaciones importantes

### (1) \\(y'' + k^2 y = 0\\)

La ecuación auxiliar \\(m^2 + k^2 = 0\\) da \\(m_{1,2} = \pm k i\\) (caso 3 con \\(\alpha = 0\\) y \\(\beta = k\\)):

\\[ y(x) = C_1\cos kx + C_2\operatorname{sen} kx. \\]

### (2) \\(y'' - k^2 y = 0\\)

![Segunda ecuación importante: funciones hiperbólicas](../imagenes/cconstantes/cc7.jpeg)

La ecuación auxiliar \\(m^2 - k^2 = 0\\) da \\(m_{1,2} = \pm k\\) (caso 1), y por tanto

\\[ y(x) = C_1\\,e^{kx} + C_2\\,e^{-kx}. \\]

Si elegimos \\(C_1 = C_2 = \frac{1}{2}\\) y luego \\(C_1 = \frac{1}{2},\ C_2 = -\frac{1}{2}\\), obtenemos las funciones hiperbólicas:

\\[ y_1 = \frac{1}{2}\left(e^{kx} + e^{-kx}\right) = \cosh kx, \qquad y_2 = \frac{1}{2}\left(e^{kx} - e^{-kx}\right) = \operatorname{senh} kx. \\]

Por eso la solución general también puede escribirse como

\\[ y_g = \hat{C}_1\cosh kx + \hat{C}_2\operatorname{senh} kx. \\]

> **Corrección sobre la foto:** en el cuaderno aparecen \\(e^{x}\\), \\(e^{-x}\\), \\(\cosh x\\) y \\(\operatorname{senh} x\\) sin la constante \\(k\\) en las primeras líneas; los exponentes correctos son \\(kx\\) y \\(-kx\\), como en la última línea de la foto.

---

## Ejercicios propuestos

Obtén la solución general e identifica el caso:

1. \\(y'' + 5y' + 6y = 0\\)
2. \\(y'' + 6y' + 9y = 0\\)
3. \\(y'' + 2y' + 5y = 0\\)

Resuelve el PVI:

4. \\(y'' + 4y = 0, \quad y(0) = 1, \quad y'(0) = -2\\)

<details>
<summary>Ver respuestas</summary>

1. Caso 1, con \\(m = -2\\) y \\(m = -3\\): \\(y_g = C_1 e^{-2x} + C_2 e^{-3x}\\).
2. Caso 2, con \\(m = -3\\) doble: \\(y_g = (C_1 + C_2 x)\\,e^{-3x}\\).
3. Caso 3, con \\(m = -1 \pm 2i\\): \\(y_g = e^{-x}\left(C_1\cos 2x + C_2\operatorname{sen} 2x\right)\\).
4. \\(m = \pm 2i\\) y \\(y_g = C_1\cos 2x + C_2\operatorname{sen} 2x\\); con las condiciones, \\(C_1 = 1\\) y \\(C_2 = -1\\), así que \\(y = \cos 2x - \operatorname{sen} 2x\\).

</details>
