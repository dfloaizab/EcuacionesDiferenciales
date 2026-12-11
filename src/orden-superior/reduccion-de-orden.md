# Reducción de orden

**Prerrequisitos:** ecuaciones lineales de primer orden (variables separables), derivada de un producto, linealidad.

## La idea:

Considera la ecuación lineal homogénea de segundo orden

\\[ a_2(x)\\,y'' + a_1(x)\\,y' + a_0(x)\\,y = 0. \\]

Si ya **conocemos una solución** \\( y_1(x) \neq 0 \\), podemos buscar una segunda solución de la forma

\\[ y_2 = u(x)\\,y_1(x). \\]

Al sustituir, la ecuación se convierte en una ecuación de **primer orden** para \\( u' \\). De ahí el nombre: *reducción de orden*.

## Apuntes del cuaderno: caso general

![Caso general, parte 1](../imagenes/reduccion-orden-01.jpg)

### Paso a paso

**1. Forma estándar.** Dividimos entre \\( a_2(x) \\):

\\[ y'' + P(x)\\,y' + Q(x)\\,y = 0. \tag{1} \\]

**2. Proponemos \\( y_2 = u\\,y_1 \\)** y derivamos:

\\[ y_2' = u'y_1 + u y_1', \qquad y_2'' = u''y_1 + 2u'y_1' + u y_1''. \\]

**3. Sustituimos en (1)** y agrupamos por \\( u'' \\), \\( u' \\) y \\( u \\):

\\[ u''y_1 + u'\\,(2y_1' + P\\,y_1) + u\\,\underbrace{\left[y_1'' + P\\,y_1' + Q\\,y_1\right]}_{=\\,0\ \text{(porque } y_1 \text{ es solución)}} = 0. \\]

El término con \\( u \\) desaparece, y queda

\\[ y_1\\,u'' + (2y_1' + P\\,y_1)\\,u' = 0. \\]

**4. Cambio \\( w = u' \\).** Es una ecuación de primer orden en \\( w \\):

\\[ y_1\\,w' + (2y_1' + P\\,y_1)\\,w = 0 \\;\Longrightarrow\\; \frac{dw}{w} + \left(\frac{2y_1'}{y_1} + P(x)\right)dx = 0. \\]

**5. Integramos** (separable):

\\[ \ln|w\\,y_1^2| = -\int P(x)\\,dx + c \\;\Longrightarrow\\; w\\,y_1^2 = c_1\\,e^{-\int P(x)\\,dx}. \\]

## Apuntes del cuaderno: fórmula final

![Fórmula final y ejemplos](../imagenes/reduccion-orden-02.jpg)

**6. Despejamos \\( w \\) e integramos para hallar \\( u \\):**

\\[ w = \frac{c_1\\,e^{-\int P\\,dx}}{y_1^2} \\;\Longrightarrow\\; u = c_1\int \frac{e^{-\int P\\,dx}}{y_1^2(x)}\\,dx. \\]

**7. Segunda solución** (tomando \\( c_1 = 1 \\), pues basta una solución linealmente independiente):

\\[ \boxed{\\,y_2 = y_1(x)\int \frac{e^{-\int P(x)\\,dx}}{y_1^2(x)}\\,dx\\,} \\]

---

## Ejemplo 1 (sin aplicar la fórmula general)

\\[ y'' - y = 0, \qquad y_1 = e^x. \\]

Proponemos \\( y_2 = u\\,e^x \\):

\\[ y_2' = e^x(u' + u), \qquad y_2'' = e^x(u'' + 2u' + u). \\]

Sustituimos en \\( y'' - y = 0 \\):

\\[ e^x(u'' + 2u' + u) - u\\,e^x = 0 \\;\Longrightarrow\\; u'' + 2u' = 0. \\]

Hacemos \\( v = u' \\): \\( v' + 2v = 0 \Rightarrow v = e^{-2x} \\). Entonces

\\[ u' = e^{-2x} \\;\Rightarrow\\; u = -\tfrac12 e^{-2x} + c, \\]

\\[ y_2 = e^x\left(-\tfrac12 e^{-2x} + c\right) = c\\,e^x - \tfrac12 e^{-x}. \\]

> **Observación:** \\( c\\,e^x \\) es múltiplo de \\( y_1 \\), así que la solución *nueva* es \\( e^{-x} \\). Por eso \\( \\{e^x, e^{-x}\\} \\) es un conjunto fundamental y la solución general es \\( y = C_1e^x + C_2e^{-x} \\).

---

## Ejemplo 2 (aplicando reducción de orden)

\\[ x^2y'' - 3xy' + 4y = 0, \qquad y_1 = x^2,\quad x\in(0,\infty). \\]

*(En la foto el segundo término aparece escrito como \\( 3xy'' \\); por el contexto y la forma estándar es \\( 3xy' \\).)*

**Forma estándar** (como en el cuaderno):

\\[ y'' - \frac{3}{x}\\,y' + \frac{4}{x^2}\\,y = 0, \qquad P(x) = -\frac{3}{x}. \\]

> **Nota:** la foto termina aquí. Lo que sigue es la continuación con la fórmula del caso general.

**Calculamos el factor exponencial:**

\\[ e^{-\int P\\,dx} = e^{\\,3\ln x} = x^3. \\]

**Aplicamos la fórmula:**

\\[ y_2 = x^2\int \frac{x^3}{(x^2)^2}\\,dx = x^2\int \frac{dx}{x} = x^2\ln x. \\]

**Solución general:**

\\[ y = C_1\\,x^2 + C_2\\,x^2\ln x = x^2\\,(C_1 + C_2\ln x). \\]

**Verificación rápida:** con \\( y = x^2\ln x \\): \\( y' = 2x\ln x + x \\), \\( y'' = 2\ln x + 3 \\). Entonces

\\[ x^2(2\ln x + 3) - 3x(2x\ln x + x) + 4x^2\ln x = 0. \\;\checkmark \\]

---

## Ejercicios propuestos

1. Verifica que \\( y_1 = x \\) es solución de \\( x^2y'' - xy' + y = 0 \\) en \\( (0,\infty) \\) y halla \\( y_2 \\).
2. Dado \\( y_1 = e^{2x} \\) para \\( y'' - 4y' + 4y = 0 \\), encuentra una segunda solución linealmente independiente.
3. Resuelve el Ejemplo 1 aplicando directamente la fórmula \\( y_2 = y_1\int \frac{e^{-\int P\\,dx}}{y_1^2}\\,dx \\) y compara resultados.
