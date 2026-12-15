// ═══════════════════════════════════════════════════════════════════════
//  RRHH Adorno · manuales.js
//  Manuales de uso para encargadas y colaboradoras (texto estático + render).
//  Extraído de index.html el 30-jul-2026 (modularización, Fase 2).
//  Se carga después del script principal; nada de esto corre al arrancar.
// ═══════════════════════════════════════════════════════════════════════

const MANUAL_GERENTE = [
  {
    tab: 'manual', icon: '🧭', titulo: 'La barra de arriba',
    desc: 'Es igual en todos los módulos: mismo lugar para cada cosa y el color de la moneda del módulo (el mismo del Hub).',
    pasos: [
      'A la izquierda, la moneda y el nombre del módulo. Tocando el nombre (Colaboradores ▾) se abre la lista para pasar a otro módulo, en la computadora, la tablet o el celular; al final de esa lista está «Volver al Hub». En la tablet y el celular la lista no abre el teclado sola: para buscar un módulo por nombre, tocá el buscador de arriba de la lista. Al lado, tu nombre y tu perfil. Colaboradores se usa con tu usuario personal: la cuenta del local (alcorta@, unicenter@) no entra.',
      'Al lado van los apartados (Mi local, Liquidación, Asistencias, Vacaciones, Retiros mercadería, Préstamos, Aumentos, Mi equipo, Mi legajo, Mis recibos): son íconos; al pasar el mouse aparece el nombre, y el apartado en el que estás queda marcado en blanco con su nombre. El Manual no está en la barra: preguntale a Clodi.',
      'A la derecha: ⬇ Instalar (si el navegador lo ofrece) y Salir.',
      'En el celular: los apartados están adentro del botón ☰; a la vista quedan 🏠 Hub (volver al Hub) y Salir.',
      'Permisos (desde el 13-nov-2026): qué apartados y qué botones ves depende de los permisos que JP define en el Hub (ícono de persona → Permisos), por perfil y por persona. Cada función puede estar habilitada, oculta (no aparece) o "pide permiso": se ve, pero al usarla se abre la ventana de autorización (desde el 15-nov-2026, la misma en todo el sistema): primero la cámara mira quién está y, si es alguien que la tiene habilitada, queda autorizado con su nombre; si no, le manda un aviso al celular de alguien autorizado para que acepte o rechace (espera hasta 3 minutos); y si no, esa persona pone su mail y clave en una sesión aparte. Siempre una persona con legajo: la cuenta del local o de la oficina no sirve para autorizar. Queda registrado quién autorizó y cómo (cara / celu / clave); cada operación pide su propia autorización, de un solo uso (decisión de JP del 15-nov-2026: igual que en Tesorería; antes valía 10 minutos). Si JP marcó una función con "📷 Registra quién" en el Hub, al usarla se pide quién la está haciendo (por la cara, o tocando tu nombre en la lista); con usuario personal se anota solo, sin ventana. La foto no se guarda: queda quién, cuándo y qué hizo (JP lo ve en Hub → Permisos → Registro). Desde el 15-nov-2026 cada apartado (solapa) también tiene su propio interruptor por perfil en el Hub: si no ves una solapa que antes veías, es que JP la apagó para tu perfil, no un error. Si te falta algo que necesitás, pedíselo a JP.',
      'Si arriba ves el cartel «Viendo como … · solo lectura», JP está mirando el módulo como otra cuenta (desde el 16-nov-2026, Hub → Ver como): se ve exactamente lo que ve esa persona, pero no se puede grabar, fichar ni firmar; la ventana de pedir permiso se abre igual, para ver a quién se lo pediría, sin autorizar.',
      'En las compus con fichador por cámara (locales y oficina), cuando el sistema necesita la cámara (registrar quién hace algo, autorizar con la cara, Fichar) le pide al fichador que la suelte un momento y se la devuelve al terminar (desde el 16-nov-2026). Si igual sale «la cámara está en uso», en el ícono del fichador de la bandeja hay Pausar / Seguir.',
      'Cuando sale una versión nueva del módulo, la página se actualiza sola (desde el 18-nov-2026): espera a que no tengas un formulario abierto ni estés escribiendo, y vuelve a la misma pantalla donde estabas.',
      'Los avisos de error (cartel rojo arriba) no se cierran solos desde el 16-nov-2026: los cerrás con la ✕. Están en castellano simple; si necesitás el texto original para soporte, tocá «Ver detalle técnico». Los avisos verdes de «guardado» o «listo» siguen cerrándose solos.',
      'Clodi también te deja preparados los formularios (desde el 17-nov-2026). Para vos: pedir permiso, pedir vacaciones, pedir que te paguen días de vacaciones, compensar una falta, pedir préstamo o adelanto de sueldo, pedir cambio de obra social, avisar que un turno tuyo está mal cargado («mi turno del jueves está mal, era de tarde»). Si sos encargada o admin: cargar un permiso o una hora extra a alguien del equipo, asignar o pagar vacaciones, ajustar el banco de minutos, crear un horario, asignarle a alguien el turno o el franco de un día («ponele franco a Romina el sábado»); y el admin además compensar vacaciones contra el banco, cargar una licencia en la ficha (enfermedad, examen, matrimonio…; el certificado lo adjuntás vos), un retiro de mercadería manual, un adelanto de efectivo y un aumento puntual del fijo de una persona (desde el 1-dic-2026). Decile por ejemplo «cargale a Romina un permiso para mañana, entra a las 11 por el médico»: Clodi completa el formulario, te muestra el resumen y vos lo revisás y tocás Enviar. Clodi nunca graba ni autoriza nada por su cuenta: siempre frena antes y lo mandás vos (si la función pide autorización, se pide igual).',
      '¿Dudas? Preguntale a Clodi (el botón de abajo a la derecha): sabe todo lo que dice este manual. Para hablarle, mantené apretado el micrófono mientras hablás (con el dedo, el mouse o la barra espaciadora) y soltalo para mandar la pregunta (desde el 15-nov-2026; antes se cortaba solo en las pausas). En el iPhone o el iPad (desde el 18-nov-2026) el micrófono de Clodi abre el teclado: tocá el 🎤 del teclado (al lado de la barra espaciadora), hablá y tocá retorno para mandar; si no ves ese micrófono, activalo en Ajustes › General › Teclado › Activar Dictado. Clodi también te lleva a otro módulo (desde el 19-nov-2026): si lo que pedís se hace en otro lado, te muestra el botón «Ir a … →»; si le decís «llevame a…», va sola y abre la pestaña que corresponde.',
    ],
    img: null,
  },
  {
    tab: 'manual', icon: '📋', titulo: 'Tablas tipo Excel',
    desc: 'Desde el 19-nov-2026 todas las tablas del módulo funcionan igual que en Excel, y igual que en los otros módulos.',
    pasos: [
      'Títulos fijos: al bajar por una tabla larga, la fila de títulos queda siempre arriba, así se sabe qué es cada columna.',
      'Renglones alternados: las filas se pintan una sí y una no para leerlas más fácil. La fila que está bajo el mouse se resalta.',
      'Ordenar: tocar el título de una columna ordena de menor a mayor; tocarlo de nuevo, de mayor a menor; una tercera vez, vuelve al orden original. Las fechas se ordenan como fechas y los importes como números. Las tablas que ya se ordenaban tocando el título (la grilla de Liquidación, Préstamos, Permisos y el historial de Vacaciones) se siguen ordenando como antes.',
      'Filtrar: el embudito al lado de cada título abre un menú para buscar dentro de esa columna, elegir qué valores mostrar (como los filtros de Excel) o poner un «desde/hasta» en fechas e importes. Arriba de la tabla aparece «Mostrando X de Y» con el botón «Quitar filtros». Si la columna tiene más de 300 valores distintos, la lista muestra los primeros 300, pero el buscador del menú busca en todos: escribiendo parte del valor aparece aunque no estuviera entre los primeros.',
      'Ocultar columnas: en el mismo menú, «Ocultar columna». Para volver a verlas: «Mostrar» en la barrita de arriba de la tabla, o «Columnas» en el menú de cualquier título. Las columnas ocultas se recuerdan en esa computadora.',
      'Agrandar o achicar columnas: arrastrar el borde derecho del título. Doble clic en ese borde (o «Anchos automáticos» en el menú) vuelve al ancho normal. Los anchos también se recuerdan en esa computadora.',
      'Los filtros y el orden duran mientras la página esté abierta; al recargarla, la tabla vuelve a mostrarse completa.',
    ],
    img: null,
  },
  {
    tab: 'dashboard', icon: '📊', titulo: 'Mi local',
    desc: 'Vista rápida del estado del local: colaboradoras activas, próximas vacaciones, alertas y tareas pendientes.',
    pasos: [
      'Al entrar al sistema arrancás directo acá.',
      'En tablet o celular no hay mouse: dejá el dedo apoyado sobre cualquier ícono (medio segundo) y aparece una pastilla con su nombre, sin ejecutar nada; si sin levantar el dedo lo arrastrás a otro ícono, la pastilla cambia al nombre de ese. Con un toque normal se ejecuta. Todos los íconos de la app hacen un gesto propio al pasar el mouse, tocarlos o mantenerlos apretados (el candado tiembla, la pluma escribe, el engranaje gira): es solo visual.',
      'Fichas (las ventanas que se abren arriba de la pantalla, como aprobar un pago, cargar un permiso o pedir un préstamo): desde el 29-nov-2026 todas tienen el mismo formato. Arriba, una franja del color del módulo (el mismo violeta del banner) con el título y a quién corresponde; en el medio, cada parte en su tarjeta blanca; abajo, la franja blanca con los botones (Cancelar y el de confirmar).',
      'Fotos en las tablas (desde el 3-dic-2026): al lado del nombre de cada colaboradora aparece su foto (o sus iniciales en un círculo si no tiene) en Liquidación (Sueldo y Banco), Asistencias › Horas extras, Permisos y Fichadas, Vacaciones › Pendientes y Próximas (en Historial no), Retiros de mercadería (resumen por empleada y lista del mes) y Préstamos (préstamos y adelantos). La foto es la que se carga en su legajo.',
      'Las tarjetas de arriba muestran los puntos críticos (vacaciones por aprobar, asistencias por cerrar, etc.).',
      'Click en cualquier tarjeta te lleva al módulo correspondiente.',
      'Las monedas de arriba giran al pasar el mouse y, al tocarlas, muestran el detalle (cumpleaños, aniversarios, préstamos activos, retiros del mes).',
    ],
    img: null,
  },
  {
    tab: 'empleados', icon: '👥', titulo: 'Mi equipo',
    desc: 'Listado de todas las colaboradoras de tu local con datos básicos y acceso a sus legajos completos.',
    pasos: [
      'Click sobre una colaboradora abre su ficha completa.',
      'Desde la ficha podés ver datos personales, asistencias del mes, vacaciones, préstamos y más.',
      'Los datos personales no los podés modificar — eso lo hace el admin desde su panel.',
    ],
    img: null,
  },
  {
    tab: 'asistencias', icon: '🕐', titulo: 'Asistencias',
    desc: 'Control mensual de fichadas, tardanzas, faltas y permisos. Acá se cierra el mes.',
    pasos: [
      'Antes de cerrar el mes, revisá el "Resumen mensual" — listado por colaboradora con sus errores. Desde el 2-dic-2026 cada colaboradora aparece en una ficha con su moneda (su foto), el premio (verde OK, amarillo al límite, rojo perdió) y el «Banco del mes» (el neto del mes, con el saldo que le queda abajo); si querés la tabla con todas las columnas, tocá «📋 Ver tabla». Tocando la ficha (o la fila de la tabla) se abre adelante una ventana con su detalle día por día; esa ventana no se cierra tocando afuera, se cierra con la ✕ de arriba a la derecha. La columna "Neto del mes" te dice cómo termina cada una en el banco: lo que ya se cargó al cargar extras (+) y permisos (−) más lo que descuenta el cierre por tardanzas y salidas antes; abajo, el saldo que le queda. En el detalle día por día, desde el 2-dic-2026 las columnas Tarde, Salió antes, Extra y Δ Banco se juntaron en dos: Debe (en rojo: llegadas tarde y salidas antes, que se juntan para el cierre del mes, más los permisos ya descontados del banco) y Haber (en verde: las extras cargadas; si vino antes o se quedó después y no hay extra cargada, aparece el número en gris entre paréntesis). Pasando el mouse o tocando el número te dice qué fue (ej.: «Permiso: se retiró 1 h antes · 1 h descontado del banco»). En el detalle día por día, si ese día tenía un permiso aprobado aparece en Observación con una etiqueta violeta que dice en qué punta fue (🕐 a la ENTRADA con la hora que entra, 🚪 a la SALIDA con la hora que sale, ↩️ salir y volver o 📅 día completo) y cuánto descontó del banco; esos días no te sugiere cambiar el turno, porque la diferencia es por el permiso. Las horas extra cargadas aparecen igual, con una etiqueta verde: ⏱ Extra a la ENTRADA (vino antes), a la SALIDA (se quedó después) o en su franco, cuánto se cargó y si fue al banco o para pagar, con el motivo al lado. El día de hoy no aparece como Ausente ni Falta fichada mientras el turno puede estar en curso (por ejemplo, el turno tarde que todavía no entró): se define al procesar desde el día siguiente. La pestaña 🏦 Banco de minutos también se ve en fichas desde el 3-dic-2026 (moneda con la foto, saldo en horas:minutos y lo que se movió este mes); tocando la ficha se abre adelante la ventana con sus movimientos.',
      'El panel de sugerencias compara fichadas contra turnos y permisos: si detecta una extra, la cargás con "✔ Cargar extra" (podés ajustar los minutos). OJO con "✖ Ignorar" en "llegó tarde" o "se retiró antes": ignorar NO perdona nada, esos minutos quedan para el cierre y, si el mes pasa de 60 min, se descuentan del banco. Si la salida estaba autorizada, cargá el permiso; si fue un cambio de turno, corregí el turno.',
      'Importante: las horas extra ya NO van solas al banco de minutos al cerrar el mes — solo entran las que cargás vos con el botón de extras o desde las sugerencias. Desde el 2-dic-2026, cuando cargás o borrás una extra, ese día en el detalle día por día se actualiza solo: no hace falta volver a procesar el mes.',
      'Sugerencias nuevas: 🌅 "entró más de 45 min antes del horario real" (revisá si fue una extra pedida) y 📅 "trabajó en su franco". Si la chica trabajó el franco y lo toma otro día, NO cargues extra: usá "⋮ Otro turno → 🔁 Trabaja este franco → trasladarlo" en ese día: elegís el nuevo día de franco y el día trabajado computa DOBLE al banco solo al cruzar el mes.',
      '🔄 "¿Fue cambio de turno?": aparece cuando alguien entró antes y se fue antes (o entró tarde y se fue tarde) más o menos lo mismo, trabajando el turno completo. Ejemplo: el turno cargado era 12:45 a 19:00 y fichó 10:02 a 16:02. Si fue un cambio de turno, apretá "🔄 Fue cambio de turno": el turno de ese día pasa al horario que trabajó, se recalcula el mes y el día queda en regla. Si lo ignorás, al cierre se cuenta como salida temprana o llegada tarde.',
      'Al trasladar un franco, el día destino se elige tocándolo en un calendario que muestra el turno de cada día (los francos aparecen en gris y no se pueden elegir).',
      'Entrás una sola vez: si en el Hub tildás "Confiar en esta computadora", pasás a todos los módulos sin volver a escribir la clave en ese equipo. En las computadoras de los locales no se tilda y cada módulo sigue pidiendo usuario y contraseña.',
      'Código del celular (doble factor): si sos admin o directora y lo activaste en el Hub (panel de sesión, "Código del celular al entrar"), en cada computadora te pide, después de la clave, el código de 6 números de la app de autenticación del celular (Google o Microsoft Authenticator), y después una vez cada 30 días. En el celular registrado con "Entrar con la cara en este equipo" no hace falta ni clave ni código: te pide la cara (o la huella) al abrir. Si cambiás o perdés el celular, avisale a JP para darlo de baja.',
      'Si un reloj de fichadas se desconfigura y levanta horas falsas, corregir el aparato NO arregla lo ya registrado: el sistema guarda la hora que el reloj estampó. Hay un vigía diario que lo detecta (compara los dos relojes de Alcorta entre sí, y en los tres locales avisa si todas las empleadas aparecen corridas lo mismo respecto de su turno) y le manda un aviso a JP. La corrección de las fichadas viejas la hace JP.',
      'Franco trabajado: computa DOBLE, pero se descuentan las horas reales del turno del día al que se traslada el franco (ese día no se trabaja). Ejemplo: trabajó 6 h 16 min el sábado → 12 h 32 min, menos las 6 h del miércoles que se toma = 6 h 32 min al banco. Si definís el día destino después de cruzar el mes, el próximo cruce ajusta la extra solo.',
      'El calendario muestra los francos como 🛌 Franco (y 🔁 Franco trabajado cuando lo marcaste como trasladado). Tocando una celda de franco también tenés la opción "🔁 Trabaja este franco → trasladarlo". En el horario habitual de cada chica, un día "Sin asignar" se genera como franco al armar el mes.',
      'Tope mensual de extras por local (regla JP): 1 hora por cada $10.000.000 vendidos en el mes + las horas de turno de los días en que alguien faltó, estuvo de vacaciones o con licencia. El panel verde arriba de la lista muestra cuánto queda; si te pasás, el sistema no deja cargar (pedile a JP). El admin no tiene tope.',
      'Las extras van SIEMPRE al banco de minutos. El pago en efectivo lo pide la colaboradora desde "Mi banco" recién cuando junta una semana entera de extras (sus horas semanales del legajo) y lo aprueba JP.',
      'Tardanzas — cómo funciona (dos sistemas separados): (1) ERROR de fichada: entrar pasada la tolerancia (Oficina 25 min desde el turno cargado, locales 20) quema 1 error contra el premio. (2) MINUTOS al banco: TODOS los minutos desde el horario real (turno + 15) suman a un pool mensual, haya error o no; si el pool pasa los 60 minutos en el mes, se descuenta TODO del banco al cerrar. Ejemplo: llegar 7 min tarde no quema error pero suma 7 minutos. Las salidas tempranas (irse más de 5 min antes del fin del turno) suman al mismo acumulado. En el Resumen mensual, la columna "Al cierre" muestra ese acumulado de cada colaboradora: en rojo lo que se va a descontar, en gris lo que no llega a 60. Si ese día ya le descontaste minutos a mano con un ajuste, el cierre no los vuelve a cobrar.',
      'Si una colaboradora tiene un día mal cargado (turno equivocado), click en "⋮ Otro turno" para corregirlo.',
      'Al cargar un permiso de Llegar más tarde o Retirarse antes (desde el 17-nov-2026) solo se pide la hora: a qué hora entra o a qué hora se retira. El sistema la compara con el turno asignado de ese día y calcula solo el Desde/Hasta y los minutos a descontar; si ese día no tiene turno cargado, vuelve a pedir Desde y Hasta a mano.',
      'Los permisos se cargan con fecha de hoy en adelante. Las encargadas (Andrea y Soraya) también pueden cargar permisos de días anteriores a su equipo, incluidas ellas mismas (lo habilitó JP el 17-nov-2026); el resto de los perfiles, no: los carga el admin.',
      'Ajuste manual del banco (pestaña Banco → "+ Ajuste manual"): elegís primero ➕ Sumar o ➖ Restar y después los minutos SIEMPRE en positivo. Restar = se fue antes, entró más tarde, permiso que no se cargó a tiempo; Sumar = se quedó de más o vino un día que no le tocaba. Antes de guardar te muestra en rojo o verde qué le pasa al banco. Ojo: si cargás "se fue una hora antes" como Sumar, el banco SUBE en vez de bajar.',
      'Corregir un ajuste manual: en Banco, tocá la colaboradora y en la fila del ajuste (🔧 Ajuste manual) apretá ✏️. Cambiás Sumar/Restar, minutos y motivo; al guardar, a la colaboradora le llega una notificación con el cambio y su saldo nuevo — siempre, no se puede corregir en silencio. El ajuste queda marcado "✏️ editado" con lo que decía antes. Solo se editan los ajustes manuales: lo que genera el sistema (cierre de mes, extras del cruce, permisos) no.',
      'Cuando todo está OK, apretás el botón rojo "🔒 Cerrar mes" — esto materializa el banco de minutos y aplica las cuotas de préstamo. Antes de cerrar te muestra a quién se le van a descontar minutos y por qué días: si alguno fue un cambio de turno o una salida autorizada, cancelá y corregilo primero. Al cerrar, a cada chica de tu local le llega sola una notificación de que sus fichadas del mes están cerradas (desde el 30-nov-2026 ya no hay botón de WhatsApp para mandarles el resumen). Al cerrar también se cargan solos el premio, los viáticos y el feriado de cada una en su liquidación; si por algo no se cargaron (o todavía no estaba la proforma), se cargan solos la próxima vez que vos o JP abran Liquidación: no hace falta reabrir ni volver a cerrar.',
      'Importante: una vez cerrado, las modificaciones quedan registradas con aviso.',
      'Asistencias arranca en el último mes que te falta cerrar; cuando lo cerrás pasa al mes actual. Las pestañas son solo íconos: pasá el mouse para ver el nombre.',
      'Permisos: no se puede cargar uno que se pise con otro del mismo día (mismo horario, o mismo tipo sin horario). Si es otro horario, la app avisa y te pide confirmar. Un permiso aprobado de hoy o ayer lo puede corregir la propia colaboradora (vuelve a pendiente y te avisa).',
      'Cuando se carga un retiro de mercadería de alguien de tu local (del sync de Dragonfish o a mano), te llega un push con el nombre y el importe.',
      '📲 Aviso de tardanzas y ausencias (desde el 19-nov-2026): te llega una noti cuando alguien de tu local llega tarde (la primera fichada del día pasó la tolerancia: 20 min del turno; con permiso de llegar tarde aprobado, desde la hora del permiso) o no se presentó (a la hora de entrar + 90 min no tiene ninguna fichada, porque el reloj sube las fichadas una vez por hora). No avisa francos, feriados, vacaciones, licencias, certificados ni permisos de día completo. Una vez por persona y día; el mismo aviso le llega a JP. Si la que llega tarde sos vos, el aviso le llega solo a JP.',
    ],
    img: null,
  },
  {
    tab: 'vacaciones', icon: '🌴', titulo: 'Vacaciones',
    desc: 'Saldos de vacaciones por empleada, aprobar pedidos y registrar tomas de vacaciones.',
    pasos: [
      'La tab "Saldos" muestra todas tus colaboradoras con días correspondientes / tomados / pendientes.',
      'Click en una colaboradora abre el detalle con los movimientos del año + botón para descargar PDF de cada uno.',
      'En "Pendientes" aprobás o rechazás los pedidos que mandaron las vendedoras.',
      '⚠ Superposición: si en esas fechas ya hay otra persona del local de vacaciones (o pidiéndolas), el pedido aparece marcado en rojo, el push de aviso lo dice, y al aprobar el sistema pide confirmación explícita. Se puede aprobar igual, pero nunca por descuido.',
      'Botón "+ Asignar vacaciones" carga directo (sin pasar por aprobación; las aclaraciones de la ventana se ven tocando ⓘ al lado del título). Desde el 3-dic-2026 la pestaña 🧮 Saldos muestra una ficha por colaboradora con su cara y los días pendientes; tocándola se abre el detalle. Si esa persona ya tiene vacaciones cargadas que se pisan con las fechas elegidas, el sistema no la deja cargar y te muestra cuáles son (con fechas y estado): si son las mismas no hay nada que hacer; si querés otras, editá o cancelá esas primero.',
    'Permiso de día completo que descuenta vacaciones: al aprobarlo se genera solo el registro de vacaciones (para el PDF firmable) y el día se descuenta del año más viejo que todavía tenga saldo (FIFO), nunca de uno agotado (arreglado el 13-nov-2026).',
    ],
    img: null,
  },
  {
    tab: 'retiros', icon: '🛍', titulo: 'Retiros mercadería',
    desc: 'Lo que retiraron en mercadería las colaboradoras de tu local en el mes; se descuenta en la liquidación.',
    pasos: [
      'Ves los retiros de todas las colaboradoras de tu local (desde el 19-nov-2026; antes solo veías los tuyos), aunque lo hayan retirado en otro local, con importe, cuotas y estado. Arriba elegís el mes.',
      'Los retiros llegan solos del Dragonfish. Cargar, corregir o cancelar un retiro lo hace JP: si ves algo mal, avisale.',
      'En el cierre del mes, el monto se descuenta del Efectivo final (si tiene cuotas, una parte por mes).',
    ],
    img: null,
  },
  {
    tab: 'aumentos', icon: '📈', titulo: 'Aumentos',
    desc: 'Cuando JP envía rangos de aumento mensual, vos definís el monto exacto para cada colaboradora dentro del rango.',
    pasos: [
      'Vas a recibir un push cuando JP envíe los rangos.',
      'En la tabla cargás el monto del nuevo fijo de cada colaboradora (dentro del rango).',
      'Para tu propia fila viene pre-marcado el MAX del rango.',
      'Click "💾 Aplicar aumentos" — se actualizan los fijos vigentes desde el período del envío.',
      '"Vigente a partir del sueldo de SEPTIEMBRE" significa que el aumento entra en la liquidación de septiembre (la que se paga a principios de octubre). El sueldo del mes anterior sale con los valores viejos.',
    ],
    img: null,
  },
  {
    tab: 'prestamos', icon: '💵', titulo: 'Préstamos',
    desc: 'Vista solo lectura de los préstamos activos del equipo. Para otorgar, refinanciar o cancelar contactá al admin.',
    pasos: [
      'KPIs arriba: cantidad de préstamos, capital total, saldo pendiente, interés pendiente.',
      'Tabla por colaboradora con detalle de cada préstamo activo.',
      'Para gestionar préstamos, las acciones las hace el admin.',
    ],
    img: null,
  },
  {
    tab: 'liquidaciones', icon: '🧮', titulo: 'Liquidación',
    desc: 'Cálculo final del recibo de cada colaboradora — fijo + comisión + premio + viáticos + extras.',
    pasos: [
      'El cálculo lo hace el admin; vos lo ves, descargás los recibos y cerrás el mes de sueldos de tu local cuando los papeles ya están firmados.',
      'Arriba, al lado de la búsqueda, cada local muestra su cierre con íconos: el reloj es Asistencias y el candado es el mes de sueldos. En naranja está abierto y en verde, cerrado. Pasá el mouse por encima (en el celular, tocalo) para ver qué significa.',
      'Si las asistencias del local siguen abiertas aparece una flecha: te lleva directo al Resumen mensual de Asistencias de ese local y ese mes, donde se cierra el mes.',
      'Click en la celda amarilla "Recibo" para ver el desglose completo del recibo CCT.',
      'Click sobre los íconos de Acciones para descargar el PDF de cada recibo. En Acciones: candado (mes abierto 🔓 / cerrado 🔒), firma (✍️ falta firmar · 🖋️ firmada) y 🖨️ imprime todos los recibos.',
      'Con el botón 🖨 Imprimir en el local (desde el 14-nov-2026), el recibo sale por la impresora del local (la que eligió administración en el Hub → Permisos → Computadoras), también desde el celular o la tablet, sin PrintShare. Al tocar un recibo te pregunta si lo descargás o lo imprimís; si tu local no tiene impresora elegida, baja directo como siempre.',
      '🔒 Cerrar el mes de sueldos de tu local (desde el 3-nov-2026): en la pestaña Sueldo, cuando los recibos ya se firmaron y mandaron, tocá el candado 🔒 de la barra. El sistema controla que haya ventas, que las asistencias del local estén cerradas y que se haya respondido el aumento si lo hubo; te pide confirmar y una observación opcional. Al cerrar: las liquidaciones quedan firmadas, se aplican las cuotas de préstamo del mes, se pre-cargan los borradores del mes siguiente y se publica el resumen "Mi sueldo" a cada colaboradora con su push. Si alguna liquidación no se pudo firmar te lo dice; avisale a JP. Reabrir un mes cerrado es solo de JP.',
      'Cuando se cierra el mes de sueldos, cada colaboradora recibe un push y puede abrir una sola vez su resumen (pestaña "Mi sueldo"): solo iniciales y números, sin nombre ni empresa. Vos también lo tenés.',
      'En SEPTIEMBRE el recibo trae el "Día del Gremio" (26/9, Día del Empleado de Comercio): el básico va por 29 días y se suma 1 día pagado como básico ÷ 25. Lo calcula solo el sistema, igual que el estudio.',
      '👤 Personal eventual (Nora): aparece en la grilla con el chip "eventual", una fila por cada local donde cubrió ese mes. No se liquida acá: sale de los recibos que la encargada carga en Tesorería con la categoría "Pago Nora", según los DÍAS que cubre cada recibo (no la fecha de pago) y la caja que pagó. Suma al Total (costo del mes) pero no al Efectivo, porque ya se le pagó en mano. Click en el nombre → los recibos del mes, con ✏️ para corregir los días.',
    ],
    img: null,
  },
];


// (3-nov-2026, JP) Manual del ADMIN (JP). Antes el admin usaba el de la encargada y Clodi no sabía responder sobre
// préstamos/adelantos, Liquidación, Aumentos, Usuarios, etc. Clodi toma este texto cuando el rol es admin.
const MANUAL_ADMIN = [
  {
    tab: 'manual', icon: '🧭', titulo: 'La barra de arriba',
    desc: 'Es igual en todos los módulos: mismo lugar para cada cosa y el color de la moneda del módulo (el mismo del Hub).',
    pasos: [
      'A la izquierda, la moneda y el nombre del módulo. Tocando el nombre (Colaboradores ▾) se abre la lista para pasar a otro módulo, en la computadora, la tablet o el celular; al final de esa lista está «Volver al Hub». En la tablet y el celular la lista no abre el teclado sola: para buscar un módulo por nombre, tocá el buscador de arriba de la lista. Al lado, tu nombre y tu perfil. Colaboradores se usa con tu usuario personal: la cuenta del local (alcorta@, unicenter@) no entra.',
      'Al lado van los apartados (Dashboard, Liquidación, Asistencias, Vacaciones, Retiros mercadería, Préstamos, Adelantos de efectivo, Aumentos, Colaboradores, Buzón anónimo, Configuración): son íconos; al pasar el mouse aparece el nombre, y el apartado en el que estás queda marcado en blanco con su nombre. El Manual no está en la barra: preguntale a Clodi.',
      'A la derecha: ⬇ Instalar (si el navegador lo ofrece) y Salir.',
      'En el celular: los apartados están adentro del botón ☰; a la vista quedan 🏠 Hub (volver al Hub) y Salir.',
      'Permisos (desde el 13-nov-2026): qué apartados y qué botones ves depende de los permisos que JP define en el Hub (ícono de persona → Permisos), por perfil y por persona. Cada función puede estar habilitada, oculta (no aparece) o "pide permiso": se ve, pero al usarla se abre la ventana de autorización (desde el 15-nov-2026, la misma en todo el sistema): primero la cámara mira quién está y, si es alguien que la tiene habilitada, queda autorizado con su nombre; si no, le manda un aviso al celular de alguien autorizado para que acepte o rechace (espera hasta 3 minutos); y si no, esa persona pone su mail y clave en una sesión aparte. Siempre una persona con legajo: la cuenta del local o de la oficina no sirve para autorizar. Queda registrado quién autorizó y cómo (cara / celu / clave); cada operación pide su propia autorización, de un solo uso (decisión de JP del 15-nov-2026: igual que en Tesorería; antes valía 10 minutos). Si JP marcó una función con "📷 Registra quién" en el Hub, al usarla se pide quién la está haciendo (por la cara, o tocando tu nombre en la lista); con usuario personal se anota solo, sin ventana. La foto no se guarda: queda quién, cuándo y qué hizo (JP lo ve en Hub → Permisos → Registro). Desde el 15-nov-2026 cada apartado (solapa) también tiene su propio interruptor por perfil en el Hub: si no ves una solapa que antes veías, es que JP la apagó para tu perfil, no un error. Si te falta algo que necesitás, pedíselo a JP.',
      'Si arriba ves el cartel «Viendo como … · solo lectura», JP está mirando el módulo como otra cuenta (desde el 16-nov-2026, Hub → Ver como): se ve exactamente lo que ve esa persona, pero no se puede grabar, fichar ni firmar; la ventana de pedir permiso se abre igual, para ver a quién se lo pediría, sin autorizar.',
      'En las compus con fichador por cámara (locales y oficina), cuando el sistema necesita la cámara (registrar quién hace algo, autorizar con la cara, Fichar) le pide al fichador que la suelte un momento y se la devuelve al terminar (desde el 16-nov-2026). Si igual sale «la cámara está en uso», en el ícono del fichador de la bandeja hay Pausar / Seguir.',
      'Cuando sale una versión nueva del módulo, la página se actualiza sola (desde el 18-nov-2026): espera a que no tengas un formulario abierto ni estés escribiendo, y vuelve a la misma pantalla donde estabas.',
      'Los avisos de error (cartel rojo arriba) no se cierran solos desde el 16-nov-2026: los cerrás con la ✕. Están en castellano simple; si necesitás el texto original para soporte, tocá «Ver detalle técnico». Los avisos verdes de «guardado» o «listo» siguen cerrándose solos.',
      'Clodi también te deja preparados los formularios (desde el 17-nov-2026). Para vos: pedir permiso, pedir vacaciones, pedir que te paguen días de vacaciones, compensar una falta, pedir préstamo o adelanto de sueldo, pedir cambio de obra social, avisar que un turno tuyo está mal cargado («mi turno del jueves está mal, era de tarde»). Si sos encargada o admin: cargar un permiso o una hora extra a alguien del equipo, asignar o pagar vacaciones, ajustar el banco de minutos, crear un horario, asignarle a alguien el turno o el franco de un día («ponele franco a Romina el sábado»); y el admin además compensar vacaciones contra el banco, cargar una licencia en la ficha (enfermedad, examen, matrimonio…; el certificado lo adjuntás vos), un retiro de mercadería manual, un adelanto de efectivo y un aumento puntual del fijo de una persona (desde el 1-dic-2026). Decile por ejemplo «cargale a Romina un permiso para mañana, entra a las 11 por el médico»: Clodi completa el formulario, te muestra el resumen y vos lo revisás y tocás Enviar. Clodi nunca graba ni autoriza nada por su cuenta: siempre frena antes y lo mandás vos (si la función pide autorización, se pide igual).',
      '¿Dudas? Preguntale a Clodi (el botón de abajo a la derecha): sabe todo lo que dice este manual. Para hablarle, mantené apretado el micrófono mientras hablás (con el dedo, el mouse o la barra espaciadora) y soltalo para mandar la pregunta (desde el 15-nov-2026; antes se cortaba solo en las pausas). En el iPhone o el iPad (desde el 18-nov-2026) el micrófono de Clodi abre el teclado: tocá el 🎤 del teclado (al lado de la barra espaciadora), hablá y tocá retorno para mandar; si no ves ese micrófono, activalo en Ajustes › General › Teclado › Activar Dictado. Clodi también te lleva a otro módulo (desde el 19-nov-2026): si lo que pedís se hace en otro lado, te muestra el botón «Ir a … →»; si le decís «llevame a…», va sola y abre la pestaña que corresponde. Listados (desde el 24-nov-2026): pedile a Clodi un listado y te lo muestra en una tarjeta con los primeros renglones y los botones «Ver completo» (la tabla entera en otra ventana), «Excel» (baja el archivo) y «PDF» (abre la tabla lista para imprimir o «Guardar como PDF»).',
    ],
    img: null,
  },
  {
    tab: 'manual', icon: '📋', titulo: 'Tablas tipo Excel',
    desc: 'Desde el 19-nov-2026 todas las tablas del módulo funcionan igual que en Excel, y igual que en los otros módulos.',
    pasos: [
      'Títulos fijos: al bajar por una tabla larga, la fila de títulos queda siempre arriba, así se sabe qué es cada columna.',
      'Renglones alternados: las filas se pintan una sí y una no para leerlas más fácil. La fila que está bajo el mouse se resalta.',
      'Ordenar: tocar el título de una columna ordena de menor a mayor; tocarlo de nuevo, de mayor a menor; una tercera vez, vuelve al orden original. Las fechas se ordenan como fechas y los importes como números. Las tablas que ya se ordenaban tocando el título (la grilla de Liquidación, Préstamos, Permisos y el historial de Vacaciones) se siguen ordenando como antes.',
      'Filtrar: el embudito al lado de cada título abre un menú para buscar dentro de esa columna, elegir qué valores mostrar (como los filtros de Excel) o poner un «desde/hasta» en fechas e importes. Arriba de la tabla aparece «Mostrando X de Y» con el botón «Quitar filtros». Si la columna tiene más de 300 valores distintos, la lista muestra los primeros 300, pero el buscador del menú busca en todos: escribiendo parte del valor aparece aunque no estuviera entre los primeros.',
      'Ocultar columnas: en el mismo menú, «Ocultar columna». Para volver a verlas: «Mostrar» en la barrita de arriba de la tabla, o «Columnas» en el menú de cualquier título. Las columnas ocultas se recuerdan en esa computadora.',
      'Agrandar o achicar columnas: arrastrar el borde derecho del título. Doble clic en ese borde (o «Anchos automáticos» en el menú) vuelve al ancho normal. Los anchos también se recuerdan en esa computadora.',
      'Los filtros y el orden duran mientras la página esté abierta; al recargarla, la tabla vuelve a mostrarse completa.',
    ],
    img: null,
  },
  {
    tab: 'dashboard', icon: '📊', titulo: 'Dashboard',
    desc: 'Pantalla de inicio: monedas con los números del mes y las listas "Para hacer" y "Para saber".',
    pasos: [
      'En tablet o celular no hay mouse: dejá el dedo apoyado sobre cualquier ícono (medio segundo) y aparece una pastilla con su nombre, sin ejecutar nada; si sin levantar el dedo lo arrastrás a otro ícono, la pastilla cambia al nombre de ese. Con un toque normal se ejecuta. Todos los íconos de la app hacen un gesto propio al pasar el mouse, tocarlos o mantenerlos apretados (el candado tiembla, la pluma escribe, el engranaje gira): es solo visual.',
      'Fichas (las ventanas que se abren arriba de la pantalla, como aprobar un pago, cargar un permiso o pedir un préstamo): desde el 29-nov-2026 todas tienen el mismo formato. Arriba, una franja del color del módulo (el mismo violeta del banner) con el título y a quién corresponde; en el medio, cada parte en su tarjeta blanca; abajo, la franja blanca con los botones (Cancelar y el de confirmar).',
      'Fotos en las tablas (desde el 3-dic-2026): al lado del nombre de cada colaboradora aparece su foto (o sus iniciales en un círculo si no tiene) en Liquidación (Sueldo y Banco), Asistencias › Horas extras, Permisos y Fichadas, Vacaciones › Pendientes y Próximas (en Historial no), Retiros de mercadería (resumen por empleada y lista del mes) y Préstamos (préstamos y adelantos). La foto es la que se carga en su legajo.',
      'Las monedas giran al pasar el mouse y al tocarlas abren el detalle debajo: colaboradores por local, cumpleaños y aniversarios del mes, próximo feriado, quién está de vacaciones hoy, préstamos activos (con capital y lista) y retiros de mercadería del mes (del último mes sin cerrar).',
      '"🚨 Para hacer" junta lo pendiente: vacaciones y permisos por aprobar, pagos de vacaciones, meses sin cerrar, documentos sin firmar, quién puede perder el premio, tardanzas de más de 60 minutos, lactancias por vencer, solicitudes de borrado y de préstamos/adelantos. Click en cada tarjeta te lleva al lugar.',
      '"ℹ️ Para saber" es informativo: cumpleaños y aniversarios de la semana, quién está o pidió vacaciones y quién lleva más de 30 días sin tomar.',
      '"🔔 Novedades" son avisos que quedan hasta que los tocás (desaparecen al abrirlos).',
    ],
    img: null,
  },
  {
    tab: 'empleados', icon: '👥', titulo: 'Colaboradores',
    desc: 'Padrón completo: legajos, categoría, local, fechas, foto (la moneda gira al pasar el mouse), documentos y configuración de sueldo de cada una.',
    pasos: [
      'Arriba a la derecha del título, ➕ da de alta un empleado nuevo. Los filtros (buscar, local, estado) van en un renglón.',
      'Click en una ficha abre el legajo completo: datos, CBU, obra social, categoría CCT, fecha de ingreso, foto, documentos y la pestaña de sueldo (fijo, comisión, premio, viáticos, modo de liquidación cct_negro o doble_blanco).',
      'Contreras y Escasany están en modo doble blanco: cobran todo por recibo; el sistema les arma el ítem 0018 Comisiones para que el neto del recibo sea el total.',
      'Desde la ficha también se da de baja o se reactiva, y se ve el historial de aumentos.',
      'Foto: en la ficha, tocá el círculo de la foto (o las iniciales) y elegí una imagen JPG, PNG o WebP de hasta 5 MB; la de WhatsApp sirve. Se ve en el padrón, en el calendario y en los avisos. Desde la ficha la cambiás vos directo; la que cambia una colaboradora desde Mi legajo te llega para autorizar (Configuración › 📷 Fotos).',
      'Foto del DNI: al final de "Datos personales" de la ficha se ven el frente y el dorso que subió la colaboradora desde Mi legajo (click abre la imagen en grande). Son enlaces privados que vencen en una hora; la directora las ve todas y la encargada solo las de su local.',
    ],
    img: null,
  },
  {
    tab: 'liquidaciones', icon: '🧮', titulo: 'Liquidación',
    desc: 'La grilla de sueldos del mes: Sueldo (parte en efectivo) y Banco (recibo CCT). Proforma, definitivo, doble blanco, cierre del mes y publicación del resumen a las chicas.',
    pasos: [
      'Cuentas de la oficina (desde el 12-nov-2026): las compus de Contreras y Rivera entran con usuarios genéricos iguales (administracion@ y claudiaadorno@, perfil "oficina"). No ven la liquidación total (Sueldo): de este apartado solo ven 🏦 Banco, y al tocarlo (desde el 15-dic-2026) primero abre la cámara: si reconoce la cara de alguien con el permiso "ver los recibos de todos" (Marisa) o de un administrador, queda abierto; si no, con «Con usuario y clave» pide el usuario y la clave PERSONAL de alguien con el permiso "ver los recibos de todos" (Marisa) o de un administrador; la clave personal de Rivera y las cuentas genéricas no sirven. La base anota quién autorizó; el permiso vale solo mientras esa ventana esté abierta (al cerrarla, recargarla o tocar Salir se vuelve a pedir; 8 horas como tope de respaldo) y sin esa autorización la cuenta de la oficina no puede leer ninguna liquidación, ni siquiera por fuera de la pantalla. El permiso "ver los recibos de todos" se da por base (rrhh_usuarios.ve_recibos_todos); si hay que dárselo a otra persona, pedíselo a JP. El resto del sistema lo ven en modo consulta (ver el manual de la oficina).',
      'Pestaña Sueldo: Fijo + Comisión + Premio + Viáticos + Feriado + Extras = Total. Recibo es el neto CCT; la celda se pinta según el estado: amarillo = proforma, naranja = definitivo sin firmar, verde = firmado y guardado, gris = sin recibo (click descarga el PDF, click derecho el desglose). Banco = Recibo − cuotas de préstamo − adelantos. Subtotal = Total − Recibo; de ahí se restan Mercadería, Intereses y Ajustes para llegar al Efectivo que va en mano.',
      'Pestaña Banco: el recibo CCT de cada una (bruto, descuentos, neto), préstamos y adelantos que salen del banco, y las acciones por fila: candado (abierto 🔓 / cerrado negro 🔒; click para reabrir una liquidación), firma (✍️ falta firmar, 🖋️ firmada con link al archivo) y ✏️ editar. Al tocar el recibo se descarga directo el PDF (Recibo_APELLIDO_AAAA-MM.pdf), en compu y en celular.',
      'SAC (aguinaldo, junio y diciembre): la columna SAC de la pestaña Sueldo es el total que calcula el sistema (mejor sueldo del semestre ÷ 12 × meses trabajados); la columna SAC de la pestaña Banco muestra solo el SAC del recibo (la parte en blanco, la del estudio), desde el 15-dic-2026. Para pagarlo: 📤 Exportar › 🎁 Galicia SAC baja un archivo aparte para el Office Banking (solo en junio y diciembre), con el SAC del recibo de cada una; el 📤 Galicia sueldos NO lo incluye porque se pagan por separado. El recibo del SAC NO lo arma la proforma: lo liquida el estudio y lo carga Claude con tu OK (recibo 🎁 en Acciones, sin marca PROFORMA, ya definitivo). Con el SAC cargado, Recibo y Banco suman el SAC blanco y el efectivo es el SAC total menos ese neto. Regenerar la proforma o el definitivo no lo toca, y al aplicar un aumento esa liquidación no se borra. El estudio paga la mitad del mejor mes del semestre (remunerativo y no remunerativo de ese mismo mes). El de diciembre 2026 se cargó el 11-dic: 19 recibos, neto total $15.779.149,34, pago el 18-dic.',
      'Íconos de la barra (Banco), en el orden en que se usan (3-dic-2026, JP): 1 📋 Proforma = liquidación provisoria para el banco; 2 💎 Doble blanco = recalcula a Contreras y Escasany con el ítem 0018 (correrlo después de cerrar las asistencias de su local para que entren premio y viáticos); 3 ✅ Definitivo = recibos finales con la escala vigente (sirve para captar cambios de escala/paritaria de último momento; NO depende de que Asistencias esté cerrada). No se puede saltear un paso: el 💎 no corre sin la proforma de las de doble blanco y el ✅ no corre sin la proforma de todas y el 💎 hecho (si vuelven a generar la proforma, hay que volver a correr el 💎); el aviso dice a quién le falta qué. El ✅ abre primero una ventana con los días a descontar y recién graba al tocar «✅ Generar DEFINITIVO». La monotributista no cuenta. Desde el 3-dic-2026 el recibo se calcula redondeando como el sistema del estudio (MEMOSOFT): medio centavo para arriba y los totales y descuentos sobre los renglones ya redondeados; por eso Definitivo y Doble blanco reproducen al centavo los recibos del estudio y no deshacen el ajuste al estudio de las proformas (las escalas ajustadas quedan en las categorías). Definitivo sí actualiza fijo y comisión con las ventas finales y premio/viáticos/feriado con las asistencias cerradas; 🖨️ imprime todos los recibos; 📤 exporta Galicia, LSD ARCA y planilla blanca; 🔄 refresca; ⚙️ elige columnas.',
      'En el celular, los íconos de Banco están dentro del menú ⋮ (arriba a la derecha), con su nombre. Las ventas del mes se ven solo en la pestaña Sueldo.',
      'Escala CCT: el sistema la busca sola en FAECYS. Cuando el estudio liquida con otros básicos, los cargamos a mano en la escala del mes con origen "manual" y ya no se pisan ni en proforma ni en definitivo.',
      'Pestaña Sueldo, 🔒 Cerrar mes: valida ventas, asistencias, aumentos y (desde el 2-dic-2026) que TODAS las liquidaciones del local estén en DEFINITIVO: con proformas no deja cerrar y dice a quién le falta (la monotributista no lleva recibo y no cuenta); marca las liquidaciones como firmadas, aplica las cuotas de préstamo, genera los borradores del mes siguiente y PUBLICA el resumen de sueldo a cada colaboradora (ver "Mi sueldo"). Desde el 3-nov-2026 cada encargada también puede cerrar el mes de SU local (ellas saben cuándo se firmaron y mandaron los papeles); reabrir sigue siendo solo tuyo: se vuelve a tocar el candado. El recordatorio del 5º día hábil te sigue llegando a vos si algún local quedó sin cerrar. Si cerrás con "Todos" solo se tocan los locales que siguen abiertos: los ya cerrados se saltean y el cartel te dice cuáles; si no queda ninguno abierto no hace nada.',
      'Click en una celda de Fijo, Comisión, Premio, Viáticos, Feriado, Extras o Mercadería la edita a mano (queda en violeta como override y el recálculo no la pisa). La celda Ajustes abre el ajuste del mes: parte manual + adelantos de efectivo − reintegros.',
      'Las ventas del mes se cargan arriba (o vienen del Sheets); la comisión se recalcula sola al abrir la grilla.',
      'Arriba a la izquierda cada local muestra su cierre con íconos: reloj = Asistencias, candado = mes de sueldos; naranja abierto, verde cerrado; la flecha te lleva al Resumen mensual para cerrar asistencias.',
    ],
    img: null,
  },
  {
    tab: 'mi-sueldo', icon: '🧾', titulo: 'Mi sueldo (lo que ven las chicas)',
    desc: 'Al cerrar el mes de sueldos, cada colaboradora recibe un push y puede abrir UNA sola vez un resumen anónimo de su sueldo.',
    pasos: [
      'Se publica solo al cerrar el mes con 🔒 en Liquidación › Sueldo. Le llega el push "Tu sueldo de <mes> ya está".',
      'En su menú aparece "Mi sueldo" únicamente mientras tenga un resumen sin abrir. Toca "Abrir ahora" y ve solo iniciales y números: FI fijo, CO comisión, PR premio, VI viáticos, FE feriado, EX extras, SA SAC, TO total; RE recibo, RS recibo SAC, CP cuota préstamo, AD adelantos, BA banco; SU subtotal, ME mercadería, IN interés, AJ ajustes, EF efectivo.',
      'Al cerrarlo, salir de la pestaña, cambiar de app o intentar capturar, se cierra y no se puede volver a abrir; la pestaña desaparece hasta el próximo mes. Si no lo abre, vence a las 24 horas.',
      'Si hay que reenviárselo a alguien, se vuelve a publicar desde la consola (liqPublicarResumen) o se le muestra en persona.',
    ],
    img: null,
  },
  {
    tab: 'retiros', icon: '🛍', titulo: 'Retiros de mercadería',
    desc: 'Lo que las colaboradoras se llevan del local y se descuenta del efectivo, en una o más cuotas.',
    pasos: [
      'El sync de Dragonfish trae los retiros solo; también se pueden cargar a mano con ➕. Al cargarse, le llega un push a la colaboradora y a la encargada del local.',
      'Arranca en el último mes sin cerrar de Asistencias; con el selector se cambia de mes.',
      'Monedas arriba: retiros del mes, total, pendientes de asignar (click: va al recuadro para asignarle la colaboradora) y posibles duplicados (click: va al recuadro; se descarta el que no corresponde y el par desaparece).',
      'En cada retiro se puede cambiar la cantidad de cuotas: el importe se reparte en los meses siguientes.',
    ],
    img: null,
  },
  {
    tab: 'adelantos-ef', icon: '💸', titulo: 'Adelantos de efectivo',
    desc: 'Retiros de plata o compras pagadas con la cuenta de la empresa (nafta con factura A, etc.) que se descuentan del efectivo del mes, y reintegros de lo que pagaste vos por la empresa, que se suman. No cambia el sueldo.',
    pasos: [
      'La pantalla arranca filtrada en tu usuario (con el desplegable podés ver a otra colaboradora o a todas). ➕ carga un adelanto: colaboradora (por defecto vos), fecha, importe, tipo (retiro de efectivo o compra pagada por la empresa), concepto y, si querés, el comprobante.',
      'Reintegro (desde el 13-dic-2026): es lo contrario del adelanto. Si pagaste algo de la empresa con tu plata, ➕ y elegí «La persona · reintegro»: cargás fecha, importe (en positivo), concepto y comprobante, y la empresa te lo devuelve sumándolo al efectivo del sueldo de ese mes. En la lista va en verde con + y los adelantos con −; abajo queda el neto del mes. Solo toca el sueldo: no registra el gasto en Tesorería ni en Gastos.',
      'Se imputa al mes que elijas; por defecto el último mes sin cerrar.',
      'La suma del mes (adelantos menos reintegros) entra en la columna Ajustes de Liquidación: los adelantos bajan el Efectivo y los reintegros lo suben. Si hay más reintegros que adelantos, Ajustes queda en negativo. Total, recibo y banco no cambian. En "Mi sueldo" aparece dentro de AJ.',
      'Pasando el mouse por la celda Ajustes de la grilla ves el detalle: cada adelanto con fecha, concepto e importe, y la parte manual. Click en la celda abre el ajuste para editar la parte manual. Borrar un adelanto devuelve el importe al efectivo.',
      'Si el mes de sueldos de ese local ya está cerrado (candado), el adelanto no entra: imputalo al mes siguiente o reabrí el mes.',
    ],
    img: null,
  },
  {
    tab: 'aumentos', icon: '📈', titulo: 'Aumentos',
    desc: 'Rangos para las encargadas, aumento general, aumento puntual, IPC del INDEC e histórico.',
    pasos: [
      'Izquierda, tres pastillas: 📤 Disparar rangos (las encargadas fijan el fijo de cada una dentro del rango), 💼 Aumento general (fijo y viáticos de todas) y 🎯 Aumento puntual (una sola colaboradora).',
      'Derecha, 📈 Inflación INDEC: muestra 6 meses (▾ ver 12); los meses que faltan aparecen como pendientes y se cargan escribiendo el % y guardando. "A compensar" compara la inflación acumulada contra los aumentos dados.',
      'Abajo, el histórico de envíos a encargadas y el aumento del mes.',
      '"Vigente a partir del sueldo de X" = entra en la liquidación de ese mes (que se paga a principios del siguiente).',
    ],
    img: null,
  },
  {
    tab: 'prestamos', icon: '💵', titulo: 'Préstamos y adelantos a colaboradoras',
    desc: 'Préstamos en cuotas (sistema francés) y adelantos de sueldo (1 cuota sin interés). El capital se descuenta del banco; el interés, del efectivo.',
    pasos: [
      'La lista arranca en Activos; con el filtro ves propuestos, pagados, cancelados y rechazados. Íconos a la derecha del renglón de filtros: ➕ crear préstamo, 💵 nuevo adelanto, 📊 exportar adelantos para Galicia, 🔓 activar propuestas.',
      'Préstamo: colaboradora, capital, cuotas, tasa mensual, mes de la primera cuota. Si tildás "Esperar confirmación", queda como propuesta: la colaboradora lo acepta o rechaza desde su celular y a vos te llega un push; también podés activarlo con 🔓.',
      'Adelanto de sueldo: una cuota sin interés que se descuenta del banco del mes elegido. Las chicas lo piden solas desde "Mis préstamos" entre el 5 y el 14 de cada mes (tope 50% del neto anterior) y te llega la solicitud al dashboard ("Préstamos/Adelantos pendientes").',
      'Acciones por fila: 📝 detalle y cuotas, 💸 refinanciar (sumar capital al saldo y rearmar el plan), 📌 marcar cuotas viejas como pagadas (préstamos migrados), 🚫 cancelar; en propuestas, ✏️ editar y 🗑️ borrar.',
      'Un solo préstamo por persona (regla de JP, 8-dic-2026): si una colaboradora ya tiene un préstamo activo, su pedido de plata llega siempre como «pide refinanciar» (saldo del préstamo + lo nuevo) y con "Crear propuesta" se arma un único préstamo; cuando ella acepta, el viejo queda refinanciado y sus cuotas pendientes se cancelan. Ya no puede pedir un segundo préstamo aparte. En la tarjeta del pedido y arriba del formulario de la propuesta se ve el desglose: «Capital que adeuda» + «Capital que se suma» = «Nuevo capital total»; si cambiás el capital del formulario y deja de coincidir con esa suma, te avisa. Si vos cargás un préstamo nuevo a alguien que ya tiene uno activo, el sistema te avisa y te pregunta antes de crearlo aparte. Los adelantos de sueldo (una cuota sin interés) no cuentan como préstamo activo.',
      'Al cerrar el mes de sueldos las cuotas del mes pasan a "aplicada" y, si era la última, el préstamo queda pagado. Reabrir el mes las vuelve a pendiente.',
      '📊 Exportar Galicia adelantos: baja el .xls con los adelantos del mes para el Office Banking (cuenta de 14 dígitos, concepto 01). Marisa también lo tiene desde su usuario.',
    ],
    img: null,
  },
  {
    tab: 'asistencias', icon: '🕐', titulo: 'Asistencias',
    desc: 'Calendarios de turnos, resumen mensual, banco de minutos, permisos, extras, reportes de turno, fichadas y horarios. Un renglón: pestañas solo ícono + filtros del mes y local.',
    pasos: [
      'Arranca en el último mes sin cerrar del local que mirás (o de los tres con "Todos"); cuando están todos cerrados pasa al mes actual. Con ‹ › cambiás de mes.',
      '📅 Calendarios: turnos planificados por día; ⚡ genera el mes desde el horario habitual de cada una y 🗑️ lo limpia. Tocando un día cambiás el turno, marcás franco trabajado o compensás una falta.',
      '📊 Resumen mensual (desde el 2-dic-2026 ya no tiene las monedas de totales arriba): sugerencias de fichadas de a 3 (▾ Ver más); fichas con moneda por colaboradora (foto, premio y «Banco del mes» = neto con el saldo que queda; tocando una se abre adelante su detalle día por día, que se cierra solo con la ✕) y, con «📋 Ver tabla», la tabla con "Ya en banco" (lo que entró o salió del banco este mes al cargar extras +, permisos − y ajustes; antes se llamaba Δ banco), "Al cierre" (tardanzas + salidas tempranas sin permiso: si pasan 60 min se descuenta todo; con 🔒 es lo que ya se descontó al cerrar) y, desde el 2-dic-2026, "Neto del mes" = Ya en banco + Al cierre, cómo termina el mes en el banco, con el saldo que le queda abajo (ej.: +2:00 de extras y −3:37 al cierre = −1:37 en el mes). En el detalle día por día, desde el 2-dic-2026 las columnas Tarde, Salió antes, Extra y Δ Banco se juntaron en dos: Debe (en rojo: llegadas tarde y salidas antes, que se juntan para el cierre del mes, más los permisos ya descontados del banco) y Haber (en verde: las extras cargadas; si vino antes o se quedó después y no hay extra cargada, aparece el número en gris entre paréntesis). Pasando el mouse o tocando el número te dice qué fue (ej.: «Permiso: se retiró 1 h antes · 1 h descontado del banco»). En el detalle día por día, los días con permiso aprobado lo muestran en Observación (etiqueta violeta: 🕐 a la ENTRADA / 🚪 a la SALIDA con la hora, ↩️ salir y volver, 📅 día completo, y lo que descontó del banco); esos días no se sugiere «Cambiar a <turno>». Las extras cargadas (rrhh_horas_extras) también: etiqueta verde ⏱ Extra a la ENTRADA / a la SALIDA / en su franco, +H:MM al banco o para pagar, y el motivo. ⚙️ procesa el mes (cruza fichadas con turnos; desde el 30-nov-2026 el día de HOY no se marca Ausente ni Falta fichada: si todavía no fichó, o fichó la entrada y no la salida, ese día queda en blanco y se define al procesar desde el día siguiente), 🔒 cierra el mes del local o todos los pendientes, 🔓 reabre. Desde el 30-nov-2026 ya no está el botón verde 📱 para mandar el resumen por WhatsApp: al cerrar el mes de un local, a cada colaboradora de ese local le llega sola una notificación «Tus fichadas de <mes> están cerradas», y lo ve en su Mi calendario.',
      'El cierre de asistencias carga premio, viáticos, feriado y días trabajados en la liquidación de cada una. Desde el 2-dic-2026, si un local tiene Asistencias cerradas y sus liquidaciones abiertas no tienen ni premio ni viáticos ni feriado (el cierre falló, la proforma se armó después o se reabrió Sueldos), Liquidación los carga sola al abrirse (vos o la encargada de ese local), con la misma cuenta del cierre (liqAutoCargarAsistencias). Si la proforma se arma con Asistencias ya cerradas, el cálculo completo ya los incluye. En doble blanco (Contreras/Escasany) después hay que correr 💎 para que esos conceptos entren al recibo.',
      '🏦 Banco de minutos: saldo de cada una, movimientos, ajustes manuales (➕ sumar / ➖ restar) y compensación con vacaciones. Tope −42 h. Desde el 3-dic-2026 se ve en fichas como el Resumen mensual: moneda con la foto (verde a favor, rojo debe, gris en cero), nombre, el local (si mirás Todos), «A favor / Debe / En cero» con los días aproximados (8 h = 1 día), el saldo en horas:minutos y lo que se movió en el mes en curso. Tocando la ficha se abre adelante la ventana de movimientos (saldo en minutos y en horas, los últimos 200, ✏️ para corregir ajustes manuales); se cierra con la ✕. «📋 Ver tabla» vuelve a la lista de antes; el buscador filtra fichas y tabla.',
      '🙋 Permisos: pendientes de aprobar y cargados. Vos podés cargar con fecha pasada; las encargadas también (función «Cargar permisos con fecha pasada» del Hub, habilitada el 17-nov-2026 a su equipo, incluidas ellas); los demás perfiles solo desde hoy. Para Llegar más tarde / Retirarse antes se pide una sola hora (a qué hora entra / se retira) y el Desde/Hasta y los minutos salen del turno asignado (17-nov-2026). Un permiso aprobado de hoy o ayer lo puede corregir la propia colaboradora (vuelve a pendiente y te avisa). No se puede cargar un permiso que se pise con otro del mismo día (mismo horario o mismo tipo sin horario); si es otro horario, la app avisa y pide confirmar.',
      '📲 Aviso de tardanzas y ausencias (desde el 18-nov-2026): al celular de JP le llega una noti cuando alguien llega tarde (la primera fichada del día pasó la tolerancia del local: 20 min del turno en los locales, 25 en la oficina; con permiso de llegar tarde aprobado, desde la hora del permiso) o cuando no se presentó (a la hora de entrar + 90 min no tiene ninguna fichada; se espera eso porque el reloj sube las fichadas una vez por hora). No avisa francos, feriados que cierran el local, vacaciones, licencias, certificados ni permisos de día completo. Si la primera fichada es más de 2 h tarde, avisa que puede que no haya fichado la entrada. Una vez por persona y día. Desde el 19-nov-2026 el mismo aviso le llega también a la encargada del local (Andrea en Alcorta, Soraya en Unicenter; la oficina, solo a JP), nunca a la misma persona que llegó tarde. Se apaga desde el Hub (parámetro aviso_tardanzas), a quién le llega se cambia en aviso_tardanzas_a y lo de las encargadas se apaga con aviso_tardanzas_encargadas.',
      '⏰ Extras: horas extra aprobadas del mes (➕ cargar). Desde el 3-dic-2026 es solo la tabla (sin las monedas de total, cargas, pagadas y a banco), con la foto de cada colaboradora al lado del nombre. Van al banco; el pago en efectivo lo pide la colaboradora cuando junta una semana. Tope mensual por local según ventas (el admin no tiene tope). Al cargar o borrar una extra se recalcula solo el Δ Banco de ese día (recalcularBancoDia, misma cuenta que Procesar mes).',
      '🚩 Reportes de turno: lo que las chicas reportan desde su calendario ("me pusieron franco pero trabajé", etc.). Se resuelve cambiando el turno.',
      '🕐 Fichadas: marcas crudas de los relojes. Desde el 3-dic-2026 también aparecen las del fichador nuevo (cámara de la PC y celular) con la etiqueta lila «📷 Nuevo» y el equipo al lado; como ese sistema sigue en prueba, esas marcas son solo para mirar y comparar con el reloj: no cuentan para el Resumen mensual ni para los sueldos. Arriba, la tarjeta «📷 Sistema nuevo» dice cuántas hay en el mes y el filtro «Todos los sistemas / Reloj Anviz / 📷 Sistema nuevo» deja ver unas u otras. 🕰️ Horarios: el horario habitual de cada una (base para generar el mes).',
    ],
    img: null,
  },
  {
    tab: 'vacaciones', icon: '🌴', titulo: 'Vacaciones',
    desc: 'Pendientes de aprobar, próximas, saldos por año e historial. Asignar, pagar días y carga masiva.',
    pasos: [
      'Pestañas: ⏳ Pendientes (aprobar/rechazar; avisa si se superpone con otra del local), ✅ Próximas, 🧮 Saldos (días correspondientes / tomados / pendientes por año; desde el 3-dic-2026 en fichas con la cara de cada una, los días pendientes grandes, «tomó X de Y», los años con saldo y la antigüedad; tocando la ficha se abre su detalle; «📋 Ver tabla» muestra la tabla de antes) y 📋 Historial. En «+ Asignar vacaciones» las aclaraciones (queda aprobada al toque; si la fecha ya pasó queda tomada, si es futura aprobada, y descuenta del saldo) están ocultas: se ven tocando ⓘ al lado del título. Íconos: ➕ asignar directo, 💵 pagar días sin tomarlos, 📥 carga masiva.',
      'Los saldos del año se generan solos a partir de julio (cron) según la antigüedad al 31/12: menos de 5 años 14 días, 5 a 9 → 21, 10 a 19 → 28, 20 o más → 35 (Oficina en días hábiles: 10/15/20/25). Las tomas descuentan primero del año más viejo.',
      'Pago de días sin tomar (máximo una semana por año, y solo si el año tiene al menos 3 semanas): al aprobarlo, el sistema sugiere el importe = promedio de fijo + comisión de las últimas 3 liquidaciones ÷ 30 × días × 1,20, y se puede corregir antes de guardar. En Oficina los días se piden en hábiles pero se pagan corridos: 5 días hábiles = la semana entera = 7 días (desde el 28-nov-2026).',
      'Cada toma o pago genera su papel de conformidad para firmar; vuelve por mail con QR y queda archivado en Documentos.',
    ],
    img: null,
  },
  {
    tab: 'buzon-admin', icon: '✉️', titulo: 'Buzón anónimo',
    desc: 'Mensajes anónimos de las colaboradoras: sugerencias, problemas, denuncias.',
    pasos: [
      'Los leés acá; no se guarda quién lo mandó.',
      'Si piden una herramienta nueva o un cambio del manual, es el lugar donde lo escriben.',
    ],
    img: null,
  },
  {
    tab: 'config', icon: '⚙️', titulo: 'Configuración',
    desc: 'Usuarios y accesos, parámetros de sueldo por local, feriados, categorías CCT y escala, notificaciones.',
    pasos: [
      'Usuarios: cada fila con ✏️ editar (colaboradora vinculada, rol admin/gerente/empleado/cajero/directora, local), 🔑 setear contraseña, ⏸️/▶️ desactivar o activar, 🗑️ borrar el usuario (no borra el legajo).',
      'Rol cajero/a (desde el 6-nov-2026): es un colaborador del local con la misma vista self-service que "empleado" (calendario, recibos, permisos, banco, vacaciones, préstamos, legajo), pero el POS lo reconoce como rango que autoriza notas de crédito, comprobantes X rojos, remitos y anulaciones. Para dar de alta a una cajera: Configuración → Usuarios → ✏️ y elegir "Cajero/a"; el local es el de su legajo.',
      'Roles: admin (vos) ve todo; gerente (encargada) su local; empleado su propia información; directora (Claudia) ve colaboradores y la liquidación de los meses cerrados; administracion@ solo Banco y Préstamos.',
      'Escala CCT y categorías: básicos por mes y categoría, origen faecys/estimada/manual; lo manual no se pisa.',
      'Feriados: cargar los del año (cierra oficina / shoppings) para calendarios y feriado trabajado. Un feriado puede regir solo en algunos locales (columna locales; vacía = todos), y eso vale tanto para los calendarios como para el plus por feriado trabajado de la liquidación (corregido el 16-nov-2026: antes el plus se lo contaba a los tres locales). Visita del Papa: solo quedó el 9/11 como feriado; el 10 y el 11 fueron días normales para la empresa (decisión de JP, 16-nov-2026).',
      '📍 Fichar desde el celular: coordenadas y radio (m) de cada local para la fichada móvil de las colaboradoras. Parate en el medio del local con el celular y tocá "Estoy acá", o pegá las coordenadas de Google Maps. Sin coordenadas, ese local no habilita la fichada móvil. La oficina quedó sin cargar.',
      '📷 Fotos para autorizar (desde el 19-nov-2026): las colaboradoras cambian su foto de perfil desde Mi legajo (clip o cámara) y te llega un push «Foto nueva para autorizar» que abre esta pestaña. Ves la foto de ahora al lado de la nueva: ✓ Autorizar la pone en su perfil; ✕ Rechazar te pide un motivo (opcional), borra la foto nueva y a ella le llega el aviso con el motivo. En el Dashboard aparece la tarjeta 📷 cuando hay alguna esperando. Sin tu autorización nadie que no sea admin puede cambiar una foto: la base lo bloquea.',
    ],
    img: null,
  },
];

const MANUAL_EMPLEADO = [
  {
    tab: 'manual', icon: '🧭', titulo: 'La barra de arriba',
    desc: 'Es igual en todos los módulos: mismo lugar para cada cosa y el color de la moneda del módulo (el mismo del Hub).',
    pasos: [
      'A la izquierda, la moneda y el nombre del módulo. Tocando el nombre (Colaboradores ▾) se abre la lista para pasar a otro módulo, en la computadora, la tablet o el celular; al final de esa lista está «Volver al Hub». En la tablet y el celular la lista no abre el teclado sola: para buscar un módulo por nombre, tocá el buscador de arriba de la lista. Al lado, tu nombre y tu perfil. Colaboradores se usa con tu usuario personal: la cuenta del local (alcorta@, unicenter@) no entra.',
      'Al lado van los apartados (Fichar, Mi calendario, Mis recibos, Mis permisos, Mi banco, Mis vacaciones, Mis préstamos, Mis certif. médicos, Mi legajo, Buzón anónimo): son íconos; al pasar el mouse aparece el nombre, y el apartado en el que estás queda marcado en blanco con su nombre. El Manual no está en la barra: preguntale a Clodi.',
      'A la derecha: ⬇ Instalar (si el navegador lo ofrece) y Salir.',
      'En el celular: los apartados están adentro del botón ☰; a la vista quedan 🏠 Hub (volver al Hub) y Salir.',
      'Permisos (desde el 13-nov-2026): qué apartados y qué botones ves depende de los permisos que JP define en el Hub (ícono de persona → Permisos), por perfil y por persona. Cada función puede estar habilitada, oculta (no aparece) o "pide permiso": se ve, pero al usarla se abre la ventana de autorización (desde el 15-nov-2026, la misma en todo el sistema): primero la cámara mira quién está y, si es alguien que la tiene habilitada, queda autorizado con su nombre; si no, le manda un aviso al celular de alguien autorizado para que acepte o rechace (espera hasta 3 minutos); y si no, esa persona pone su mail y clave en una sesión aparte. Siempre una persona con legajo: la cuenta del local o de la oficina no sirve para autorizar. Queda registrado quién autorizó y cómo (cara / celu / clave); cada operación pide su propia autorización, de un solo uso (decisión de JP del 15-nov-2026: igual que en Tesorería; antes valía 10 minutos). Si JP marcó una función con "📷 Registra quién" en el Hub, al usarla se pide quién la está haciendo (por la cara, o tocando tu nombre en la lista); con usuario personal se anota solo, sin ventana. La foto no se guarda: queda quién, cuándo y qué hizo (JP lo ve en Hub → Permisos → Registro). Desde el 15-nov-2026 cada apartado (solapa) también tiene su propio interruptor por perfil en el Hub: si no ves una solapa que antes veías, es que JP la apagó para tu perfil, no un error. Si te falta algo que necesitás, pedíselo a JP.',
      'Si arriba ves el cartel «Viendo como … · solo lectura», JP está mirando el módulo como otra cuenta (desde el 16-nov-2026, Hub → Ver como): se ve exactamente lo que ve esa persona, pero no se puede grabar, fichar ni firmar; la ventana de pedir permiso se abre igual, para ver a quién se lo pediría, sin autorizar.',
      'En las compus con fichador por cámara (locales y oficina), cuando el sistema necesita la cámara (registrar quién hace algo, autorizar con la cara, Fichar) le pide al fichador que la suelte un momento y se la devuelve al terminar (desde el 16-nov-2026). Si igual sale «la cámara está en uso», en el ícono del fichador de la bandeja hay Pausar / Seguir.',
      'Cuando sale una versión nueva del módulo, la página se actualiza sola (desde el 18-nov-2026): espera a que no tengas un formulario abierto ni estés escribiendo, y vuelve a la misma pantalla donde estabas.',
      'Los avisos de error (cartel rojo arriba) no se cierran solos desde el 16-nov-2026: los cerrás con la ✕. Están en castellano simple; si necesitás el texto original para soporte, tocá «Ver detalle técnico». Los avisos verdes de «guardado» o «listo» siguen cerrándose solos.',
      'Clodi también te deja preparados los formularios (desde el 17-nov-2026). Para vos: pedir permiso, pedir vacaciones, pedir que te paguen días de vacaciones, compensar una falta, pedir préstamo o adelanto de sueldo, pedir cambio de obra social, avisar que un turno tuyo está mal cargado («mi turno del jueves está mal, era de tarde»). Si sos encargada o admin: cargar un permiso o una hora extra a alguien del equipo, asignar o pagar vacaciones, ajustar el banco de minutos, crear un horario, asignarle a alguien el turno o el franco de un día («ponele franco a Romina el sábado»); y el admin además compensar vacaciones contra el banco, cargar una licencia en la ficha (enfermedad, examen, matrimonio…; el certificado lo adjuntás vos), un retiro de mercadería manual, un adelanto de efectivo y un aumento puntual del fijo de una persona (desde el 1-dic-2026). Decile por ejemplo «cargale a Romina un permiso para mañana, entra a las 11 por el médico»: Clodi completa el formulario, te muestra el resumen y vos lo revisás y tocás Enviar. Clodi nunca graba ni autoriza nada por su cuenta: siempre frena antes y lo mandás vos (si la función pide autorización, se pide igual).',
      '¿Dudas? Preguntale a Clodi (el botón de abajo a la derecha): sabe todo lo que dice este manual. Para hablarle, mantené apretado el micrófono mientras hablás (con el dedo, el mouse o la barra espaciadora) y soltalo para mandar la pregunta (desde el 15-nov-2026; antes se cortaba solo en las pausas). En el iPhone o el iPad (desde el 18-nov-2026) el micrófono de Clodi abre el teclado: tocá el 🎤 del teclado (al lado de la barra espaciadora), hablá y tocá retorno para mandar; si no ves ese micrófono, activalo en Ajustes › General › Teclado › Activar Dictado. Clodi también te lleva a otro módulo (desde el 19-nov-2026): si lo que pedís se hace en otro lado, te muestra el botón «Ir a … →»; si le decís «llevame a…», va sola y abre la pestaña que corresponde.',
    ],
    img: null,
  },
  {
    tab: 'manual', icon: '📋', titulo: 'Tablas tipo Excel',
    desc: 'Desde el 19-nov-2026 todas las tablas del módulo funcionan igual que en Excel, y igual que en los otros módulos.',
    pasos: [
      'Títulos fijos: al bajar por una tabla larga, la fila de títulos queda siempre arriba, así se sabe qué es cada columna.',
      'Renglones alternados: las filas se pintan una sí y una no para leerlas más fácil. La fila que está bajo el mouse se resalta.',
      'Ordenar: tocar el título de una columna ordena de menor a mayor; tocarlo de nuevo, de mayor a menor; una tercera vez, vuelve al orden original. Las fechas se ordenan como fechas y los importes como números. Las tablas que ya se ordenaban tocando el título (la grilla de Liquidación, Préstamos, Permisos y el historial de Vacaciones) se siguen ordenando como antes.',
      'Filtrar: el embudito al lado de cada título abre un menú para buscar dentro de esa columna, elegir qué valores mostrar (como los filtros de Excel) o poner un «desde/hasta» en fechas e importes. Arriba de la tabla aparece «Mostrando X de Y» con el botón «Quitar filtros». Si la columna tiene más de 300 valores distintos, la lista muestra los primeros 300, pero el buscador del menú busca en todos: escribiendo parte del valor aparece aunque no estuviera entre los primeros.',
      'Ocultar columnas: en el mismo menú, «Ocultar columna». Para volver a verlas: «Mostrar» en la barrita de arriba de la tabla, o «Columnas» en el menú de cualquier título. Las columnas ocultas se recuerdan en esa computadora.',
      'Agrandar o achicar columnas: arrastrar el borde derecho del título. Doble clic en ese borde (o «Anchos automáticos» en el menú) vuelve al ancho normal. Los anchos también se recuerdan en esa computadora.',
      'Los filtros y el orden duran mientras la página esté abierta; al recargarla, la tabla vuelve a mostrarse completa.',
    ],
    img: null,
  },
  {
    tab: 'fichar', icon: '📍', titulo: 'Fichar (desde el celular)',
    desc: 'Desde el 15-nov-2026 podés fichar con tu celular, pero solo estando adentro de tu local, conectada a su Wi-Fi, y mirando a la cámara.',
    pasos: [
      'Entrá a Colaboradores desde el celular con tu usuario personal y tocá 📍 Fichar. La primera vez el celular te pide permiso de ubicación: hay que permitirlo (si lo negaste, se vuelve a dar desde el candado de la barra de direcciones o en Ajustes del celular).',
      'Conectate al Wi-Fi de tu local (desde el 18-nov-2026): con datos móviles, o en el Wi-Fi del shopping o de otro lugar, no deja fichar y aparece «Para fichar desde el celular conectate al Wi-Fi del local». Conectate al Wi-Fi del local (la clave la tiene tu encargada) y tocá «Probar de nuevo». Si estás conectada y igual no te deja, avisale a tu encargada y fichá en la cámara de la PC: puede ser que el local haya cambiado de proveedor de internet y el sistema lo aprende en menos de una hora.',
      'La pantalla te dice a cuántos metros estás del punto del local. Si estás adentro del radio (unos 200 m: adentro del shopping el GPS no es exacto), aparece el botón redondo "Fichar"; si estás lejos, no hay botón: solo se puede fichar desde el local. Si dice que tu GPS está impreciso, prendé el wifi o acercate a una ventana y tocá "Volver a buscar".',
      'Tocá "Fichar": se abre la cámara de adelante. Mirá de frente, con luz, y quedate quieta un segundo. Te reconoce comparando con tu propia cara grabada (no con la de otras): si no tenés la cara grabada, pedile a tu encargada que te la grabe desde el Hub.',
      'Si te reconoce, ves "Fichada tomada · hh:mm" y tu horario cargado de hoy, igual que en la cámara de la PC: si el horario que muestra no es el tuyo, avisale a tu encargada. Si fichaste hace menos de 5 minutos dice "Ya habías fichado". Si no te reconoce, probá de nuevo con más luz: la foto nunca se guarda.',
      'Mientras el fichador por cámara esté en período de prueba, estas fichadas no cambian tu asistencia: se cruzan con el reloj a fin de mes.',
      'Recordatorios en el celular (desde el 16-nov-2026): a la hora en que arranca tu turno de hoy te llega una notificación "⏰ Arrancás hh:mm · fichá la entrada", y 5 minutos antes de que termine otra "🏁 Terminás hh:mm · en 5 min fichá la salida". Usa el turno cargado del día (si no hay, el habitual); los días de franco no avisa, y si ya fichaste tampoco. Para recibirlos tenés que tener las notificaciones de Colaboradores activadas en tu celular (🔔 en Mi cuenta). Tocar la notificación abre 📍 Fichar.',
    ],
    img: null,
  },
  {
    tab: 'mi-calendario', icon: '📅', titulo: 'Mi calendario',
    desc: 'Vista mensual de tus turnos planificados, vacaciones, feriados y fichadas reales.',
    pasos: [
      'Cada día muestra el turno asignado, el horario y los iconitos de fichada (entrada / salida).',
      'En tablet o celular no hay mouse: dejá el dedo apoyado sobre cualquier ícono (medio segundo) y aparece una pastilla con su nombre, sin ejecutar nada; si sin levantar el dedo lo arrastrás a otro ícono, la pastilla cambia al nombre de ese. Con un toque normal se ejecuta. Todos los íconos de la app hacen un gesto propio al pasar el mouse, tocarlos o mantenerlos apretados (el candado tiembla, la pluma escribe, el engranaje gira): es solo visual.',
      'Fichas (las ventanas que se abren arriba de la pantalla, como aprobar un pago, cargar un permiso o pedir un préstamo): desde el 29-nov-2026 todas tienen el mismo formato. Arriba, una franja del color del módulo (el mismo violeta del banner) con el título y a quién corresponde; en el medio, cada parte en su tarjeta blanca; abajo, la franja blanca con los botones (Cancelar y el de confirmar).',
      'Cuando se cierra el mes de tu local te llega una notificación «Tus fichadas de <mes> están cerradas». Tocándola entrás a Mi calendario: andá a ese mes y vas a ver día por día tus fichadas.',
      'Si ves un día rojo con "💰 Compensar falta" significa que tenés una falta sin justificar.',
      'Click en "💰 Compensar falta" para pedir que se descuente de tu banco de minutos o de tus vacaciones.',
      'Arriba a la derecha: 🙋 pedir permiso y 🚩 reportar un problema del turno (por ejemplo, te pusieron franco pero trabajaste). La encargada lo resuelve cambiando el turno.',
    ],
    img: null,
  },
  {
    tab: 'mi-legajo', icon: '👤', titulo: 'Mi legajo',
    desc: 'Tus datos personales, CUIL, dirección, contacto. Editás vos sin pasar por la encargada.',
    pasos: [
      'Cargá tu CBU para que te transfiramos el sueldo directo al banco.',
      'Mantené tus datos de contacto al día por si necesitamos comunicarnos.',
      'Las notificaciones (turnos, recibos, permisos) se activan desde el Hub, no desde acá (desde el 13-nov-2026). En iPhone solo funcionan si instalaste la app en la pantalla de inicio (Compartir → Agregar a pantalla de inicio). Si iOS las apaga solo, la app las reactiva automáticamente al abrirla.',
      'Si querés cambiar nombre o datos legales, avisá a la encargada.',
      'Foto del DNI (frente y dorso): la subís desde acá. Queda en un repositorio privado: solo la ven vos, Oficina, la directora y la encargada de tu local, con un enlace que vence en una hora. Nadie la puede abrir sin entrar a la app.',
      '📷 Tu foto de perfil (desde el 19-nov-2026): tocá el clip para elegir una foto del celular o la compu, o la cámara para sacarla en el momento. Te muestra cómo queda en el círculo y la mandás con «📤 Mandar para autorizar». JP la tiene que autorizar: mientras tanto sigue la foto que tenías y en Mi legajo ves «⏳ esperando que JP la autorice» (si mandás otra, reemplaza a la anterior). Cuando JP la autoriza o la rechaza te llega un aviso; si la rechaza, ves el motivo y podés mandar otra. Si es tu primera foto, mientras espera la autorización ya podés usar la app.',
    ],
    img: null,
  },
  {
    tab: 'mis-recibos', icon: '💰', titulo: 'Mis recibos',
    desc: 'Acá ves los recibos de sueldo de cada mes para descargar, firmar y devolver.',
    pasos: [
      'Click "📄 Descargar" para bajar el PDF.',
      'Imprimilo y firmalo, escanealo y reenvialo al mail que figura abajo (claudiaadornosrl@gmail.com).',
      'El sistema identifica el recibo por el código QR del PDF — mandá el escaneo completo y legible, sin cortar el QR.',
      'Si el QR no se pudo leer, te llega un mail automático pidiendo rehacer el escaneo.',
      'El sistema lo va a procesar automático y vas a ver "✓ Firmada" cuando esté guardado.',
    ],
    img: null,
  },
  {
    tab: 'mi-sueldo', icon: '🧾', titulo: 'Mi sueldo',
    desc: 'Cuando se cierra el mes, podés ver UNA sola vez un resumen de tu sueldo: total, lo que va por banco y lo que va en efectivo.',
    pasos: [
      'Te llega una notificación "Tu sueldo de <mes> ya está". La pestaña "Mi sueldo" aparece en el menú solo mientras tengas un resumen sin abrir.',
      'Tocás "Abrir ahora" y lo ves una sola vez: tené papel y lápiz a mano. Al cerrarlo, salir de la pestaña o cambiar de app, desaparece hasta el próximo mes. Si no lo abrís, vence a las 24 horas.',
      'Se muestran solo iniciales y números: FI fijo, CO comisión, PR premio, VI viáticos, FE feriado, EX extras, SA SAC, TO total · RE recibo, CP cuota de préstamo, AD adelantos, BA lo que se acredita en el banco · SU subtotal, ME mercadería, IN interés, AJ ajustes, EF lo que cobrás en efectivo.',
      'Si tenés dudas con algún número, hablalo con tu encargada o con JP.',
    ],
    img: null,
  },
  {
    tab: 'mis-vacaciones', icon: '🌴', titulo: 'Mis vacaciones',
    desc: 'Saldo de tus días de vacaciones + pedir tomarlas o cobrarlas.',
    pasos: [
      'Arriba ves cuántos días tenés disponibles.',
      'Para pedir días, en la tarjeta "Solicitar vacaciones" elegí "Desde" y "Hasta" (si querés, agregá una observación) y tocá "Solicitar".',
      'Debajo de las fechas aparece cuántos días se te descuentan: en Oficina se cuentan días hábiles (de lunes a viernes, una semana son 5); en los locales, días corridos (una semana son 7).',
      'En los locales, si el pedido toma un solo día del fin de semana, el sistema te muestra cómo sumar el otro para que el finde quede completo y te pide confirmarlo.',
      'También podés pedir que se te paguen días sin tomarlos (botón "💵 Solicitar pago").',
      'Todo lo que pidas queda pendiente hasta que la encargada apruebe. Mientras está pendiente, en "Mis solicitudes" lo podés modificar o anular.',
    ],
    img: null,
  },
  {
    tab: 'mis-permisos', icon: '🙋', titulo: 'Mis permisos',
    desc: 'Pedís permisos puntuales (retirarte antes, llegar tarde, día completo, salir y volver).',
    pasos: [
      'Click "+ Pedir nuevo permiso" → elegís fecha (desde hoy en adelante), tipo y motivo.',
      'Podés elegir cómo compensarlo: banco de minutos, días de vacaciones, o sin compensar (te descuenta del sueldo).',
      'Si tu banco está en negativo, en "Mi banco" tenés el botón 🌴 para compensar con días de vacaciones. El valor del día es según tu lugar: Oficina 9,5 horas · locales 7 horas (casos especiales se ajustan a mano).',
      'La compensación queda como un movimiento de vacaciones ("⏱ Compensa banco") con su papel de conformidad para firmar — igual que una notificación de vacaciones: se imprime, se firma, se escanea y se manda por mail; el QR lo archiva solo.',
      'La encargada va a recibir el pedido y lo aprueba o rechaza.',
      'Si llegaste antes o después de lo que pediste, podés corregir un permiso ya aprobado el mismo día o al día siguiente (botón ✏️): vuelve a pendiente y la encargada lo re-aprueba.',
      'No se puede pedir un permiso que se pise con otro que ya tenés ese día. Si es otro horario, la app te lo muestra y te pide confirmar.',
    ],
    img: null,
  },
  {
    tab: 'mi-banco', icon: '🏦', titulo: 'Mi banco',
    desc: 'Saldo de minutos a favor o en contra. Si te quedaste más, ganás banco; si te fuiste antes, te descuenta.',
    pasos: [
      'Si tu encargada te carga o corrige un ajuste manual del banco, te llega una notificación con el motivo y tu saldo nuevo, y el movimiento aparece marcado "✏️ corregido" con lo que decía antes. Si no estás de acuerdo, hablalo con ella o con JP.',
      'Tu saldo actual aparece arriba en grande.',
      'Tus horas extra se suman al banco. Cuando las extras acumuladas llegan a una semana entera de trabajo (tus horas semanales), aparece el botón "💵 Pedir pago de extras": JP lo aprueba y se te paga en efectivo con el sueldo; esos minutos se descuentan del banco.',
      'Si estás en contra (negativo), se descuenta del sueldo o de las vacaciones.',
      'Con saldo en contra aparece el botón "🌴 Compensar con días de vacaciones": elegís cuántos días de tus vacaciones pendientes usar y el sistema salda los minutos. Nunca acredita de más.',
      'Los movimientos pendientes aparecen en amarillo hasta que la encargada cierra el mes.',
      'Al cerrar el mes, si tus llegadas tarde y tus salidas antes de hora suman más de 60 minutos, se descuenta todo del banco. El movimiento se llama "Tardanzas y salidas tempranas" y dice qué días cuentan. Si alguno fue un cambio de turno, avisale a la encargada antes del cierre.',
    ],
    img: null,
  },
  {
    tab: 'mis-prestamos', icon: '💵', titulo: 'Mis préstamos',
    desc: 'Tus préstamos activos, propuestas pendientes y la opción de pedir adelantos o refinanciaciones.',
    pasos: [
      'Si tenés un préstamo activo, ves todas las cuotas con su estado.',
      'Podés pedir un "Adelanto de sueldo" entre el 5 y 14 de cada mes (50% del neto del mes pasado, tope). El día 14 te llega un recordatorio: es el último día.',
      'Si ya tenés un préstamo activo no se pide otro aparte (desde el 8-dic-2026): al tocar "Solicitar préstamo" o "Refinanciar" se abre «Pedir más plata sobre mi préstamo». Arriba ves el desglose, que se actualiza mientras escribís: «Capital que adeuda» + «Capital que se suma» = «Nuevo capital total». Cargás cuánta plata necesitás y en cuántas cuotas (de 1 a 12) querés pagar todo; lo nuevo se suma al saldo y queda un solo préstamo, con un plan de cuotas nuevo que te propone el admin. Podés tener un solo pedido pendiente por vez. Los adelantos de sueldo van aparte, como siempre.',
      'También podés "Adelantar cuotas" (terminar antes).',
      'Todo queda pendiente hasta que el admin lo apruebe. Si el admin te propone un préstamo, lo aceptás o rechazás desde acá.',
      'Cuando se carga un retiro de mercadería tuyo (del sistema de ventas o a mano) te llega un aviso con el importe; se descuenta del efectivo del mes, en una o más cuotas.',
    ],
    img: null,
  },
  {
    tab: 'mis-certif', icon: '🏥', titulo: 'Mis certificados médicos',
    desc: 'Subís tus certificados médicos cuando faltaste por enfermedad.',
    pasos: [
      'Click "+ Subir certificado" → adjuntás foto/PDF + fechas.',
      'La encargada lo revisa y aprueba.',
      'Los días cubiertos por certificado no se descuentan de tu sueldo.',
    ],
    img: null,
  },
  {
    tab: 'buzon', icon: '✉️', titulo: 'Buzón anónimo',
    desc: 'Reportar algo a JP de forma confidencial — sugerencias, problemas, denuncias.',
    pasos: [
      'Escribí tu mensaje libremente.',
      'No se registra tu nombre ni email — es 100% anónimo.',
      'JP lo recibe y puede tomar acciones sin saber quién lo envió.',
    ],
    img: null,
  },
];

// (3-nov-2026) Feriados por local: rrhh_feriados.locales (NULL = todos). Visita del Papa: 9/11 todos, 10/11 solo Alcorta (CABA), 11/11 Unicenter y Oficina (Provincia).
// (15-sep) Sección que ve SOLO quien tiene habilitado el archivo de adelantos
// (hoy Marisa, con sus dos usuarios). No se suma al manual de todas porque el
// resto de las colaboradoras no tiene ese botón.
const MANUAL_ADELANTOS = {
  tab: 'adelantos-galicia', icon: '📊', titulo: 'Adelantos Galicia',
  desc: 'El Excel con los adelantos del mes para subir al Office Banking del Galicia.',
  pasos: [
    'El ítem 📊 "Adelantos Galicia" del menú no abre una pantalla: baja el archivo directo.',
    'Es el .xls con el formato del Office Banking (hojas "Ayuda" y "Template Liquidaciones", columnas Cuenta · Nombre · Importe · Concepto) — el mismo que sale para los sueldos. Se sube por GO → Haberes → Acreditaciones → Envío Archivo de Acreditaciones.',
    'Trae TODOS los adelantos otorgados en el mes en curso. La cuenta es la de 14 dígitos del Galicia (no el CBU) y el concepto va "01".',
    'Si a alguna colaboradora le falta la cuenta Galicia en su legajo, el sistema te lo dice ANTES de generar y te deja elegir si seguís con el resto: a esa hay que pagarle aparte.',
    'Sale desde la cuenta personal de Marisa (ítem del menú) y, desde el 15-dic-2026, también desde la cuenta de la oficina: Préstamos → 📊. Ahí pide permiso: primero la cámara (la cara de Marisa o de un administrador) y si no, «Con usuario y clave» con el usuario personal de Marisa.',
  ],
  img: null,
};

// (12-nov-2026, JP vía Infraestructura) Manual de las cuentas genéricas de la oficina (perfil "oficina", rol directora).
const MANUAL_OFICINA = [
  {
    tab: 'manual', icon: '🧭', titulo: 'La barra de arriba',
    desc: 'Es igual en todos los módulos: mismo lugar para cada cosa y el color de la moneda del módulo (el mismo del Hub).',
    pasos: [
      'A la izquierda, la moneda y el nombre del módulo. Tocando el nombre (Colaboradores ▾) se abre la lista para pasar a otro módulo, en la computadora, la tablet o el celular; al final de esa lista está «Volver al Hub». En la tablet y el celular la lista no abre el teclado sola: para buscar un módulo por nombre, tocá el buscador de arriba de la lista. Al lado, el usuario y el perfil.',
      'Al lado van los apartados (Dashboard, Banco, Asistencias, Vacaciones, Retiros mercadería, Préstamos, Colaboradores, Buzón anónimo): son íconos; al pasar el mouse aparece el nombre, y el apartado en el que estás queda marcado en blanco con su nombre. El Manual no está en la barra: preguntale a Clodi.',
      'A la derecha: ⬇ Instalar (si el navegador lo ofrece) y Salir. En el celular los apartados están adentro del botón ☰.',
      'Permisos (desde el 13-nov-2026): qué apartados y qué botones ves depende de los permisos que JP define en el Hub (ícono de persona → Permisos), por perfil y por persona. Cada función puede estar habilitada, oculta (no aparece) o "pide permiso": se ve, pero al usarla se abre la ventana de autorización (desde el 15-nov-2026, la misma en todo el sistema): primero la cámara mira quién está y, si es alguien que la tiene habilitada, queda autorizado con su nombre; si no, le manda un aviso al celular de alguien autorizado para que acepte o rechace (espera hasta 3 minutos); y si no, esa persona pone su mail y clave en una sesión aparte. Siempre una persona con legajo: la cuenta del local o de la oficina no sirve para autorizar. Queda registrado quién autorizó y cómo (cara / celu / clave); cada operación pide su propia autorización, de un solo uso (decisión de JP del 15-nov-2026: igual que en Tesorería; antes valía 10 minutos). Si JP marcó una función con "📷 Registra quién" en el Hub, al usarla se pide quién la está haciendo (por la cara, o tocando tu nombre en la lista); con usuario personal se anota solo, sin ventana. La foto no se guarda: queda quién, cuándo y qué hizo (JP lo ve en Hub → Permisos → Registro). Desde el 15-nov-2026 cada apartado (solapa) también tiene su propio interruptor por perfil en el Hub: si no ves una solapa que antes veías, es que JP la apagó para tu perfil, no un error. Si te falta algo que necesitás, pedíselo a JP.',
      'Si arriba ves el cartel «Viendo como … · solo lectura», JP está mirando el módulo como otra cuenta (desde el 16-nov-2026, Hub → Ver como): se ve exactamente lo que ve esa persona, pero no se puede grabar, fichar ni firmar; la ventana de pedir permiso se abre igual, para ver a quién se lo pediría, sin autorizar.',
      'En las compus con fichador por cámara (locales y oficina), cuando el sistema necesita la cámara (registrar quién hace algo, autorizar con la cara, Fichar) le pide al fichador que la suelte un momento y se la devuelve al terminar (desde el 16-nov-2026). Si igual sale «la cámara está en uso», en el ícono del fichador de la bandeja hay Pausar / Seguir.',
      'Cuando sale una versión nueva del módulo, la página se actualiza sola (desde el 18-nov-2026): espera a que no tengas un formulario abierto ni estés escribiendo, y vuelve a la misma pantalla donde estabas.',
      'Los avisos de error (cartel rojo arriba) no se cierran solos desde el 16-nov-2026: los cerrás con la ✕. Están en castellano simple; si necesitás el texto original para soporte, tocá «Ver detalle técnico». Los avisos verdes de «guardado» o «listo» siguen cerrándose solos.',
      'Clodi también te deja preparados los formularios (desde el 17-nov-2026). Para vos: pedir permiso, pedir vacaciones, pedir que te paguen días de vacaciones, compensar una falta, pedir préstamo o adelanto de sueldo, pedir cambio de obra social, avisar que un turno tuyo está mal cargado («mi turno del jueves está mal, era de tarde»). Si sos encargada o admin: cargar un permiso o una hora extra a alguien del equipo, asignar o pagar vacaciones, ajustar el banco de minutos, crear un horario, asignarle a alguien el turno o el franco de un día («ponele franco a Romina el sábado»); y el admin además compensar vacaciones contra el banco, cargar una licencia en la ficha (enfermedad, examen, matrimonio…; el certificado lo adjuntás vos), un retiro de mercadería manual, un adelanto de efectivo y un aumento puntual del fijo de una persona (desde el 1-dic-2026). Decile por ejemplo «cargale a Romina un permiso para mañana, entra a las 11 por el médico»: Clodi completa el formulario, te muestra el resumen y vos lo revisás y tocás Enviar. Clodi nunca graba ni autoriza nada por su cuenta: siempre frena antes y lo mandás vos (si la función pide autorización, se pide igual).',
      '¿Dudas? Preguntale a Clodi (el botón de abajo a la derecha): sabe todo lo que dice este manual. Para hablarle, mantené apretado el micrófono mientras hablás (con el dedo, el mouse o la barra espaciadora) y soltalo para mandar la pregunta (desde el 15-nov-2026; antes se cortaba solo en las pausas). En el iPhone o el iPad (desde el 18-nov-2026) el micrófono de Clodi abre el teclado: tocá el 🎤 del teclado (al lado de la barra espaciadora), hablá y tocá retorno para mandar; si no ves ese micrófono, activalo en Ajustes › General › Teclado › Activar Dictado. Clodi también te lleva a otro módulo (desde el 19-nov-2026): si lo que pedís se hace en otro lado, te muestra el botón «Ir a … →»; si le decís «llevame a…», va sola y abre la pestaña que corresponde. Listados (desde el 24-nov-2026): pedile a Clodi un listado y te lo muestra en una tarjeta con los primeros renglones y los botones «Ver completo» (la tabla entera en otra ventana), «Excel» (baja el archivo) y «PDF» (abre la tabla lista para imprimir o «Guardar como PDF»).',
    ],
    img: null,
  },
  {
    tab: 'dashboard', icon: '🏢', titulo: 'La cuenta de la oficina',
    desc: 'Las dos computadoras de la oficina (Contreras y Rivera) entran con usuarios genéricos iguales: administracion@ y claudiaadorno@. Ven todo el sistema en modo consulta.',
    pasos: [
      'Qué se ve: Dashboard, Asistencias, Vacaciones, Retiros de mercadería, Préstamos, Colaboradores y el Buzón anónimo, de todos los locales. De Liquidación solo 🏦 Banco (ver más abajo). No hay Adelantos de efectivo, Aumentos ni Configuración.',
      'Qué NO se puede: modificar ni cargar nada desde la cuenta de la oficina. Si tocás un botón que cambia algo, aparece el aviso "Vista de consulta" y no pasa nada. La base tampoco lo deja por fuera de la pantalla.',
      'Lo propio sí: un permiso, unas vacaciones o un préstamo PROPIOS se piden con el botón 🙋 "Pedir … con mi usuario" (en Asistencias, Vacaciones y Préstamos). Pide tu usuario y clave PERSONAL (no la de la oficina), hacés el pedido a tu nombre y volvés a la cuenta de la oficina. Esa clave no queda guardada en la computadora.',
      'Para cualquier otra carga o cambio, pedíselo a JP o a la encargada del local.',
    ],
    img: null,
  },
  {
    tab: 'liquidaciones', icon: '🏦', titulo: 'Banco (recibos de todo el personal)',
    desc: 'Muestra la parte en blanco de los sueldos del mes para pagar por el banco e imprimir los recibos (también con 🖨 Imprimir en el local, por la impresora del local, sin PrintShare). Lo abre solo un usuario superior.',
    pasos: [
      'Al entrar aparece un candado. Tocá 🔑 "Pedir permiso": primero se abre la cámara y alcanza con que Marisa o un administrador miren a la cámara (desde el 15-dic-2026). Si la cara no anda, el botón «Con usuario y clave» pide el usuario y la clave PERSONAL de alguien con el permiso "ver los recibos de todos" (Marisa) o de un administrador. La clave de la cuenta de la oficina y la clave personal de Rivera no sirven. Si esa cuenta tiene el código del celular, también lo pide.',
      'Con el permiso dado, Banco se ve igual que para administración: filtro por mes y local, 🖨️ imprimir recibos y 📤 exportar (archivo del Galicia de sueldos, 🎁 el del SAC en junio y diciembre, LSD, planilla en blanco). La liquidación total (pestaña Sueldo) no está para la cuenta de la oficina.',
      'El permiso vale solo mientras esta ventana esté abierta: si cerrás la pestaña, recargás la página o tocás Salir, al volver a entrar a Banco lo pide de nuevo. Queda registrado quién lo dio y cuándo.',
      'Si alguien más tiene que poder autorizar, se le da el permiso en la base: pedíselo a JP.',
    ],
    img: null,
  },
  {
    tab: 'asistencias', icon: '🕐', titulo: 'Asistencias (consulta)',
    desc: 'Calendarios, resumen mensual, banco de minutos, permisos, horas extras, reportes de turno, fichadas y horarios de todos los locales, solo para mirar.',
    pasos: [
      'Elegí el local y el mes arriba. Todo se ve como lo ve el admin, pero no se marca, no se carga ni se aprueba nada.',
      'Tu propio permiso (llegar tarde, salir antes, un día): botón 🙋 "Pedir permiso con mi usuario", arriba a la derecha. Entrás con tu usuario personal, cargás el pedido y volvés a la cuenta de la oficina.',
    ],
    img: null,
  },
  {
    tab: 'vacaciones', icon: '🌴', titulo: 'Vacaciones (consulta)',
    desc: 'Pendientes, próximas, saldos e historial de todo el personal, solo para mirar.',
    pasos: [
      'No se asignan, no se aprueban, no se pagan ni se cargan en masa desde la cuenta de la oficina.',
      'Tus propias vacaciones: botón 🙋 "Pedir vacaciones con mi usuario". Entrás con tu usuario personal, pedís las fechas y volvés a la cuenta de la oficina. Lo aprueba JP como siempre.',
    ],
    img: null,
  },
  {
    tab: 'retiros', icon: '🛍', titulo: 'Retiros de mercadería (consulta)',
    desc: 'Lo que cada colaboradora retiró en el mes, por local. Solo para mirar: cargar un retiro lo hace la encargada o JP.',
    pasos: ['Elegí el mes y el local. No se carga ni se modifica nada desde la cuenta de la oficina.'],
    img: null,
  },
  {
    tab: 'prestamos', icon: '💵', titulo: 'Préstamos (consulta)',
    desc: 'La misma pantalla que ve JP: préstamos activos, cuotas y solicitudes de todos. Solo para mirar.',
    pasos: [
      'No se crean, no se aprueban ni se refinancian préstamos desde la cuenta de la oficina. El archivo de adelantos para el Galicia sí: Préstamos → 📊, con la cara de Marisa (o su usuario y clave) desde el 15-dic-2026.',
      'Un préstamo propio: botón 🙋 "Pedir préstamo con mi usuario". Entrás con tu usuario personal, cargás capital y cuotas y volvés a la cuenta de la oficina.',
    ],
    img: null,
  },
  {
    tab: 'empleados', icon: '👥', titulo: 'Colaboradores (consulta)',
    desc: 'Las fichas de todo el personal: datos, legajo, documentos. Se ven, no se editan.',
    pasos: ['Buscá por nombre o filtrá por local y estado. Cambiar un dato de un legajo lo hace JP (o cada colaboradora en su propia ficha).'],
    img: null,
  },
  {
    tab: 'buzon-admin', icon: '✉️', titulo: 'Buzón anónimo',
    desc: 'Los mensajes anónimos que mandan las colaboradoras (quejas, recomendaciones, consultas).',
    pasos: ['Se leen desde la cuenta de la oficina. Marcarlos como leídos o borrarlos lo hace JP.'],
    img: null,
  },
];

async function renderManual() {
  const isAdmin = session.rol === 'admin';
  const isOficina = session.rol === 'directora';   // (12-nov-2026) cuentas genéricas de la oficina
  const isGerente = session.rol === 'gerente';
  let items = isAdmin ? MANUAL_ADMIN : (isOficina ? MANUAL_OFICINA : (isGerente ? MANUAL_GERENTE : MANUAL_EMPLEADO));
  if (session.puedeAdelantos && !isAdmin) items = items.concat([MANUAL_ADELANTOS]);
  const tituloRol = isAdmin ? 'Manual del administrador' : (isOficina ? 'Manual de la oficina' : (isGerente ? 'Manual de la encargada' : 'Manual de la empleada'));
  const subtitulo = isGerente
    ? 'Guía rápida de cada herramienta del sistema. Click en una sección para ir directo.'
    : 'Guía rápida para usar el sistema. Click en una sección para ir directo a la herramienta.';

  return `
    <div class="page-header">
      <h2>📖 ${tituloRol}</h2>
      <div class="subtitle">${subtitulo}</div>
      <div style="display:flex;gap:8px;align-items:center;margin-top:10px;flex-wrap:wrap">
        <input type="search" id="manual-lupa" placeholder="🔍 Buscar en el manual (por ej.: vacaciones, banco, recibo)…"
          style="flex:1;min-width:220px;padding:9px 12px;border:1px solid var(--border);border-radius:9px;font-size:14px;font-family:inherit"
          oninput="clearTimeout(window._mLupaT); const v=this.value; window._mLupaT=setTimeout(()=>_mLupaFiltrar(document.getElementById('manual-grid'),'.m-card',v,document.getElementById('manual-lupa-info')),250)">
        <span id="manual-lupa-info" style="font-size:12px;color:var(--muted)"></span>
      </div>
    </div>

    <div class="card" style="background:#eff6ff;border-left:4px solid #3b82f6;padding:14px;margin-bottom:18px;">
      <div style="font-size:13px;color:#1e40af;">
        💡 <strong>Tip:</strong> Este manual se actualiza cuando cambia el sistema.
        Si una herramienta nueva o un cambio no figura acá, escribilo en el Buzón anónimo
        para que lo agreguemos.
      </div>
    </div>

    <div id="manual-grid" style="display:grid;gap:18px;">
      ${items.map((s, i) => `
        <div class="card m-card" style="padding:0;overflow:hidden;border-left:4px solid #0d9488;">
          <div style="padding:18px 22px;background:linear-gradient(135deg, #f0fdfa, #ccfbf1);display:flex;align-items:center;gap:14px;cursor:pointer;" onclick="switchTab('${s.tab}')">
            <div style="font-size:36px;">${s.icon}</div>
            <div style="flex:1;">
              <h3 style="margin:0 0 4px;font-size:18px;color:#065f46;">${i+1}. ${escapeHtml(s.titulo)}</h3>
              <div style="font-size:13px;color:#065f46;">${escapeHtml(s.desc)}</div>
            </div>
            <button class="btn small" style="background:white;border:1px solid #0d9488;color:#0d9488;">Ir →</button>
          </div>
          <div style="padding:18px 22px;">
            <div style="font-size:13px;font-weight:600;color:var(--text);margin-bottom:8px;">¿Cómo se usa?</div>
            <ol style="margin:0 0 14px 18px;padding:0;color:var(--text);font-size:13px;line-height:1.7;">
              ${s.pasos.map(p => `<li>${escapeHtml(p)}</li>`).join('')}
            </ol>
            ${s.img ? `
              <div style="margin-top:14px;border:1px solid var(--border);border-radius:8px;overflow:hidden;">
                <img src="${escapeHtml(s.img)}" alt="${escapeHtml(s.titulo)}" style="width:100%;display:block;">
              </div>
            ` : `
              <div style="margin-top:14px;background:#f9fafb;border:1px dashed var(--border);border-radius:8px;padding:30px;text-align:center;color:var(--muted);font-size:12px;">
                📷 Imagen pendiente
              </div>
            `}
          </div>
        </div>
      `).join('')}
    </div>

    <div class="card" style="margin-top:20px;background:#fef3c7;border-left:4px solid #d97706;padding:14px;">
      <div style="font-size:13px;color:#92400e;">
        ❓ <strong>¿Algo no funciona o te falta una herramienta?</strong><br>
        Mandá un mensaje desde el Buzón anónimo o avisale directo a JP.
        Cuando se agregue/modifique algo en el sistema, este manual se va a actualizar.
      </div>
    </div>
  `;
}

// ── 🔍 Lupa del manual (29-sep, pedido Contreras): busca por palabra, sin tildes ni mayúsculas.
//    Deja solo las secciones que la contienen, dentro de ellas los pasos que la contienen,
//    y resalta la palabra. Mismo bloque en todos los módulos (el de RRHH usa _mLupaFiltrar).
function _mLupaNorm(s){ return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
function _mLupaMarcar(el, q){
  const nodos = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) nodos.push(w.currentNode);
  nodos.forEach(n => {
    const t = n.nodeValue; let norm = '', mapa = [];
    for (let i = 0; i < t.length; i++){ const c = _mLupaNorm(t[i]); for (let k = 0; k < c.length; k++){ norm += c[k]; mapa.push(i); } }
    let desde = 0, pos, frag = null, ult = 0;
    while (q && (pos = norm.indexOf(q, desde)) >= 0){
      frag = frag || document.createDocumentFragment();
      const a = mapa[pos], b = mapa[pos + q.length - 1] + 1;
      if (a > ult) frag.appendChild(document.createTextNode(t.slice(ult, a)));
      const m = document.createElement('mark'); m.textContent = t.slice(a, b);
      m.style.cssText = 'background:#fde047;color:inherit;padding:0 1px;border-radius:3px'; frag.appendChild(m);
      ult = b; desde = pos + q.length;
    }
    if (frag){ if (ult < t.length) frag.appendChild(document.createTextNode(t.slice(ult))); n.parentNode.replaceChild(frag, n); }
  });
}
function _mLupaFiltrar(cont, selSec, texto, info){
  if (!cont) return;
  const q = _mLupaNorm(String(texto || '').trim());
  let vistas = 0;
  cont.querySelectorAll(selSec).forEach(sec => {
    if (sec.dataset.mOrig == null) sec.dataset.mOrig = sec.innerHTML; else sec.innerHTML = sec.dataset.mOrig;
    if (!q){ sec.style.display = ''; return; }
    const lis = [...sec.querySelectorAll('li')];
    const enLis = lis.filter(li => _mLupaNorm(li.textContent).includes(q));
    const hay = _mLupaNorm(sec.textContent).includes(q);
    sec.style.display = hay ? '' : 'none';
    if (!hay) return;
    vistas++;
    if (enLis.length) lis.forEach(li => { if (!enLis.includes(li)) li.style.display = 'none'; });
    _mLupaMarcar(sec, q);
  });
  if (info) info.textContent = !q ? '' : vistas ? `${vistas} ${vistas === 1 ? 'sección' : 'secciones'} con «${String(texto).trim()}»` : `No encontré «${String(texto).trim()}» en el manual.`;
  const primera = q && cont.querySelector('mark');
  if (primera) primera.scrollIntoView({block: 'center', behavior: 'smooth'});
}
function _manualLupa(ov){
  const head = ov && ov.querySelector('.m-head'); if (!head) return;
  head.style.flexWrap = 'wrap';
  const box = document.createElement('div');
  box.style.cssText = 'flex-basis:100%;display:flex;gap:8px;align-items:center;margin-top:8px';
  box.innerHTML = '<input type="search" placeholder="🔍 Buscar en el manual (por ej.: equivalencias, remito, echeq)…" '
    + 'style="flex:1;min-width:0;padding:8px 11px;border-radius:9px;border:none;font-size:14px;color:#0f172a;font-family:inherit">'
    + '<span class="m-lupa-info" style="font-size:12px;opacity:.9;white-space:nowrap"></span>';
  head.appendChild(box);
  const inp = box.querySelector('input'), info = box.querySelector('.m-lupa-info');
  let t = null;
  inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => _mLupaFiltrar(ov, '.m-sec', inp.value, info), 250); });
  inp.addEventListener('keydown', e => { if (e.key === 'Escape' && inp.value){ e.stopPropagation(); inp.value = ''; _mLupaFiltrar(ov, '.m-sec', '', info); } });
  setTimeout(() => inp.focus(), 50);
}
