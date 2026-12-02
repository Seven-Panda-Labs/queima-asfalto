# Changelog

[Português](change-log.md) | [English](change-log.en.md) | [Español](change-log.es.md) | [Deutsch](change-log.de.md) | [Français](change-log.fr.md) | [Italiano](change-log.it.md) | [العربية](change-log.ar.md)

---

## [1.102.0] - 2026-12-02

### Añadido

- **Estado en la lista:** en Eventos, el estado de una carrera se cambia en la propia lista, sin abrir el formulario.

### Cambiado

- **Lesión o enfermedad:** la razón Lesión, para una carrera sin resultado, ahora incluye enfermedad.

---

## [1.101.0] - 2026-11-29

### Añadido

- **Previsión meteorológica:** en las dos semanas antes de una carrera con ubicación, la página del evento muestra el tiempo previsto para el día: cielo, temperatura, lluvia y viento. En un parkrun, a las 9:00.
- **Condiciones en la carrera:** la página de una carrera ya corrida, con ubicación, muestra el tiempo que hizo ese día: cielo, temperatura, lluvia, viento y punto de rocío. Con archivo de actividad, en las horas de la carrera y en el punto de salida. También en las carreras antiguas. En un parkrun sin archivo, a las 9:00.
- **Temperatura en el análisis:** en Temporada a temporada, cuánto por encima o por debajo de tu forma de entonces corriste en cada temperatura, de 5 en 5 °C, con las negativas aparte.

### Cambiado

- **Estacionalidad:** cada mes muestra cuánto por encima o por debajo de tu forma de entonces corriste, y no el índice medio. Un buen año ya no hace parecer mejores los meses en que cayó.

---

## [1.100.0] - 2026-11-26

### Cambiado

- **Deseos ya en el calendario:** los que ya están programados o se han corrido pasan a una lista aparte, atenuada, con su fecha o su año. Arriba queda solo lo que falta.

### Corregido

- **Una carrera, una identidad:** vincular un evento o un deseo al catálogo ya no crea una segunda copia de la misma carrera. Un ancla marcada en el evento ahora aparece también en el deseo.

---

## [1.99.0] - 2026-11-20

### Añadido

- **Resultados de Berlin-Timing:** las carreras cronometradas por Berlin-Timing ya se pueden importar. Basta con el enlace de la página de la carrera: la fecha del evento elige la edición. Quedan fuera los triatlones, los relevos y las clasificaciones por equipos.

---

## [1.98.1] - 2026-11-20

### Corregido

- **Flecha de la lista «Anteriores»:** ya no queda pegada al borde redondeado del botón.

---

## [1.98.0] - 2026-11-18

### Añadido

- **Italiano:** la aplicación ya está disponible en italiano, con los correos y los recordatorios. Elígelo en Ajustes.

---

## [1.97.0] - 2026-11-18

### Añadido

- **Anclas en la lista de eventos:** las pruebas ancla llevan un ⚓ después del nombre.

### Cambiado

- **Filtro de año más corto:** Eventos, Objetivos y Análisis muestran la temporada actual, las siguientes y la última ya pasada. Las más antiguas pasan a una lista «Anteriores».

---

## [1.96.1] - 2026-11-18

### Corregido

- **Enlaces de resultados de Pacer y STGK:** un evento con uno de estos enlaces ya se guarda, en lugar de dar error.

---

## [1.96.0] - 2026-11-16

### Cambiado

- **«Este recorrido», más claro:** los ritmos llevan /km, para no confundirse con tiempos. Antes de una carrera, las ediciones anteriores muestran también el tiempo hecho y el objetivo dice de qué ritmo sale. Cada fecha abre esa edición.

---

## [1.95.1] - 2026-11-15

### Corregido

- **Borrar una cuenta en Admin:** si los archivos de la cuenta no se pueden borrar, el aviso dice que pueden quedar, en lugar de contarlos como borrados.

---

## [1.95.0] - 2026-11-15

### Añadido

- **Última visita:** la tabla de cuentas de Admin muestra hace cuánto usó la app cada cuenta, con la fecha y la hora al pasar el ratón.

---

## [1.94.0] - 2026-11-15

### Corregido

- **Deseos:** marcar una carrera del catálogo con el corazón, o devolver un evento a la bucket list, siempre daba error. Vuelve a funcionar, igual que guardar la nota de un deseo.
- **Resultados de Davengo:** el enlace de la edición basta para encontrar tu resultado, sea cual sea la distancia que corriste. También sirve un enlace a otra distancia de la misma edición.

---

## [1.93.0] - 2026-11-15

### Añadido

- **Carreras en el gráfico de peso:** cada carrera completada en el periodo registrado aparece como una línea verde, con su nombre al tocarla.

### Corregido

- **Acciones en las listas en el móvil:** en las listas de eventos y de planificación, las acciones quedan en un solo botón (⋯) que las abre con su nombre. La carrera vuelve a caber en la fila.
- **Páginas más anchas que la pantalla:** eventos, planificación y privacidad ya no se desplazan hacia los lados en el móvil. El pie de página gana márgenes.

---

## [1.92.0] - 2026-11-04

### Corregido

- **GPX de Garmin:** ahora se lee la frecuencia cardíaca, en el resumen y en cada kilómetro.

---

## [1.91.0] - 2026-10-30

### Corregido

- **Recordatorios y cambio de hora:** llegan el día y a la hora correctos, aunque cambie la hora antes de la carrera.

---

## [1.90.0] - 2026-10-19

### Añadido

- **Notas en el registro de peso:** marca un día con una nota corta (inicio del entrenamiento, pausa, dieta), con o sin peso. Aparece como una bandera en el gráfico.

---

## [1.89.0] - 2026-10-12

### Añadido

- **Web oficial de la carrera:** un enlace en las listas de eventos y deseos y en la página del evento. En los parkruns, abre la página del evento.

### Cambiado

- **Listas más compactas:** en eventos, planificación y descubrimiento, el lugar y el ritmo van bajo el nombre y el tiempo, y las acciones quedan siempre a la vista.

### Corregido

- **Webs del catálogo:** la administración añade `https://` si falta y rechaza direcciones no válidas.
- **Parkruns cerca de ti:** medidos desde tu parkrun habitual, o desde el radio elegido en la búsqueda.

---

## [1.88.0] - 2026-10-12

### Cambiado

- **La misma navegación en todas las secciones:** las pestañas de Admin usan ahora el mismo control que Ajustes y las vistas. Los filtros siguen siendo pastillas sueltas, para distinguir lo que cambia la vista de lo que filtra la lista. Cada sección tiene un título fijo y una línea que explica para qué sirve.
- **Ver los datos de quien comparte contigo:** se elige la persona una vez, en el menú de la cuenta (tus iniciales, al final de la cabecera), y la elección se mantiene en Eventos, Análisis, Objetivos y Planificación. Una franja bajo el menú dice de quién son los datos y te devuelve a los tuyos. Mientras tanto, el menú solo muestra las secciones que esa persona comparte, y abrir otra página vuelve a tus datos. Cerrar sesión también pasó a ese menú, y la pestaña Cuenta salió de Ajustes.

---

## [1.87.0] - 2026-10-06

### Añadido

- **Resultados de Pacer:** la Media Maratón de Cardiff cambió a esta plataforma y ya se puede importar. El puesto sigue el reloj con el que clasifica la carrera, de salida o de chip.
- **Archivos FIT:** los archivos de actividad ya se pueden subir en FIT, el formato en que graban los relojes. Conserva la altitud, la frecuencia cardíaca y la distancia que las exportaciones GPX y TCX a veces pierden.

### Corregido

- **Ya no se inventa desnivel en carreras llanas:** la altitud que oscila de segundo a segundo, como la del GPS, sumaba cientos de metros que nunca se subieron. El perfil del recorrido sigue apareciendo, ahora sin total, y la nota contigua explica por qué.

---

## [1.86.0] - 2026-10-01

### Corregido

- **Los parkruns ya no piden sorteo ni plazos:** la página del evento ofrecía anotar el sorteo, las fechas de inscripción y el precio, que un parkrun no tiene, y ese formulario ya no se abre para ellos.

---

## [1.85.0] - 2026-09-27

### Añadido

- **Registro de peso:** una nueva herramienta para registrar el peso de cada día, con un gráfico a lo largo del tiempo y la variación de los últimos 7 y 30 días. La lista de registros queda plegada debajo. Solo guarda el peso y el día, nunca se comparte, entra en la copia de seguridad y se borra con la cuenta.

---

## [1.84.0] - 2026-09-27

### Añadido

- **Herramientas:** una entrada nueva en el menú para pequeñas ayudas al preparar la temporada, independientes del resto de la app.
- **Calculadora de ritmo:** da dos de distancia, tiempo y ritmo y calcula el tercero, con atajos para las distancias elegidas en los ajustes, y distancias y ritmos en km o en millas.

---

## [1.83.0] - 2026-09-27

### Cambiado

- **Menú compacto en pantallas pequeñas:** en un móvil la navegación cabe en una línea, con la sección actual y un botón que abre las demás, en lugar de ocupar tres filas encima de cada página.

---

## [1.82.0] - 2026-09-25

### Cambiado

- **Planificación, en lugar de Bucket List:** la temporada es el camino hasta cada prueba ancla, con las pruebas que la preparan en línea, el tiempo entre ellas, y el espacio entre dos abriendo el catálogo con esas fechas.
- **Marcar y programar sin formularios:** un corazón en el catálogo marca la prueba como deseo, y el botón de calendario la pone en la temporada con la fecha que el catálogo publica.
- **Un deseo es un marcador:** deja de tener nombre, lugar y distancia propios, que son los de la prueba, y se queda solo con tu nota.
- **El sorteo y los plazos viven en la prueba:** salen del camino de todos y se quedan donde importan, en las pruebas ancla con inscripción disputada.
- **El mapa de deseos lee el lugar de la prueba:** una prueba marcada en el catálogo guarda ahora las coordenadas que el catálogo publica, y el mapa muestra lo que sabe la prueba en vez de lo que el deseo había copiado.
- **La app aprende dónde están las pruebas del catálogo:** cada noche averigua hasta trescientas, a partir del pueblo y el país que publican las fuentes. Dos tercios del catálogo no traía coordenadas, y sin ellas una prueba no aparece en el mapa ni en una búsqueda por radio.
- **Los deseos van en el orden en que ocurren:** cada uno dice la fecha de su próxima edición, en cuanto el organizador la publica y la recogida la trae, o el mes en que la prueba suele caer mientras no hay fecha, y la lista sigue ese orden en vez del alfabeto.
- **Una inscripción puede existir antes que el calendario:** un sorteo entregado con un año de antelación, o una prueba que falló y vas a intentar la temporada siguiente, aparecen en la planificación de esa temporada y se abren para editar plazos, sin fecha fijada.
- **Las acciones de cada fila son iguales en todas partes:** el catálogo y los parkruns dejan de mezclar enlaces, emojis y botones de color, y usan los mismos iconos con etiqueta que Eventos usa desde siempre. El panel de compartir pasó dentro de los deseos, que es lo que se comparte.

---

## [1.81.0] - 2026-09-18

### Añadido

- **Preguntar más tarde:** en la lista de pruebas a la espera de nueva temporada, las marcadas pueden aplazarse una semana, un mes o tres meses, para leer las que aún no has visto sin pasar diez páginas.
- **El total es el total:** el número de arriba de esa lista son ahora las pruebas que de verdad esperan, contadas en el servidor, en vez de crecer con cada «Mostrar más».

---

## [1.80.0] - 2026-09-18

### Corregido

- **Deshacer un barrido de pruebas retiradas vuelve a funcionar:** el motivo se escribía como nulo en vez de borrarse, y las reglas rechazaban toda la escritura.

---

## [1.79.0] - 2026-09-18

### Corregido

- **Los parkruns salen del calendario de pruebas anuales:** se leían de los calendarios alemanes como pruebas con fecha e inscripción, junto al mismo lugar en el catálogo de parkrun de la app. Las pruebas anuales con «park run» en el nombre, como el Brescia Park Run, se quedan.

---

## [1.78.0] - 2026-09-18

### Corregido

- **La recogida diaria tiene tiempo de terminar:** su último paso, la lista de posibles duplicados, corría el riesgo de quedarse sin hacer cuando la fuente del día era grande.

---

## [1.77.0] - 2026-09-18

### Corregido

- **«Mostrar más» ya sabe cuándo ha terminado:** en la lista de pruebas confirmadas sin edición futura, el botón repetía la última página sin fin y el total de arriba crecía con ella. Tampoco se salta pruebas que comparten fecha.

---

## [1.76.0] - 2026-09-18

### Cambiado

- **También en las pruebas de kilometerliebe.de:** su enlace pasa a ser el sitio del organizador, como ya ocurría en las otras dos plataformas. Son 267 pruebas, resueltas en unas cuantas noches.

---

## [1.75.0] - 2026-09-18

### Cambiado

- **La lista de duplicados dice por qué pregunta:** cuando las dos pruebas apuntan a la misma página del organizador, la lista la muestra bajo el par.

---

## [1.74.0] - 2026-09-18

### Añadido

- **Pruebas repetidas con el mismo sitio:** la lista de posibles duplicados empareja dos pruebas que apuntan a la misma página del organizador, aunque cada calendario las haya archivado en un pueblo distinto.

---

## [1.73.0] - 2026-09-18

### Añadido

- **El sitio del organizador también en las pruebas nuevas:** cada noche la app lee hasta cien páginas de calendario y cambia el enlace de la plataforma por el sitio de la carrera.

---

## [1.72.0] - 2026-09-18

### Corregido

- **Lo que se decide en el catálogo sobrevive a la recogida:** el sitio del organizador, el motivo de una prueba retirada y el «esto es una carrera» desaparecían en la recogida de la noche siguiente.

---

## [1.71.0] - 2026-09-18

### Cambiado

- **El enlace de una carrera pasa a ser el sitio del organizador:** hasta ahora era la página del calendario donde se encontró, lo que obligaba a un segundo clic para llegar al sitio real. La página de origen se guarda aparte.

---

## [1.70.0] - 2026-09-17

### Añadido

- **Decir "son carreras" y no volver a verlas:** en la lista de lo que parece otro deporte, las que son carreras de verdad quedan marcadas y dejan de aparecer. Con deshacer, por si el sí fue demasiado rápido.

---

## [1.69.0] - 2026-09-17

### Añadido

- **Resultados de STGK:** las carreras cronometradas por STGK, en el norte de Alemania, ya importan tu resultado automáticamente. Pega el enlace de resultados de la prueba y la app encuentra la clasificación correcta entre las varias distancias del día.

---

## [1.68.0] - 2026-09-17

### Añadido

- **Listar lo que no parece una carrera:** en la administración, un botón busca triatlones, marchas y similares por el nombre, para decidir en bloque. Una carrera con marcha al lado queda fuera de la lista, porque es una carrera.

---

## [1.67.0] - 2026-09-17

### Añadido

- **Sacar varias carreras del catálogo de una vez:** eliges las filas, das una razón, y salen todas. Con un botón para deshacer la limpieza entera, por si fue demasiado lejos.

---

## [1.66.0] - 2026-09-17

### Corregido

- **Sacar una carrera del catálogo pide solo la razón:** ya no exige distancias, fuente, ni obliga a marcarla como verificada. Un triatlón leído como carrera no tiene distancia que merezca inventarse.

---

## [1.65.0] - 2026-09-17

### Añadido

- **Importar el resultado de parkrun desde la página impresa:** parkrun no permite la búsqueda automática, pero sí imprimir los resultados a PDF. Abre ese archivo en el editor del resultado y la app saca de ahí tu tiempo, tu puesto y el tamaño del campo. Se leen las dos versiones de la página, la compacta y la detallada. El archivo se lee en tu dispositivo y no se envía a ninguna parte.

### Corregido

- **Un nombre abreviado ya no coincide con la persona equivocada:** cuando alguien omite el apellido, los resultados muestran algo como «Jonas S». La app trataba esa inicial como un fragmento suelto, lo que la hacía coincidir con casi cualquier nombre. Ahora tiene que ser el principio de uno.

---

## [1.64.0] - 2026-09-17

### Añadido

- **Importar el resultado del PDF oficial:** donde el cronometrador publica la clasificación pero bloquea la búsqueda, como en MaxFunSports, descarga el PDF y ábrelo en el editor del resultado. La app te encuentra en la tabla y rellena tiempo y puesto. El archivo se lee en tu dispositivo y no se envía a ninguna parte.

---

## [1.63.0] - 2026-09-17

### Corregido

- **Corregir un resultado a mano ya no queda tapado:** el botón de volver a buscar cubría el lápiz de editar. Ahora están uno al lado del otro.
- **Registrar un resultado ya no acaba en nada:** el atajo del cronómetro llevaba a una página que ya no existe, y una carrera ya corrida solo ofrecía el formulario tras marcarla como completada.

### Cambiado

- **La búsqueda automática en MaxFunSports queda desactivada:** el sitio bloquea toda lectura automática. El tiempo se registra a mano.

---

## [1.62.0] - 2026-09-14

### Añadido

- **El calendario de un segundo cronometrador:** el descubrimiento ya puede leer 32 carreras en Renania, cada una con el sitio de la propia carrera, y todas resuelven a una plataforma de resultados que la app importa. Sigue apagado hasta que lo actives.

---

## [1.61.0] - 2026-09-14

### Cambiado

- **Al marcar una inscripción como hecha, te preguntamos el precio:** solo si el catálogo no tiene ninguno, y nunca bloqueando. Ningún calendario publica precios, así que quien pagó es la única fuente. La moneda pasa a ser una lista, para que el precio no se pierda por tres letras.

---

## [1.60.0] - 2026-09-14

### Corregido

- **El puesto oficial ya no se recalcula:** cuando una prueba de RaceResult escribía la columna del puesto general como `GesPl.p`, la importación no la reconocía y rehacía la clasificación ordenando tiempos. El número salía cercano pero equivocado, sin nada que lo delatara.
- **Una página que solo incrusta RaceResult ya se reconoce:** la dirección que copia el corredor no lleva ningún fragmento, y la importación la rechazaba. Ahora la página se lee y la prueba sale del propio incrustado.

---

## [1.59.0] - 2026-09-14

### Añadido

- **La carrera celebra lo que cambió:** al guardar un resultado aparece un panel con confeti para una nueva marca personal, un objetivo del año cumplido, una meta de rendimiento, el estreno en una distancia, el récord de un recorrido y los números redondos, en lugar del simple aviso de resultado guardado. Lo que la carrera marcó permanece en su página para siempre, incluso después de ser superado, y quien prefiere menos movimiento no recibe confeti.

### Cambiado

- **La marca personal se lee del tiempo, no del ritmo redondeado:** dos carreras que muestran 5:20 podían estar a tres segundos una de otra, y el desempate no era el mismo en el inicio, en el análisis y en las metas. Los tres siguen ahora la misma regla.

---

## [1.58.0] - 2026-09-13

### Corregido

- **La clasificación ahora dice en qué campo se logró:** en RaceResult, una prueba que publica una lista por categoría daba el tamaño de la categoría como si fuera el total, y se quedaba sin puesto general. En mika:timing, las carreras que separan la clasificación de hombres y mujeres no daban total alguno. Ahora el puesto y el total salen siempre de la misma lista.

---

## [1.57.0] - 2026-09-13

### Corregido

- **Un enlace de resultados imperfecto ya no impide la importación:** pegar la página del propio resultado en RaceResult (`/details1?pid=…`) ahora funciona igual que pegar la lista. En mika:timing, las carreras que publican la búsqueda sin tiempo y sin enlace ya no se quedan fuera: la carrera se encuentra por el selector y el tiempo viene de la página del corredor.

---

## [1.56.0] - 2026-09-13

### Cambiado

- **El nombre de una carrera ya no repite su localidad:** "Paarlauf im Rahmen des Sportabzeichentages - Frankfurt (Oder)" muestra solo el nombre, con la localidad al lado como siempre. Solo cuando la localidad es todo el final del nombre y lo que queda sigue identificando la carrera.
- **En una parkrun ya no aparece la invitación para vincularla al catálogo:** las parkrun no viven en ese catálogo, sus ocurrencias vienen del propio evento parkrun. En una carrera solo llamada "parkrun", sin vínculo con ninguna, la invitación sigue.

---

## [1.55.0] - 2026-09-13

### Cambiado

- **Los nombres de las carreras ya no llevan la edición:** "33. Graz Marathon" pasa a ser "Graz Marathon", porque la carrera es la misma y el número cambia cada año. Un número que forma parte del nombre ("10 Marathon in 10 Tagen") se queda.

---

## [1.54.0] - 2026-09-13

### Corregido

- **Una carrera creada en la administración ya se puede encontrar:** se guardaba sin las palabras que busca el buscador, así que no aparecía en ningún sitio y su identificador bloqueaba a quien intentara crearla de nuevo. El error de identificador repetido ahora lleva a la carrera que lo tiene.

---

## [1.53.0] - 2026-09-11

### Añadido

- **Decir por qué una carrera sale del catálogo:** terminó, no es carrera (triatlón, marcha, bici), o ni siquiera es una prueba. La razón siempre la elige una persona, y lo que no es carrera deja de reescribirse en cada recogida.

---

## [1.52.0] - 2026-09-11

### Corregido

- **Unir dos carreras vuelve a funcionar:** cuando a ambas les faltaba un campo (el enlace de inscripción, por ejemplo), la unión fallaba con "no se pudo guardar" y las dos quedaban como estaban.

---

## [1.51.0] - 2026-09-11

### Cambiado

- **Las carreras fuera de circulación quedan discretas como las unidas:** en la administración, todo lo que el catálogo no muestra a un corredor se lee más apagado que lo que sí muestra.

---

## [1.50.0] - 2026-09-11

### Cambiado

- **Las carreras unidas se distinguen a simple vista:** en la administración, una carrera que apunta a otra queda con el nombre y el fondo más discretos, para no confundirse con la que el catálogo muestra.
- **La moneda de un precio se elige de una lista:** con el código y el nombre en tu idioma, en vez de tres letras a mano, y un precio sin moneda ya no puede guardarse.
- **La zona horaria ya no se pregunta:** viene del país de la carrera, y solo se elige cuando el país tiene de verdad varias, con la lista reducida a ese país. Antes era un campo repetido en cada edición.
- **Fechas en la administración con el calendario de la app:** escritas en el formato de tu idioma (11/09/2026) y no en el del sistema del navegador, y los plazos pasan a ser fecha más hora opcional, en la hora de la carrera.
- **La página oficial se abre desde la lista:** cada carrera en la administración lleva ahora un 🔗 a su fuente, para comprobar la próxima temporada sin entrar en el formulario.

---

## [1.49.0] - 2026-09-11

### Corregido

- **Unir dos carreras ahora conserva lo que ambas sabían:** la carrera que se queda recibe las ediciones, fechas, precios, enlaces de resultados, sitio oficial y distancias de la otra. Antes solo apuntaba, y la información desaparecía de la vista.

---

## [1.48.0] - 2026-09-10

### Añadido

- **Unir dos carreras del catálogo a mano:** en la administración, eliges la repetida, buscas la que se queda y las unes. Antes solo la cola de duplicados unía carreras, y hay nombres que ninguna regla puede comparar.
- **Encontrar una carrera cuyo nombre es casi todo números:** escribir "S25" o "S 25" ya encuentra la carrera, que antes solo aparecía si buscabas "Berlin", entre cientos.

---

## [1.47.0] - 2026-09-10

### Corregido

- **Una fecha mal escrita ya no deja la página en blanco:** una carrera del catálogo con una fecha imposible tumbaba toda la página del evento. Ahora aparece un guion, y la administración usa un selector de fecha que no acepta fechas inválidas.
- **Responder "carreras distintas" quita el par de la lista:** la respuesta se guardaba pero el par seguía en el panel hasta el día siguiente, como si el botón no hiciera nada.

---

## [1.46.0] - 2026-09-10

### Corregido

- **Carreras distintas ya no se fusionan por compartir el día:** compartir día, ciudad y distancia con una carrera ya verificada no la convierte en la misma, y se trataba como copia. Ahora solo los nombres fusionan dos entradas, y una carrera en un pueblo vecino (por ejemplo "Rüdersdorf bei Berlin") ya no cuenta como en la ciudad grande.

---

## [1.45.0] - 2026-09-10

### Corregido

- **Proponer una carrera te vincula a ella:** la carrera que propones queda vinculada a tu evento, con el día y la página de resultados que ya tenías. Antes se creaba la entrada y tú quedabas fuera.
- **Menos carreras repetidas:** la misma carrera guardada dos veces para años distintos ya se reconoce, y proponer una carrera que el catálogo ya tiene en otro año te vincula a esa en vez de crear otra. La localidad de una propuesta ahora viene del final de la ubicación (la ciudad), no del principio (el parque).

---

## [1.44.0] - 2026-09-10

### Añadido

- **Vincular una carrera al catálogo cuenta lo que ya corriste:** las ediciones que corriste con resultado verificado ya llegan al catálogo, y no solo las próximas.
- **Los resultados de cada edición en el catálogo:** al importar un resultado verificado, el enlace a la página de resultados de ese año queda en el catálogo, sin nada que te identifique (una búsqueda por tu nombre o tu fila de la tabla se quedan fuera).
- **Los resultados que otros ya encontraron:** en un evento sin enlace de resultados, el catálogo ofrece la página de ese año, y usarla es un clic tuyo.

### Cambiado

- **La zona horaria se elige de una lista:** por región y con la hora de cada una, en vez de escribir el nombre IANA a mano.

### Corregido

- **Después de decir cuál es la carrera, la caja desaparece:** antes seguía pidiendo lo mismo hasta recargar la página.

---

## [1.43.0] - 2026-09-10

### Añadido

- **La búsqueda por nombre acierta más:** usa todas las palabras que escribes y pone delante las que más coinciden, no las más próximas.
- **Proponer una carrera dice qué sigue:** el mensaje deja claro que no hace falta nada más, y quien mantiene el catálogo ve las propuestas en espera.
- **Panel del catálogo más rápido:** muestra las carreras que necesitan trabajo, cincuenta a la vez, en vez de descargar las cinco mil.
- **El país se elige de una lista:** con los nombres en tu idioma, en vez del código de dos letras.

---

## [1.42.0] - 2026-09-09

### Añadido

- **Buscar una carrera por nombre:** el campo de búsqueda busca en todo el catálogo, y no solo en las carreras que ya estaban en la página.
- **Decir cuál es la carrera:** vincula la carrera de tu evento al catálogo compartido, y las fechas y el precio de la próxima edición llegan rellenados.
- **Proponer una carrera que falta:** si la carrera que corres no está en el catálogo, puedes proponerla en la página del evento.

---

## [1.41.0] - 2026-09-09

### Añadido

- **Duplicados en el catálogo:** cada carrera de la cola de revisión lleva ahora el enlace a su fuente, para distinguir las dos en las páginas de origen.
- **La inscripción ya viene rellenada:** al planificar una carrera que el catálogo conoce, las fechas, los plazos y el precio aparecen rellenados, con la fuente a la vista. Mientras nadie haya verificado la entrada, quedan como sugerencia y la fecha no cuenta como confirmada.
- **Tu resultado oficial mejora el catálogo:** al importar un resultado verificado, le dices al catálogo qué día se corrió la carrera. Un año que no tenía entra de inmediato; corregir una fecha que ya tenía requiere que dos corredores coincidan. Viaja solo el día, nunca quién lo envió, y sigue sin disparar avisos.
- **Cuánto costó, para quien venga después:** al marcar una inscripción como hecha, el precio que pagaste queda en el catálogo. Ninguno de los calendarios que leemos publica precios, así que esto solo existe porque lo dicen los corredores. Cambiar un precio que el catálogo ya tiene requiere que dos corredores coincidan.

---

## [1.40.0] - 2026-09-09

### Añadido

- **Carreras cerca de ti:** la búsqueda gana un radio, de 10 a 250 km, contando desde tu ubicación o desde el pueblo que escribas.
- **Carreras repetidas:** cuando dos filas de la búsqueda son la misma carrera escrita de dos formas, puedes decírnoslo con un toque.

### Cambiado

- **Búsqueda por distancia:** las carreras cuyo calendario solo dice la distancia en la descripción ya entran en el filtro.

### Corregido

- **La misma carrera dos veces:** muchas menos repeticiones en la lista, cuando las fuentes escriben el pueblo, la fecha o el idioma de otra manera.

---

## [1.39.0] - 2026-09-04

### Cambiado

- **Encontrar carreras:** la página pide un filtro antes de mostrar la lista, gana búsqueda por país, y trae los resultados por partes en vez de descargar el catálogo entero al navegador.

---

## [1.38.0] - 2026-09-04

### Corregido

- **Carreras repetidas en el catálogo:** la misma carrera ya no entra dos veces cuando dos fuentes le dan nombres algo distintos, cuando una no publica la distancia, o cuando el nombre del pueblo cambia de sitio.

---

## [1.37.0] - 2026-09-04

### Añadido

- **Carreras en 60 países:** el descubrimiento puede leer un calendario mundial con 2280 carreras, en su mayoría de 5 y 10 km, y calendarios de media maratón de 17 países. Sigue apagado hasta que los actives.

---

## [1.36.0] - 2026-09-04

### Corregido

- **Actualización del catálogo:** una fuente leída solo en parte (por porciones, o cortada por el sitio) ya no se toma por averiada, lo que impedía su actualización.

---

## [1.35.0] - 2026-09-03

### Añadido

- **Más carreras cortas:** el descubrimiento puede leer dos calendarios alemanes llenos de 5 km, 10 km y medias maratones. Sigue apagado hasta que los actives.

### Cambiado

- **El catálogo se actualiza por partes:** el catálogo se actualiza cada día, una fuente por vez, y una fuente caída ya no retrasa a las demás.

### Corregido

- **Self-hosting:** el deploy de las funciones fallaba desde la última actualización de dependencias.

---

## [1.34.0] - 2026-09-03

### Añadido

- **Dos fuentes nuevas:** maratones en 55 países, y carreras alemanas con el precio de la inscripción. Sigue apagado hasta que las actives.

---

## [1.33.0] - 2026-09-03

### Añadido

- **La carretera de la temporada:** el hero muestra tu última carrera, la siguiente y la carrera objetivo, cada una con su cuenta atrás.

### Cambiado

- **Planificar es mover:** planificar una carrera de la bucket list la pasa al calendario y la saca de la lista.
- **Avisos de la temporada:** se quedan en la página de la carrera y ya no desaparecen al planificarla.

### Corregido

- **Distancias con decimales:** ya se puede guardar 42,195 km.
- **Carreras repetidas en el catálogo:** la misma carrera deja de aparecer dos veces con nombres distintos.

---

## [1.32.0] - 2026-09-02

### Añadido

- **Planificación de inscripciones:** la bucket list se agrupa por lo que falta hacer, y cada carrera puede llevar su inscripción: cuándo abre, cuándo cierra, el sorteo y el plazo para asegurar una plaza ya ganada. Con aviso antes de cada plazo.
- **La temporada alrededor de las carreras ancla:** marca las carreras que fijan tu año y la app sugiere dónde encaja una de preparación, avisa cuando algo cae en el afinamiento y muestra el tiempo previsto para el ancla.
- **Cuando falla:** una carrera que pasa sin resultado pregunta qué ocurrió en vez de decir que la perdiste, un abandono cuenta como carrera empezada, y un botón crea el intento de la próxima temporada.
- **Encontrar carreras:** una página nueva busca en el catálogo por mes, distancia y lugar, y añade una carrera a la lista en un clic. Incluye los parkruns cerca de ti.
- **Primeros pasos:** el dashboard de una cuenta nueva abre con cuatro pasos, cada uno explicando qué hace la app con eso. Desaparece al completarlos.

### Cambiado

- **Cuentas esperando aprobación:** el login se rechaza con el motivo, en vez de entrar en una app donde no se podía escribir nada.
- **Self-hosting:** dos fuentes nuevas para el catálogo, apagadas hasta que las actives. Ver [`docs/discovery-sources.md`](docs/discovery-sources.md).

---

## [1.31.0] - 2026-09-01

### Añadido

- **Más distancias:** 1500 m, 3000 m, 15K, 10 millas, 30K, 50K, 50 millas, 100K y 100 millas se suman a las cuatro originales. Las nuevas llegan desactivadas: activa las que corres en Ajustes, Disciplinas.
- **Catálogo de carreras:** la instancia ya conoce carreras por nombre, con la forma de inscripción y los plazos y el sorteo de cada edición. Es lo que avisará antes de que cierren las inscripciones.
- **Área de administración:** aprobar, bloquear y eliminar cuentas, y mantener el catálogo, dentro de la app en lugar de la consola.

### Cambiado

- **Elegir disciplinas es más compacto:** las 13 distancias ahora son pastillas agrupadas en pista, ruta y ultra.
- **Self-hosting:** el administrador pasa a ser un usuario marcado como tal, en vez de una variable de entorno. Ver [`docs/self-hosting.md`](docs/self-hosting.md).

---

## [1.30.0] - 2026-09-01

### Eliminado

- **Se eliminan el import y el export de Excel:** la copia completa en `.zip` cubre lo mismo con más precisión, incluidas fotos, vídeos, archivos de actividad y objetivos, y lo restaura todo con los mismos identificadores. La hoja de cálculo deja de ser una vía de entrada.

---

## [1.29.1] - 2026-08-31

### Cambiado

- **Distribución del esfuerzo más legible:** perder hasta 10 s/km en la segunda mitad ahora cuenta como ritmo constante, y el rojo queda para bajones por encima de 25 s/km. El gráfico aparece desde una carrera, en vez de exigir cinco.
- **Conteos en singular:** "1 vez aquí" en lugar de "1 veces aquí", en las frases que cuentan cuántas veces has corrido un recorrido.

---

## [1.29.0] - 2026-08-31

### Añadido

- **Marca a batir en las carreras que vienen:** al abrir una carrera futura en un recorrido que ya has hecho, ves tu mejor ritmo allí y el tiempo que da en esta distancia.
- **La marca a batir también en el inicio:** la tarjeta de la próxima carrera muestra el tiempo y el ritmo a batir cuando ya has hecho ese recorrido.

### Cambiado

- **Subir archivo solo después de la carrera:** la subida de GPX o TCX ya no aparece en carreras futuras, para que un entrenamiento en el recorrido no acabe archivado como la carrera.

---

## [1.28.0] - 2026-08-30

### Añadido

- **Distribución del esfuerzo:** la página de análisis muestra, carrera a carrera, cuánto bajaste el ritmo en la segunda mitad, y en cuántas carreras ocurre.
- **Comparación del mismo recorrido:** al abrir una carrera que ya has hecho antes, ves dónde queda entre todas tus veces, con la mejor y la anterior.

---

## [1.27.0] - 2026-08-30

### Añadido

- **Archivos de actividad en los eventos:** sube el GPX o TCX de tu reloj y la carrera gana parciales por kilómetro, el recorrido en el mapa, ritmo, altitud y pulsaciones. El tiempo medido se ofrece para rellenar el resultado, nunca se impone: el cronometraje oficial es el que cuenta.

---

## [1.26.1] - 2026-08-30

### Cambiado

- **Los documentos siguen el idioma de la app:** el changelog, el aviso de resultados y la política de privacidad pierden su selector propio, y en árabe se leen de derecha a izquierda.

---

## [1.26.0] - 2026-08-30

### Añadido

- **Elige las disciplinas que quieres ver:** en Ajustes > App puedes desactivar las distancias que no corres. Dejan de aparecer en los filtros y en los selectores. No se pierde nada de lo que ya tienes.

---

## [1.25.0] - 2026-08-30

### Cambiado

- **La página de Resultados pasa a ser la de Análisis:** responde a tres preguntas, con un selector arriba: cómo va esta temporada, cómo está frente a las anteriores y qué ha cambiado desde siempre. Los enlaces antiguos siguen funcionando.
- **Curva de forma:** cada carrera se convierte a su equivalente en tu distancia más corrida, así que un 5K y un maratón se comparan en la misma línea. Con previsión de tiempos para las otras distancias.
- **Nuevas lecturas:** posición en el pelotón a lo largo del tiempo, progresión de cada récord, km acumulados frente a temporadas anteriores, los meses fuertes y flojos del año, y una cuadrícula de constancia por carreras o por kilómetros.
- **Ritmo medio del año corregido:** ahora está ponderado por la distancia. Antes un 5K pesaba lo mismo que un maratón.

---

## [1.24.0] - 2026-08-29

### Cambiado

- **El resultado de una carrera se edita en la página del evento:** se acabó la página aparte. El tiempo, la posición y el enlace a los resultados oficiales están juntos, al lado de las cifras.

---

## [1.23.0] - 2026-08-29

### Cambiado

- **El catálogo de parkrun se actualiza solo:** las pruebas parkrun nuevas aparecen a los pocos días de abrir, sin esperar a una actualización de la aplicación.

---

## [1.22.0] - 2026-08-28

### Cambiado

- **El resto de la app con el aspecto de Inicio:** los objetivos se agrupan por estado, los filtros son iguales en todas las páginas, y la página de un evento lleva el nombre de la carrera como título.

---

## [1.21.0] - 2026-08-28

### Cambiado

- **Inicio rediseñado:** el próximo evento destacado con su cuenta atrás, las cifras del año en una única franja, ahora con los kilómetros recorridos, y un lugar propio para logros, objetivos pendientes y marcas personales.

---

## [1.20.0] - 2026-08-25

### Añadido

- **Nuevo idioma, Árabe (primera versión):** la app está ahora disponible en árabe, con diseño de derecha a izquierda. Selecciónalo en Ajustes → Idioma.

---

## [1.19.0] - 2026-08-25

### Añadido

- **Nuevo idioma, Francés:** la aplicación, las notas de versión, el aviso de resultados oficiales, la política de privacidad, los correos de cuenta y los recordatorios push ya están disponibles en francés. Selecciónalo en Ajustes → Idioma.

---

## [1.18.0] - 2026-08-17

### Cambiado

- **Resultados oficiales:** búsqueda automática de resultados de Parkrun desactivada temporalmente: Parkrun bloquea las solicitudes automatizadas desde infraestructura en la nube conocida. El resultado se puede seguir registrando manualmente.

---

## [1.17.0] - 2026-08-13

### Añadido

- **Nuevo selector de emoji:** búsqueda y acceso a todos los emojis Unicode, en lugar de la lista curada anterior.

---

## [1.16.1] - 2026-08-13

### Añadido

- **Más emojis:** añadimos más de 50 opciones nuevas al selector de emoji de eventos y objetivos: animales, flores, comida, temática de Halloween y banderas de Asia, Sudamérica y el norte de África.

### Corregido

- **Estado de los eventos:** un evento con resultado oficial ya no puede quedar marcado como «Perdido».

---

## [1.16.0] - 2026-08-03

### Añadido

- **Copia con fotos y vídeos:** el `.zip` de la copia ahora incluye los archivos de fotos y vídeos, no solo sus metadatos. Puedes desactivar la opción antes de exportar; por encima de 300 MB la copia solo guarda los datos.
- **Restauración de fotos y vídeos:** con los archivos en el `.zip`, las fotos y vídeos vuelven incluso en el modo «sustituir todo» y al restaurar en otra cuenta. Antes solo se recuperaban si seguían en la cuenta.

---

## [1.15.1] - 2026-08-03

### Corregido

- **Seguridad:** una cuenta pendiente o rechazada ya no puede darse acceso total a sí misma.
- **Ajustes:** en instancias con la aprobación de cuentas activada, vuelve a guardarse el idioma, las preferencias de notificaciones y el perfil de resultados. Todas las escrituras se rechazaban una vez aprobada la cuenta.

---

## [1.15.0] - 2026-08-03

### Añadido

- **Copia de seguridad completa:** exporta todos tus datos en JSON dentro de un archivo `.zip` (eventos, objetivos, metas de rendimiento, bucket list, metadatos de fotos y vídeos, preferencias y compartidos).
- **Restaurar copia:** vuelve a subir un `.zip` de copia para recuperar tus datos, conservando los IDs originales. Puedes combinarlos con los datos actuales o sustituirlo todo.

---

## [1.14.2] - 2026-08-02

### Corregido

- **Resultados oficiales:** MikaTiming usa la columna de clasificación general correcta (varía por evento).
- **Resultados oficiales:** total de participantes MikaTiming sin filtro de sexo (cabecera de la lista).

---

## [1.14.1] - 2026-08-01

### Corregido

- **Resultados oficiales:** conector MikaTiming (búsqueda multi-disciplina y tiempos Netto); más memoria en la callable de lookup.

---

## [1.14.0] - 2026-07-30

### Añadido

- **Self-hosting:** puedes exigir aprobación manual de las cuentas nuevas: email al administrador para aprobar o rechazar, y aviso al usuario. Opcional. Ver [`docs/self-hosting.md`](docs/self-hosting.md).

---

## [1.13.0] - 2026-07-23

### Añadido

- **Recuerdos:** visor a pantalla completa para fotos y vídeos, con navegación por flechas, teclado y deslizamiento en móvil.

---

## [1.12.1] - 2026-07-23

### Cambiado

- Varias mejoras de rendimiento y actualizaciones de seguridad.

---

## [1.12.0] - 2026-07-23

### Añadido

- **Idiomas:** soporte de español (es-ES) y alemán en la app: UI, emojis, recordatorios push, changelog, política de privacidad y aviso de resultados oficiales.
- **Ajustes:** selector de idioma con Português, English, Español y Deutsch.

### Cambiado

- Las claves de traducción faltantes usan inglés como respaldo; detección automática del navegador para `pt`, `en`, `es` y `de`.

---

## [1.11.0] - 2026-07-20

### Añadido

- **Privacidad:** enlace a la política de privacidad en el pie de la app.

### Corregido

- **Privacidad:** la página usa el mismo diseño, tema y navegación que el resto de la app.

### Cambiado

- El intervalo mínimo entre búsquedas de resultados oficiales se ha aumentado a **10 segundos**, con cuenta atrás en el botón.

---

## [1.10.0] - 2026-07-19

### Añadido

- **Parkrun:** creación dedicada de eventos con búsqueda en el catálogo global, favoritos y país en el autocompletado.
- **Parkrun:** favoritos en el perfil de resultados; los eventos elegidos se añaden a favoritos automáticamente.

### Corregido

- **Parkrun:** al cambiar la selección del autocompletado, se actualizan de nuevo la ubicación y el mapa.

### Cambiado

- **Parkrun:** importación de resultados más fiable, con el evento correcto guardado en el registro.

---

## [1.9.2] - 2026-07-19

### Añadido

- **Google Analytics** integrado en la app.

### Corregido

- **Parkrun:** fallo en la importación de resultados oficiales en algunos entornos.

### Cambiado

- El intervalo mínimo entre búsquedas de resultados oficiales se ha reducido a **5 segundos**, con cuenta atrás en el botón.

---

## [1.9.1] - 2026-07-19

### Corregido

- **MyRaceResult:** búsqueda en eventos con varias categorías (p. ej. Mittsommerlauf).

### Cambiado

- **MyRaceResult:** soporte para resultados incrustados en páginas de eventos y clasificación general por tiempo.

---

## [1.9.0] - 2026-07-09

### Añadido

- Conector **mika:timing** (Chicago Marathon, London Marathon, etc.).

### Cambiado

- Lista de plataformas compatibles en Ajustes ordenada alfabéticamente.

---

## [1.8.0] - 2026-07-09

### Añadido

- Conector **Tímataka** (timataka.net / timataka.is).

---

## [1.7.0] - 2026-07-09

### Añadido

- **Notificaciones push** con recordatorios incluso cuando la app está cerrada.

### Cambiado

- Ajustes de notificaciones actualizados; idioma de la app usado para mensajes remotos.

---

## [1.6.0] - 2026-07-08

### Añadido

- Conector **Wiclax** (resultados de carreras en directo).

---

## [1.5.1] - 2026-07-08

### Añadido

- Página **Novedades** (`/novidades`) con historial de versiones; enlace desde la versión en el pie.
- Crédito de **Seven Panda Labs** en el pie.

---

## [1.5.0] - 2026-07-08

### Añadido

- Conector **VCRunning** (Valencia Ciudad del Running).
- Changelog versionado en portugués e inglés.

---

## [1.4.0] - 2026-07-08

### Añadido

- Mejoras de UX para eventos **Parkrun**: configuración del ID de Parkrunner y formulario simplificado.

---

## [1.3.2] - 2026-07-07

### Añadido

- Más mensajes de carga con la voz de la marca.

---

## [1.3.1] - 2026-07-07

### Añadido

- Voz de la marca en estados vacíos, carga y mensajes de éxito.
- Documentación de voz en [docs/voice.md](docs/voice.md).

### Corregido

- Desempate de récords personales por tiempo cuando el ritmo y la distancia coinciden.

---

## [1.3.0] - 2026-07-06

### Cambiado

- Ajustes reorganizados; el uso compartido se ha movido a Ajustes.

---

## [1.2.0] - 2026-07-06

### Añadido

- Resultados compartidos en la página de Resultados, con separadores por amigo.

### Corregido

- Fechas en datos compartidos recibidos de amigos.

---

## [1.1.0] - 2026-07-06

### Añadido

- Vistas compartidas en las secciones de Eventos y Objetivos.

---

## [1.0.2] - 2026-07-06

### Corregido

- Email del propietario visible en invitaciones de uso compartido recibidas.

---

## [1.0.1] - 2026-07-06

### Añadido

- Edición de permisos de uso compartido y aviso de invitación pendiente.

---

## [1.0.0] - 2026-07-06

Hito: uso compartido de datos entre amigos.

### Añadido

- Compartir eventos, objetivos y resultados con invitaciones por email.
- Permisos configurables por área (eventos, objetivos, resultados, metas de rendimiento).

---

## [0.22.0] - 2026-07-06

### Añadido

- Base para compartir con amigos.

---

## [0.21.0] - 2026-07-06

### Añadido

- Modo oscuro con preferencia del sistema.

---

## [0.20.0] - 2026-07-05

### Añadido

- Conector **Ultimate Sport Service**.

---

## [0.19.1] - 2026-07-05

### Corregido

- **RunCzech:** tiempo chip en lugar de tiempo de salida.

---

## [0.19.0] - 2026-07-05

### Añadido

- Conector **RunCzech**.

---

## [0.18.1] - 2026-07-05

### Corregido

- **NSF Berlin:** tablas con columnas variables.

---

## [0.18.0] - 2026-07-05

### Añadido

- Conector **NSF Berlin**.

---

## [0.17.2] - 2026-07-05

### Corregido

- **ZielZeit:** tiempo neto en lugar de tiempo bruto.

---

## [0.17.1] - 2026-07-05

### Corregido

- **EQ Timing:** posición general basada en finalistas de la etapa.

---

## [0.17.0] - 2026-07-05

### Añadido

- Conector **EQ Timing**.

---

## [0.16.0] - 2026-07-05

### Añadido

- Conector **ZielZeit**.

---

## [0.15.0] - 2026-07-05

### Añadido

- Conector **Strassenlauf.org**.

---

## [0.14.1] - 2026-07-05

### Corregido

- **MyRacePartner:** búsqueda más robusta.

---

## [0.14.0] - 2026-07-05

### Añadido

- Conector **MyRacePartner**.

---

## [0.13.1] - 2026-07-05

### Corregido

- **MaxFunSports:** recuento de finalistas en URLs incrustadas.

---

## [0.13.0] - 2026-07-05

### Añadido

- Conector **MaxFunSports**.

---

## [0.12.2] - 2026-07-05

### Corregido

- **SCC Events:** competición SCC Läufer incluida en la búsqueda.

---

## [0.12.1] - 2026-07-05

### Corregido

- **SCC Events:** detección de URL más amplia.

---

## [0.12.0] - 2026-07-05

### Añadido

- Conector **SCC Events**.

---

## [0.11.1] - 2026-07-05

### Corregido

- **MyRaceResult:** búsqueda en categorías excluidas de la lista principal.

---

## [0.11.0] - 2026-07-05

### Añadido

- Conector **MyRaceResult**.

### Corregido

- **Parkrun**, **Davengo** y **Sporthive:** varias mejoras en la importación de resultados.

---

## [0.9.0] - 2026-07-04

Hito: resultados oficiales automáticos.

### Añadido

- Importación de resultados oficiales para **Sporthive**, **Davengo** y **Parkrun**.
- Icono de resultados verificados en las listas.
- Recuento de finalistas para Parkrun y Davengo.

### Corregido

- Análisis de la tabla de resultados de Parkrun.

---

## [0.8.0] - 2026-07-04

### Corregido

- El mapa ya no se superpone a los diálogos.

### Cambiado

- Orden de los elementos de navegación principal.

---

## [0.7.0] - 2026-07-04

### Añadido

- Mapa en la lista de deseos y en la página de Resultados.
- Más emojis disponibles.

---

## [0.6.2] - 2026-07-02

### Añadido

- Leyenda de estados en la vista de mapa.

---

## [0.6.1] - 2026-07-02

### Corregido

- Alertas de seguridad de dependencias.

---

## [0.6.0] - 2026-06-30

### Añadido

- Autocompletado de ubicación y mapa en la lista de deseos.

---

## [0.5.4] - 2026-06-30

### Añadido

- Vista previa del mapa en el formulario de evento.

---

## [0.5.3] - 2026-06-30

### Corregido

- Agrupación de marcadores en el mapa.

---

## [0.5.2] - 2026-06-30

### Corregido

- Búsqueda de ubicación redundante tras seleccionar una sugerencia.

---

## [0.5.1] - 2026-06-30

### Añadido

- Autocompletado de ubicación y geocodificación.
- Mapa en el detalle del evento.

---

## [0.5.0] - 2026-06-29

Hito: modo mapa.

### Añadido

- Coordenadas en eventos y vista **Lista | Mapa** en la página de Eventos.
- Panel para eventos sin ubicación definida.

---

## [0.4.3] - 2026-06-29

### Corregido

- Fotos y vídeos de eventos en producción.

---

## [0.4.2] - 2026-06-29

### Corregido

- Permisos de acceso a fotos y vídeos.

---

## [0.4.1] - 2026-06-29

### Corregido

- Carga de recuerdos (foto/vídeo).

---

## [0.4.0] - 2026-06-29

Hito: fotos y vídeos de eventos.

### Añadido

- Subida de fotos y vídeos en el detalle del evento (hasta 10 archivos; vídeo máx. 2 min).
- Galería de recuerdos por evento.

### Corregido

- La galería se actualiza inmediatamente tras la subida.

---

## [0.2.0] - 2026-06-28

Hito: internacionalización.

### Añadido

- Soporte para **pt-PT** y **en-GB**.
- Varias disciplinas por elemento de la lista de deseos.
- Vista de detalle del evento y recuperación a la lista de deseos.
- Estados Fallido, Superado y Destruido para metas de rendimiento.
- Días hasta el próximo evento en el Panel.
- Versión de la app en el pie.

### Cambiado

- Estado «Scheduled» renombrado a «Planned».
- Cerrar sesión movido a Ajustes.

### Corregido

- Contraste y filtros de estado; leyenda y tabla en Resultados.
- Aislamiento de datos por usuario.

---

## [0.1.0] - 2026-06-26

Hito: **MVP**, sustituto de hoja de cálculo Excel como PWA.

### Añadido

- App web con inicio de sesión con Google, datos en la nube y modo sin conexión.
- Gestión de eventos, resultados y objetivos anuales; panel con gráficos.
- Importación y exportación de Excel.
- **Lista de deseos**, calendario, metas de rendimiento y notificaciones locales.
- Ajustes, récords personales e instalación PWA.

### Corregido

- Inicio de sesión y sincronización sin conexión en varias pestañas.
