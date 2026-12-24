# Exo-Manager – Guía del juego y documentación

[English](SPIELANLEITUNG.en.md) · [Deutsch](SPIELANLEITUNG.md) · [Français](SPIELANLEITUNG.fr.md) · **Español** · [Türkçe](SPIELANLEITUNG.tr.md) · [العربية](SPIELANLEITUNG.ar.md) · [Русский](SPIELANLEITUNG.ru.md) · [中文](SPIELANLEITUNG.zh.md) · [日本語](SPIELANLEITUNG.ja.md) · [Esperanto](SPIELANLEITUNG.eo.md) · [Klingon](SPIELANLEITUNG.tlh.md) · [Italiano](SPIELANLEITUNG.it.md) · [Українська](SPIELANLEITUNG.uk.md) · [Ελληνικά](SPIELANLEITUNG.el.md) · [Latina](SPIELANLEITUNG.la.md) · [Kiswahili](SPIELANLEITUNG.sw.md) · [हिन्दी](SPIELANLEITUNG.hi.md) · [Hausa](SPIELANLEITUNG.ha.md) · [አማርኛ](SPIELANLEITUNG.am.md) · [Português](SPIELANLEITUNG.pt.md) · [Tok Pisin](SPIELANLEITUNG.tpi.md) · [Vosa Vakaviti](SPIELANLEITUNG.fj.md) · [Gagana Samoa](SPIELANLEITUNG.sm.md) · [Te Reo Māori](SPIELANLEITUNG.mi.md) · [Bahasa Indonesia](SPIELANLEITUNG.id.md) · [বাংলা](SPIELANLEITUNG.bn.md) · [עברית](SPIELANLEITUNG.he.md) · [Svenska](SPIELANLEITUNG.sv.md) · [Suomi](SPIELANLEITUNG.fi.md) · [Polski](SPIELANLEITUNG.pl.md) · [Dansk](SPIELANLEITUNG.da.md) · [Nederlands](SPIELANLEITUNG.nl.md) · [Eesti](SPIELANLEITUNG.et.md) · [Latviešu](SPIELANLEITUNG.lv.md) · [Lietuvių](SPIELANLEITUNG.lt.md) · [Malti](SPIELANLEITUNG.mt.md) · [Slovenčina](SPIELANLEITUNG.sk.md) · [Slovenščina](SPIELANLEITUNG.sl.md) · [Čeština](SPIELANLEITUNG.cs.md) · [Magyar](SPIELANLEITUNG.hu.md) · [Български](SPIELANLEITUNG.bg.md) · [Gaeilge](SPIELANLEITUNG.ga.md) · [Română](SPIELANLEITUNG.ro.md) · [Hrvatski](SPIELANLEITUNG.hr.md)

Esta guía describe cómo se juega a Exo-Manager, qué reglas se aplican y cómo está organizada la interfaz.

![Imagen de portada: una colonia nocturna en Kepler-442 b](../images/titelbild.jpg)

## 1. Objetivo del juego

Diriges una colonia en un planeta extranjero. Luchando contra el hambre, la falta de agua, la falta de oxígeno, la falta de electricidad, las enfermedades y los animales salvajes, tu asentamiento crece ronda a ronda.

- **Campaña:** tres misiones que se desbloquean una tras otra.
  - **Aterrizaje** (tutorial): objetivo 60 habitantes, breve introducción al terreno, los yacimientos y las conexiones.
  - **Despegue:** objetivo 75 habitantes, empiezas con edificios preparados y una valla.
  - **Resistencia:** objetivo 90 habitantes, colonia grande en condiciones duras.
- **Juego libre:** caja de arena sin objetivo de misión. A partir de 100 habitantes el objetivo se considera alcanzado, pero puedes seguir construyendo.
- **Multijugador:** de 2 a 4 jugadores en un planeta compartido. El número de rondas depende del modo de juego (Rápido 8, Estándar 16, Difícil 24) Después jugáis juntos y no hay un ganador individual.

Una misión se gana en cuanto se alcanza la población objetivo. Se pierde cuando ya no queda vivo ningún habitante.

## 2. Pantalla de inicio

La pantalla de inicio se abre con un pequeño "Bienvenido". Luego elija su idioma con los botones de idioma (English, Deutsch, Français, Español, Türkçe, العربية, Русский, 中文, 日本語, Esperanto, Klingon, Italiano, Українська, Ελληνικά, Latina, Kiswahili, हिन्दी, Hausa, አማርኛ, Português, Tok Pisin, Vosa Vakaviti, Gagana Samoa, Te Reo Māori, Bahasa Indonesia, বাংলা, עברית, Svenska, Suomi, Polski, Dansk, Nederlands, Eesti, Latviešu, Lietuvių, Malti, Slovenčina, Slovenščina, Čeština, Magyar, Български, Gaeilge, Română, Hrvatski). Con árabe y hebreo, la interfaz va de derecha a izquierda. Si el navegador no informa ningún idioma compatible, el inglés se selecciona de forma predeterminada.

Luego eliges una de las tres opciones:

- **Nueva partida individual:** abre la preparación de una nueva colonia. Allí defines tu nombre y el nombre de la colonia, eliges un planeta y un modo de juego para el juego libre, y empiezas la campaña o el juego libre. Sin cuenta, primero aparece el inicio de sesión o la creación de cuenta.
- **Continuar partida individual:** abre tus partidas guardadas con el guardado automático y hasta 10 espacios propios por cuenta. El juego guarda automáticamente después de casi cada acción. Con «Guardar» creas un espacio propio. Sin cuenta, primero aparece el inicio de sesión.
- **Modo multijugador:** abre la página multijugador. Allí creas una sala o te unes con un código de sala. El anfitrión elige el modo de juego al crear la sala. En la web publicada, el multijugador funciona sin tu propio servidor; en local necesitas `node server.js`.

Más información:

- **Cuentas:** crear una cuenta o iniciar sesión con nombre de usuario y código. El código se muestra una sola vez y sirve como contraseña. Guárdalo bien. Las cuentas y las partidas guardadas están solo en el navegador (localStorage). Si borras los datos del navegador, desaparecen. El multijugador no necesita cuenta.
- **Campaña:** lista de misiones con progreso. Una misión solo se desbloquea cuando se gana la anterior.
- **Modo de juego:** en el juego libre y en el multijugador eliges Rápido, Estándar o Difícil. El modo fija los recursos iniciales y el consumo, y en multijugador también el número de rondas; la campaña tiene valores fijos.
- **Guía en la página de inicio:** el botón «Leer la guía del juego» entre la elección de idioma y las tres opciones de juego abre la guía en el idioma elegido sin iniciar una partida.
- **Guía en el juego:** el botón «Guía» arriba en la cabecera abre la guía del juego en el idioma elegido sin salir de la partida. Se cierra con «Cerrar», `Esc` o un clic al lado.
- **Idioma:** la pantalla de inicio muestra 44 botones de idioma; con árabe y hebreo, la interfaz va de derecha a izquierda. Durante la partida cambias el idioma arriba a la derecha. «Volver» te lleva de cualquier subventana a la pantalla de inicio.

## 3. Los planetas

Cada planeta tiene su propio terreno, sus propios yacimientos y su propia fuente de agua.

| Planeta | Atmósfera | Agua | Animales | Particularidades |
| --- | --- | --- | --- | --- |
| Kepler-442 b | fina, con oxígeno | hielo | sí | los aerogeneradores funcionan, hace falta valla, yacimientos equilibrados |
| Gaia-7 | respirable | estanques | sí | bombas de estanque en casillas de estanque, yacimientos algo más ricos, menos cráteres |
| Erebus-9 | densa, sin oxígeno | pozos profundos | no | bombas de pozo profundo, muchos cráteres, ricos yacimientos de mineral, no hace falta valla |
| Nyx-4 | ninguna | hielo | no | aerogeneradores bloqueados, la energía solo viene de la base y de los campos solares, ricos yacimientos de silicio, no hace falta valla |

Tipos de terreno: **roca**, **regolito**, **arena**, **cráter** y, en Gaia-7, **estanque**. Los cráteres siempre están bloqueados. Los yacimientos son **mineral**, **silicio** e **hielo** (solo en planetas de hielo). Cada yacimiento solo se puede construir una vez; el número de yacimientos en el mapa es limitado.

## 4. Controles

- **Ratón o dedo:** en la barra de construcción elige una categoría, luego pulsa una tarjeta de construcción y después una casilla del mapa. Al pulsar un edificio existente se abre la información del edificio.
- **Cancelar:** `Esc` o otro clic en la misma tarjeta de construcción.
- **Atajos:** `1` a `6` seleccionan las tarjetas de construcción de la categoría abierta. `N` inicia la siguiente ronda.
- **Mapa con teclado:** con `Tab` enfoca el mapa, mueve el cursor con las flechas y con `Intro` o `Espacio` construye o selecciona la casilla. Con `M` o el botón «Ir al mapa» vuelves al mapa desde cualquier lugar.
- **Lector de pantalla y foco:** con `Tab` llegas a todos los botones, campos y al mapa; el primer foco es «Ir al contenido principal». Contornos de foco visibles muestran la posición actual. Las barras de progreso, los mensajes de estado y la casilla bajo el cursor del mapa están etiquetados para lectores de pantalla. Al enfocar el mapa y en cada movimiento del cursor, la casilla se lee mediante un aviso propio. El planeta y las categorías de construcción se cambian con las flechas.
- **Móvil:** en pantallas estrechas la barra de construcción está directamente debajo del mapa; el balance y la barra lateral van después. Los textos y botones son más grandes para mejor legibilidad y uso con el dedo. En el tutorial (misión Aterrizaje), el asistente del tutorial se coloca en pantallas estrechas directamente debajo del mapa, entre el mapa y la barra de construcción; en pantallas grandes permanece en la barra lateral.
- Los atajos solo funcionan durante una partida en curso y no mientras escribes en un campo de texto.
- **Zoom y desplazamiento del mapa:** El mapa mide 22 × 18 casillas; al 100 % ves 16 × 12 casillas y tienes que moverte por el mapa. Usa la rueda del ratón, un gesto con dos dedos o las teclas `+` y `−` para acercar y alejar el mapa (hasta 300 %). Con el botón izquierdo, derecho o central del ratón pulsado (o un dedo) desplazas la vista, también al 100 %. Los botones de flecha transparentes arriba, abajo, a la izquierda y a la derecha del borde del mapa mueven el mapa una casilla cada uno. Los botones de la esquina inferior derecha del mapa muestran el zoom y lo restablecen al 100 % con un clic (tecla `0`).

## 5. Desarrollo de una ronda

Una ronda se ejecuta en un orden fijo en cuanto pulsas «Siguiente ronda» o escribes `N`:

1. Los edificios producen y consumen materias primas, energía y agua.
2. Se consumen comida y oxígeno; la escasez baja la satisfacción y la salud. Los medicamentos solo se consumen en las infecciones.
3. Pueden ocurrir eventos (ataques de animales, infecciones, golpes de suerte).
4. Nacimientos y madurez: los niños se hacen adultos después de 3 rondas y entonces forman familias.
5. Mantenimiento: cada edificio paga 1 de metal cada dos rondas, de forma alterna: la mitad paga esta ronda y la otra mitad la siguiente. Sin metal, el edificio se desgasta y a 0 % se convierte en ruina.
6. La ronda aumenta en uno.

La **previsión** y el **equilibrio** a la derecha muestran antes de la ronda lo que va a pasar. La línea de aviso bajo el mapa explica errores y consecuencias.

## 6. Materias primas e indicadores

**Modos de juego (juego libre y multijugador):** el modo escala los recursos iniciales y el consumo por persona. El número de rondas solo se aplica en multijugador; en el juego libre no hay límite de rondas. La campaña usa valores fijos.

| Modo | Rondas (multijugador) | Recursos iniciales | Consumo por persona |
| --- | --- | --- | --- |
| Rápido | 8 | ×1,5 (270 O₂, 390 comida, 360 agua, 120 energía, 90 metal, 12 semiconductores) | ×1,0 |
| Estándar | 16 | ×1,0 (180 O₂, 260 comida, 240 agua, 80 energía, 60 metal, 8 semiconductores) | ×0,6 |
| Difícil | 24 | ×0,8 (144 O₂, 208 comida, 192 agua, 64 energía, 48 metal, 6 semiconductores) | ×0,6 |

El factor de los recursos iniciales también se aplica a medicamentos, mineral, silicio y hielo (Estándar: 4 / 2 / 2 / 2). El consumo por persona se aplica a comida, agua y oxígeno y se redondea hacia arriba; el mantenimiento de edificios y el consumo de los hábitats no cambian. La campaña usa ×1,0.

- **O₂ (oxígeno):** cada habitante respira 1 O₂ por ronda (por el factor del modo), y cada hábitat necesita además 1 O₂. Si la reserva llega a 0, muere un habitante.
- **Comida:** los adultos comen 2, los niños 1 de comida por ronda (por el factor del modo). La escasez baja la satisfacción y la salud.
- **Agua:** los adultos necesitan 2, los niños 1 de agua por ronda (por el factor del modo). El agua solo llega a los habitantes de la base y de los hábitats conectados. Cada hábitat necesita 1 de agua, y los invernaderos y las clínicas también consumen agua. Si el agua no alcanza, primero se abastece a las personas, luego a las viviendas, luego a los invernaderos y clínicas.
- **Energía:** la base aporta 20 de energía por ronda. Con escasez de energía, las instalaciones trabajan a media potencia.
- **Medicamentos y salud:** la clínica produce medicamentos y sube la salud. Los medicamentos protegen ante infecciones.
- **Mineral, silicio, hielo:** se extraen en las minas y en el extractor de hielo y se procesan en la fundición, la fábrica de semiconductores y la planta de agua.
- **Metal y semiconductores:** material de construcción para casi todos los edificios y para reparaciones.
- **Aguas residuales y residuos:** las aguas residuales vienen de las personas y las viviendas, los residuos de las personas y las instalaciones en marcha. Demasiadas aguas residuales aumentan el riesgo de infección, demasiados residuos bajan la higiene.

## 7. Edificios

Los edificios se desbloquean jugando: al principio solo está libre el hábitat de oxígeno (además de las casillas de conexión). La primera construcción desbloquea los siguientes edificios; una ruina no vuelve a bloquear nada. Hábitat de oxígeno → Hábitat, Invernadero, Valla de seguridad, Campo solar, Planta de agua, Extractor de hielo/Bomba de pozo profundo/Bomba de estanque; Campo solar → Aerogenerador; Hábitat → Mina de mineral; Mina de mineral → Cantera de silicio, Fundición; Cantera de silicio + Fundición → Fábrica de semiconductores; Hábitat + Invernadero → Clínica y laboratorio; Planta de agua + Hábitat → Planta de aguas residuales; Invernadero + Planta de agua → Estación de reciclaje; Fábrica de semiconductores + Clínica y laboratorio → Laboratorio de investigación.

Todos los edificios necesitan una conexión a la base, excepto la base misma. Los edificios directamente junto a la base o junto a un edificio conectado están conectados automáticamente. Para huecos colocas **casillas de conexión** (2 de metal). Una casilla de conexión lleva camino, cable eléctrico y tubería de agua a la vez. Los edificios transmiten la conexión. Los edificios nunca se demuelen; a 0 % de estado son ruinas y se pueden reparar.

Los valores se aplican por ronda. «Escasez» significa escasez de energía (media potencia).

| Edificio | Coste | Trabajadores | Efecto | Consumo | Terreno |
| --- | --- | --- | --- | --- | --- |
| Hábitat | 6 de metal, 1 semiconductor | 0 | +15 de energía, +10 de vivienda, +2 de satisfacción | 1 O₂, 1 de agua | roca, regolito |
| Hábitat de oxígeno | 6 de metal, 2 semiconductores | 2 | +40 O₂ (escasez: +20) | 6 de energía | roca |
| Invernadero | 5 de metal, 1 semiconductor | 2 | +40 de comida, +3 O₂ (escasez: +20, +0) | 10 de agua, 6 de energía | regolito, arena |
| Clínica y laboratorio | 8 de metal, 2 semiconductores | 2 | +2 de medicamentos, +3 de salud (escasez: +0) | 4 de agua, 4 de energía | roca, regolito |
| Campo solar | 4 de metal, 2 semiconductores | 1 | +25 de energía | – | arena, regolito |
| Aerogenerador | 5 de metal, 1 semiconductor | 1 | +20 de energía (solo con atmósfera) | – | roca, regolito |
| Mina de mineral | 6 de metal | 2 | +8 de mineral (escasez: +4) | 6 de energía | roca, regolito con mineral |
| Cantera de silicio | 6 de metal | 2 | +3 de silicio (escasez: +2) | 6 de energía | arena, regolito con silicio |
| Extractor de hielo | 5 de metal | 2 | +4 de hielo (escasez: +2) | 6 de energía | roca, regolito con hielo |
| Fundición | 6 de metal | 2 | hasta 5 ciclos: 4 de mineral → 6 de metal (escasez: 2 de mineral → 3 de metal) | 6 de energía | roca, regolito |
| Fábrica de semiconductores | 8 de metal | 2 | hasta 5 ciclos: 4 de silicio → 1 semiconductor | 6 de energía | roca, regolito |
| Planta de agua | 6 de metal, 1 semiconductor | 2 | hasta 5 ciclos: +20 de agua por ciclo (escasez: +10); hielo: 2 de hielo por ciclo; planetas líquidos: 1 ciclo por bomba | 6 de energía | roca, regolito |
| Bomba de pozo profundo | 5 de metal | 2 | aporta 1 ciclo de agua bruta para una planta de agua | 6 de energía | roca, regolito, arena (Erebus-9) |
| Bomba de estanque | 5 de metal | 2 | aporta 1 ciclo de agua bruta para una planta de agua | 6 de energía | solo casilla de estanque (Gaia-7) |
| Planta de aguas residuales | 8 de metal, 1 semiconductor | 2 | limpia 120 aguas residuales → 80 de agua (escasez: 60 → 40) | 6 de energía | roca |
| Estación de reciclaje | 8 de metal, 1 semiconductor | 2 | limpia 60 residuos → 2 de metal (escasez: 30 residuos → 0 de metal) | 6 de energía | roca, regolito |
| Conexión | 2 de metal | 0 | camino, cable y tubería en una casilla | – | sin cráter, sin estanque |
| Valla de seguridad | 4 de metal | 0 | cierra la colonia con casillas de valla, edificios y borde del campo | – | casilla libre (sin cráter, sin estanque) o edificio (también en un estanque) |

Mantenimiento: cada edificio operativo paga 1 de metal cada dos rondas. Sin metal, aumenta el desgaste. La reparación cuesta 1 de metal por cada 20 % iniciado de estado faltante, como máximo 5 de metal.

### Reglas de la valla

- Las casillas de valla se unen a casillas de valla vecinas y a edificios.
- Una valla sobre un edificio y un edificio sobre una casilla de valla están permitidos. Ambos cuentan como muro.
- Una valla que termina en el borde del campo está cerrada allí.
- La colonia está segura cuando la base y todos los edificios quedan dentro de una zona cerrada y aún hay terreno libre fuera. Una sola valla en una esquina no cierra nada.
- En planetas sin animales (Erebus-9, Nyx-4) no hace falta valla.

## 8. Población y trabajadores

- **Vivienda:** la base ofrece 50 plazas, cada hábitat +10. El indicador muestra ocupación e higiene. El 80–100 % de la capacidad abastecida es óptimo y da satisfacción. Por encima hay hacinamiento y baja la satisfacción, la salud y la higiene.
- **Agua y vivienda:** un hábitat sin conexión no cuenta como abastecido. La demanda de agua de los habitantes depende de las personas abastecidas.
- **Niños, edad y nacimientos:** los adultos envejecen 1 por ronda y mueren de vejez a los 30 rondas (la población inicial está repartida por igual). Los nacimientos siguen aunque no haya vivienda libre y causan hacinamiento: eso cuesta satisfacción, salud e higiene. Una política como el Control de natalidad ayuda contra la superpoblación. Los niños se hacen adultos después de 3 rondas.
- **Trabajadores:** cada edificio necesita trabajadores (ver tabla). Si los adultos no alcanzan para todos los puestos, todas las instalaciones trabajan proporcionalmente más débiles (eficiencia = adultos ÷ puestos). La información del edificio muestra el rendimiento real y el porcentaje.
- **Residuos e higiene:** las personas y las instalaciones en marcha producen residuos. La estación de reciclaje los limpia. Por encima de 100 residuos baja la higiene; con mucha cantidad de residuos también baja la salud.

## 9. Política

Eliges una política en cualquier momento. Se aplica de inmediato para la siguiente ronda.

| Política | Efecto |
| --- | --- |
| Equilibrado | Sin ventajas ni desventajas |
| Suministro | +2 de comida, +2 de agua, +1 O₂ por ronda |
| Expansión | +25 % de mineral, silicio, hielo, metal y semiconductores (redondeado hacia arriba) |
| Seguridad | +2 de salud, ataques de animales 2 niveles más débiles, infecciones necesitan 1 medicamento menos (mínimo 1) |
| Familia | +50 % de progreso de nacimientos, +1 de satisfacción por ronda |
| Separación de sexos | −50 % de progreso de nacimientos, −2 de satisfacción por ronda (contraparte de Familia) |
| Control de natalidad | −75 % de natalidad · −3 de satisfacción |
| Cuarentena | −55 % de rendimiento, −4 satisfacción; frena las pandemias y acorta los brotes |

## 10. Eventos

En planetas con animales, los animales pueden atacar. Una valla cerrada los mantiene fuera. Las infecciones cuestan medicamentos y salud; las clínicas y la higiene ayudan. Las misiones tienen eventos fijos en ciertas rondas; la previsión muestra lo que amenaza en la ronda actual.

Pequeñas historias pueden golpear la colonia en cualquier momento: un accidente laboral, un juego peligroso, un asesino, un edificio que explota o una fuga de oxígeno. Algunas matan habitantes. La política Seguridad reduce el riesgo de incidentes y los guardias atrapan a un asesino. Una pandemia estalla sin vacuna y dura varias rondas. Sin aislamiento, mata habitantes cada ronda. La política Cuarentena frena la propagación, acorta el brote y reduce las muertes a una fracción, pero todas las instalaciones rinden entonces solo al 45 % (−55 % de productividad) y la satisfacción baja 4 por ronda. Los nacimientos se pausan durante una pandemia.

Un impacto de cometa oscurece el cielo durante 3 rondas: los campos solares no producen electricidad y solo los aerogeneradores y los hábitats siguen abasteciendo a la colonia (en planetas sin atmósfera, solo la base y los hábitats). Un terremoto daña muchos edificios a la vez; algunos quedan en ruinas y hay que repararlos. La política Seguridad reduce el riesgo de ambos.

Los golpes de suerte son eventos positivos, el contrapunto de los incidentes. Hay como máximo un golpe de suerte por ronda, y nunca en la misma ronda que un incidente, un ataque de animales, una infección o una pandemia. Un carguero de la Tierra trae comida, agua y dulces: la satisfacción sube. Una bendición de la cosecha trae más comida. Una lluvia de meteoros aporta metal y semiconductores. Un boom de bodas sube la satisfacción y el progreso de nacimientos. Un festival espontáneo sube la satisfacción y cuesta algo de comida. Un equipo médico de la Tierra trae medicamentos y mejora la salud. La previsión de peligros muestra la probabilidad en su propia entrada; en el tutorial no hay golpes de suerte.

## 11. Multijugador

1. Abre la web publicada <https://exo-manager.freebuff.site>. Allí el servidor multijugador ya está incluido. En local lo inicias con `node server.js` y abres el juego por la dirección del servidor (p. ej. `http://localhost:3000`).
2. En la pantalla de inicio, en «Multijugador», escribe tu nombre, elige planeta, número de jugadores (2–4) y modo de juego y pulsa «Crear sala». Recibes un código de sala de 5 caracteres.
3. Los demás jugadores se unen con el código de sala.
4. El anfitrión inicia la partida.

Reglas en multijugador:

- Todos juegan en el mismo planeta. Cada casilla y cada yacimiento solo puede usarlo un jugador. Los yacimientos tienen una reserva común y los explotan todos los jugadores juntos.
- Cada jugador tiene su propia base y su propia partida. Cada uno construye en su propia zona; el servidor comprueba cada acción.
- **Comercio:** ofrece materias primas o acepta una oferta. Por jugador se permiten hasta 5 ofertas abiertas. Los tratos justos dan +3 de satisfacción a ambos lados; las ofertas abusivas cuestan 5 de satisfacción a quien las hace.
- **Rondas:** cuando termines, pulsa «Listo para la siguiente ronda». La ronda empieza en cuanto todos están listos. Quien no envía señal de vida durante más de 15 segundos (p. ej. porque cerró el navegador) cuenta como listo y no bloquea la ronda. Si todos los jugadores están ausentes, ninguna ronda continúa.
- El número de rondas depende del modo de juego: Rápido 8, Estándar 16, Difícil 24. Después de la última ronda, las colonias se valoran en conjunto; no hay un ganador individual.
- No hace falta cuenta: el multijugador recuerda tu puesto en el navegador. Tras recargar (F5) vuelves automáticamente a la misma sala y a tu puesto mientras la partida siga en curso.
- **Enlace de sesión:** en la sala de espera y durante la partida, «Copiar enlace de sesión» copia un enlace que contiene el código de la sala y tu acceso personal. Ábrelo en el mismo navegador o en otro (p. ej. otra pestaña u otro dispositivo) para seguir como el mismo jugador. El acceso va en el fragmento de URL después del `#` y no se envía al servidor como parte de la dirección; el juego solo lo envía en la cabecera `Authorization` o en el cuerpo de la petición. No compartas el enlace con otros jugadores o ocuparán tu puesto.

## 12. Guardar y cuentas

- El juego guarda automáticamente en el navegador después de cada acción.
- Con «Guardar» creas además una partida propia (hasta 10).
- Las cuentas están ligadas localmente al navegador: nombre de usuario y código de 8 caracteres (formato `XXXX-XXXX`). El código se trata como contraseña y se muestra una sola vez.
- Las salas y partidas multijugador se guardan en el servidor (en local en la carpeta `data/`, en la web en la base de datos D1); el navegador solo recuerda tu puesto y tu sesión.

## 13. Consejos para empezar

1. Construye primero un hábitat para más vivienda y satisfacción.
2. Asegura electricidad (campo solar o aerogenerador) y una fuente de agua con planta de agua.
3. Construye un invernadero para comida y un hábitat de oxígeno antes de que escaseen las reservas.
4. Conecta los edificios en cadena o colócalos directamente uno al lado del otro.
5. Reserva metal para mantenimiento y reparaciones.
6. En planetas con animales, construye una valla cerrada alrededor de la base y de todos los edificios antes de los primeros ataques.
7. Revisa la previsión y la línea de aviso antes de cada ronda.

## 14. Estructura técnica (para desarrolladores)

- `js/logic.js` contiene reglas y cálculos y también funciona en Node (para servidor y pruebas).
- `js/render.js` dibuja el mapa. Las animaciones lentas van con un temporizador en vez de cada fotograma.
- `js/main.js` conecta interfaz, entrada, partida y multijugador.
- `server.js` usa solo módulos integrados de Node (`http`, `fs`, `path`, `crypto`, `zlib`) y entrega cabeceras de seguridad incluida la Content Security Policy. Está pensado para juego local y pruebas.
- `worker.js` lleva el mismo juego y la misma API multijugador a Freebuff Sites (Cloudflare Worker). Las salas se guardan allí en la base de datos D1 `DB`.
- Endpoints multijugador: `/api/mp/ping`, `/api/mp/rooms`, `/api/mp/rooms/<CODE>/join|start|action|leave|state|events`. Los mensajes para actualización en vivo van por Server-Sent Events (flujo), el token viaja en la cabecera `Authorization`.
- Ubicación de los datos multijugador locales: `data/multiplayer.json` (modificable con `EXO_DATA_DIR`).
- `scripts/build.js` agrupa los scripts de `js/` en `js/app.bundle.js` sin dependencias. Los paquetes de idioma de `js/lang/` no se agrupan; se cargan uno a uno al inicio y al cambiar de idioma. Después de cada cambio en scripts o textos, ejecuta `node scripts/build.js`.
- La guía en el juego y el botón «Leer la guía del juego» en la página de inicio (entre la elección de idioma y las opciones de juego) cargan los archivos Markdown de `docs/` (en la web bajo `/docs/`); un pequeño renderizador en `js/main.js` los convierte en HTML seguro.
- Versionado: `VERSION`, `CHANGELOG.md` y etiquetas Git `vMAJOR.MINOR.PATCH` (ver README).

## 15. Licencia

Exo-Manager – Copyright © 2026 Digiseb. Software libre bajo la GNU General Public License, versión 3 (`GPL-3.0-only`). Ver [`LICENSE`](../LICENSE).
