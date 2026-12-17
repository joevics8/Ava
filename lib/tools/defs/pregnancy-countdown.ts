import type { Tool } from '../types';

export const tool: Tool = {
  id: 'pregnancy-countdown',
  category: 'pregnancy',
  related: ['due-date-calculator', 'pregnancy-weeks-to-months', 'pregnancy-test-timing'],
  text: {
    en: {
      slug: 'pregnancy-countdown-calculator',
      title: 'Pregnancy Countdown: Days Until Your Due Date',
      h1: 'Pregnancy Countdown',
      description: 'See how many days are left until your due date, your weeks and trimester, and key milestones. Optionally save your date on this device and come back.',
      intro: 'Enter the first day of your last period or your due date to see your countdown. You can keep it on this device and check back as often as you like.',
      faqs: [
        { q: 'How many days until my due date?', a: 'Enter the first day of your last period or your due date and the countdown shows the exact days left, plus the weeks and days you have completed. It updates every day you open the page.' },
        { q: 'Can the countdown remember my date?', a: 'Yes, if you tick the box to remember it on this device. The date is kept in your own browser and is not sent to us. Without the tick, nothing is saved.' },
        { q: 'Will it work on another phone or browser?', a: 'No. Saved dates stay on one device and one browser. On another device, or in a private window, enter the date again. Clearing your site data also removes it.' },
        { q: 'How is the due date calculated?', a: 'It adds 280 days (40 weeks) to the first day of your last period. If you enter a due date, it counts back 280 days to find the start. A dating scan may give a different date, and you should follow your care team.' },
        { q: 'What if I am past my due date?', a: 'The tool shows how many days have passed since the estimated date. Pregnancy can last until about 42 weeks, so talk to your midwife or doctor about your plan after 40 weeks.' },
        { q: 'How do I delete the saved date?', a: 'Press the button that says to forget your date on this device, or clear your browser site data. Both remove it straight away.' },
      ],
      cta: 'Ava can message you each week with what is happening in your pregnancy.',
      article: `## What a pregnancy countdown does

A pregnancy countdown shows how far along you are and how many days remain until your estimated due date. You enter either the first day of your last period or the due date you were given. The tool counts the days, converts them to weeks and days, shows your trimester, draws a progress bar toward 40 weeks and lists the milestone dates still ahead. It is a way to see the whole pregnancy at a glance, and to check in on it whenever you like.

Unlike most calculators, this one can remember your date. If you tick the box that says to remember it on this device, the date is stored in your own browser. When you come back on the same phone or computer, the countdown is already there and has updated itself for today. If you leave the box unticked, nothing is saved and the tool forgets everything when you close the page.

## How the dates are worked out

Pregnancy is dated from the first day of your last period, even though conception happens about two weeks later. A full-term pregnancy is counted as 40 weeks, which is 280 days. So the tool adds 280 days to the first day of your last period to give the estimated due date. If you enter a due date instead, it counts 280 days backwards to find the start date, and everything else follows from that.

Days in the pregnancy so far are the days between that start date and today. Divide by 7 for whole weeks, and the remainder is the extra days. Days left are the days between today and the due date.

## A worked example

Say your last period began on 10 January 2027. Adding 280 days gives a due date of 17 October 2027. On 7 March 2027 you are 56 days in, which is exactly 8 weeks and 0 days. There are 224 days left, and you are 20 percent of the way to 40 weeks, in the first trimester.

The milestone dates for the same pregnancy are:

- Second trimester begins at week 13: 11 April 2027.
- Halfway point at week 20: 30 May 2027.
- Third trimester begins at week 27: 18 July 2027.
- Early term begins at week 37: 26 September 2027.
- Due date at week 40: 17 October 2027.

If you had entered the due date of 17 October 2027 instead of the last period, you would see exactly the same figures.

## Trimesters and milestones

The first trimester runs to the end of week 12, the second from week 13 to the end of week 26, and the third from week 27 until birth. Week 20 is the halfway point of a 40-week pregnancy, and it is when many people have a detailed anatomy scan, although the exact timing is set by your own care team. A baby born from 37 weeks is considered to be at term, which is why the tool marks week 37 as the point where early term begins.

These milestones are markers on a calendar, not promises about what will happen that day. Care schedules differ between countries and clinics, so follow the appointments your midwife or doctor gives you.

## Why your due date can change

Your estimated due date is the centre of a window, and a few things can move it:

- A dating scan in early pregnancy may suggest a different date, especially if your cycles are not 28 days long.
- You may not remember the first day of your last period exactly.
- With IVF, the date is worked out from the embryo transfer, so use the date your clinic gives you.
- Later scans measure growth, and they usually monitor the baby rather than change the date.

When your care team gives you a date, use it. The countdown is only as accurate as the date you enter.

## Only a small number of babies arrive on the due date

Most babies are born within a couple of weeks either side of the estimated date, and few arrive exactly on it. Pregnancy is considered full term from 37 weeks, and birth can happen normally anywhere from week 37 to week 42. If the tool shows that you are past your due date, it counts the days beyond it. Talk to your midwife or doctor about how your care will be handled after 40 weeks, because policies vary.

## Coming back to your countdown

Many people like to check in weekly. If you tick the remember box, the tool stores only two things in your browser: which date you entered, and whether it was your last period or your due date. It does not store your name, your location or anything about your health. When you open the page again, it works out where you are today.

Browsers keep this data separately for each device and each browser. If you use another phone, a different browser or a private window, you will need to enter the date again. If you clear your site data, the saved date is gone. You can also press the button that says to forget your date, which removes it at once. Because the data stays on the device, we cannot recover it for you.

## Using the countdown with the other tools

The countdown pairs well with the weeks to months calculator, which turns your weeks into the months people ask about, and with the due date calculator, which lets you compare dating methods. If you are still waiting to confirm a pregnancy, the pregnancy test timing tool shows when a test can be trusted. Each tool works on its own, so you can use the ones you need without entering anything twice.

## Common mistakes

- Entering the date of the last day of your period rather than the first.
- Entering the date of conception, which makes the tool count two weeks short. Use the first day of your last period, or your due date.
- Treating the due date as an appointment instead of an estimate.
- Using a shared computer and leaving the remember box ticked. On a shared device, untick it or press the forget button.
- Forgetting that a scan date may replace the one from the last period.

## When to talk to a professional

Book antenatal care with a midwife or doctor as soon as you have a positive pregnancy test, so your dates can be confirmed. Seek urgent help for heavy bleeding, severe pain in your belly, a sudden gush of fluid, a bad headache with changes in your vision, a fever, or if your baby is moving much less than usual. A tool cannot assess any of these, and they need a clinician.

## Limits of this tool

The countdown uses the standard 40-week rule. It does not confirm a pregnancy, check your baby's growth or detect problems. It cannot know about a scan date unless you enter that date as your due date. The information is general and is not medical advice.

## Your privacy

By default, the date you type stays in your browser while the page is open and is never sent to our servers, put into the page address or shared with advertisers. If you choose to remember it, the date is saved in your browser's local storage on this device only. We do not receive it. You can remove it at any time with the forget button, or by clearing your browser's site data.`,
    },
    es: {
      slug: 'cuenta-regresiva-embarazo',
      title: 'Cuenta Regresiva del Embarazo: Días para el Parto',
      h1: 'Cuenta Regresiva del Embarazo',
      description: 'Mira cuántos días faltan para tu fecha de parto, tus semanas, tu trimestre y los hitos. Si quieres, guarda tu fecha en este dispositivo y vuelve.',
      intro: 'Indica el primer día de tu última regla o tu fecha probable de parto para ver tu cuenta atrás. Puedes guardarla en este dispositivo y volver a consultarla cuantas veces quieras.',
      faqs: [
        { q: '¿Cuántos días faltan para mi fecha de parto?', a: 'Indica el primer día de tu última regla o tu fecha de parto y la cuenta atrás muestra los días exactos que faltan, además de las semanas y días que llevas. Se actualiza cada día que abres la página.' },
        { q: '¿Puede la cuenta atrás recordar mi fecha?', a: 'Sí, si marcas la casilla de recordarla en este dispositivo. La fecha se guarda en tu propio navegador y no se envía a nosotros. Sin la marca, no se guarda nada.' },
        { q: '¿Funciona en otro móvil o navegador?', a: 'No. Las fechas guardadas se quedan en un solo dispositivo y un solo navegador. En otro dispositivo, o en una ventana privada, vuelve a escribir la fecha. Borrar los datos del sitio también la elimina.' },
        { q: '¿Cómo se calcula la fecha de parto?', a: 'Suma 280 días (40 semanas) al primer día de tu última regla. Si introduces una fecha de parto, cuenta 280 días hacia atrás para hallar el inicio. Una ecografía de datación puede dar otra fecha, y debes seguir a tu equipo médico.' },
        { q: '¿Qué pasa si he pasado la fecha de parto?', a: 'La herramienta muestra cuántos días han pasado desde la fecha estimada. El embarazo puede durar hasta unas 42 semanas, así que habla con tu matrona o médico sobre cómo seguirás después de las 40 semanas.' },
        { q: '¿Cómo borro la fecha guardada?', a: 'Pulsa el botón de borrar tu fecha de este dispositivo, o borra los datos del sitio en tu navegador. Ambas opciones la eliminan al instante.' },
      ],
      cta: 'Ava puede escribirte cada semana para contarte qué pasa en tu embarazo.',
      article: `## Qué hace una cuenta regresiva del embarazo

Una cuenta regresiva del embarazo te muestra en qué punto estás y cuántos días faltan para tu fecha probable de parto. Indicas el primer día de tu última regla, o la fecha de parto que te dieron. La herramienta cuenta los días, los convierte en semanas y días, te dice en qué trimestre estás, dibuja una barra de progreso hacia las 40 semanas y enumera las fechas de los hitos que aún quedan. Sirve para ver todo el embarazo de un vistazo y para volver a consultarlo cuando quieras.

A diferencia de la mayoría de las calculadoras, esta puede recordar tu fecha. Si marcas la casilla de recordarla en este dispositivo, la fecha se guarda en tu propio navegador. Cuando vuelvas desde el mismo móvil u ordenador, la cuenta atrás ya estará allí y se habrá actualizado con la fecha de hoy. Si dejas la casilla sin marcar, no se guarda nada y la herramienta olvida todo al cerrar la página.

## Cómo se calculan las fechas

El embarazo se data desde el primer día de la última regla, aunque la concepción ocurra unas dos semanas después. Un embarazo a término se cuenta como 40 semanas, es decir, 280 días. Por eso la herramienta suma 280 días al primer día de tu última regla para obtener la fecha probable de parto. Si introduces una fecha de parto, cuenta 280 días hacia atrás para hallar la fecha de inicio, y de ahí sale todo lo demás.

Los días de embarazo transcurridos son los que hay entre esa fecha de inicio y hoy. Si los divides entre 7, obtienes las semanas completas, y el resto son los días sueltos. Los días que faltan son los que hay entre hoy y la fecha de parto.

## Un ejemplo práctico

Supón que tu última regla empezó el 10 de enero de 2027. Sumando 280 días, la fecha probable de parto es el 17 de octubre de 2027. El 7 de marzo de 2027 llevas 56 días, que son exactamente 8 semanas y 0 días. Faltan 224 días, llevas el 20 por ciento del camino hasta las 40 semanas y estás en el primer trimestre.

Las fechas de los hitos de ese mismo embarazo son:

- Empieza el segundo trimestre, en la semana 13: 11 de abril de 2027.
- Mitad del embarazo, semana 20: 30 de mayo de 2027.
- Empieza el tercer trimestre, en la semana 27: 18 de julio de 2027.
- Empieza el término temprano, semana 37: 26 de septiembre de 2027.
- Fecha probable de parto, semana 40: 17 de octubre de 2027.

Si hubieras introducido la fecha de parto, el 17 de octubre de 2027, en lugar de la última regla, verías exactamente las mismas cifras.

## Trimestres e hitos

El primer trimestre llega hasta el final de la semana 12, el segundo va de la semana 13 al final de la 26, y el tercero desde la semana 27 hasta el parto. La semana 20 es la mitad de un embarazo de 40 semanas, y es cuando muchas personas se hacen la ecografía morfológica, aunque el momento exacto lo decide tu equipo de salud. Un bebé nacido a partir de las 37 semanas se considera a término, y por eso la herramienta marca la semana 37 como el comienzo del término temprano.

Estos hitos son marcas en un calendario, y no promesas de lo que ocurrirá ese día. Los calendarios de control cambian entre países y centros, así que sigue las citas que te dé tu matrona o tu médico.

## Por qué puede cambiar tu fecha de parto

La fecha probable de parto es el centro de un margen, y hay varias cosas que pueden moverla:

- Una ecografía de datación al principio del embarazo puede sugerir otra fecha, sobre todo si tus ciclos no duran 28 días.
- Puede que no recuerdes con exactitud el primer día de tu última regla.
- Con una fecundación in vitro, la fecha se calcula desde la transferencia del embrión, así que usa la que te dé tu clínica.
- Las ecografías posteriores miden el crecimiento y suelen servir para vigilar al bebé, no para cambiar la fecha.

Cuando tu equipo médico te dé una fecha, usa esa. La cuenta atrás solo es tan exacta como la fecha que introduces.

## Pocos bebés nacen justo en la fecha prevista

La mayoría de los bebés nacen en un margen de un par de semanas antes o después de la fecha estimada, y pocos llegan exactamente ese día. El embarazo se considera a término desde las 37 semanas, y el parto puede producirse con normalidad entre la semana 37 y la 42. Si la herramienta indica que has pasado la fecha, cuenta los días que han transcurrido. Habla con tu matrona o médico sobre cómo se llevará tu control después de las 40 semanas, porque las pautas varían.

## Volver a tu cuenta atrás

Mucha gente disfruta consultándola cada semana. Si marcas la casilla de recordar, la herramienta guarda en tu navegador solo dos datos: la fecha que introdujiste y si era la de tu última regla o la de parto. No guarda tu nombre, tu ubicación ni nada sobre tu salud. Cuando abras de nuevo la página, calculará en qué punto estás hoy.

Los navegadores guardan estos datos por separado en cada dispositivo y en cada navegador. Si usas otro móvil, otro navegador o una ventana privada, tendrás que volver a escribir la fecha. Si borras los datos del sitio, la fecha guardada desaparece. También puedes pulsar el botón de borrar tu fecha, que la elimina al instante. Como los datos se quedan en tu dispositivo, nosotros no podemos recuperarlos.

## Errores frecuentes

- Introducir el último día de la regla en lugar del primero.
- Introducir la fecha de la concepción, con lo que la herramienta cuenta dos semanas de menos. Usa el primer día de tu última regla, o tu fecha de parto.
- Tomar la fecha de parto como una cita y no como una estimación.
- Usar un ordenador compartido y dejar marcada la casilla de recordar. En un dispositivo compartido, desmárcala o pulsa el botón de borrar.
- Olvidar que la fecha de una ecografía puede sustituir a la de la última regla.

## Cuándo hablar con un profesional

Pide cita de control prenatal con una matrona o un médico en cuanto tengas una prueba de embarazo positiva, para que confirmen tus fechas. Busca ayuda urgente si tienes sangrado abundante, dolor intenso en el abdomen, pérdida repentina de líquido, dolor de cabeza fuerte con alteraciones de la vista, fiebre, o si notas que el bebé se mueve mucho menos de lo habitual. Una herramienta no puede valorar nada de esto, y hace falta un profesional.

## Límites de esta herramienta

La cuenta atrás usa la regla estándar de las 40 semanas. No confirma un embarazo, no comprueba el crecimiento del bebé ni detecta problemas. No puede conocer la fecha de una ecografía salvo que introduzcas esa fecha como tu fecha de parto. La información es general y no es un consejo médico.

## Tu privacidad

Por defecto, la fecha que escribes se queda en tu navegador mientras la página está abierta, y nunca se envía a nuestros servidores, ni se pone en la dirección de la página, ni se comparte con anunciantes. Si decides recordarla, la fecha se guarda en el almacenamiento local de tu navegador, solo en este dispositivo. Nosotros no la recibimos. Puedes eliminarla cuando quieras con el botón de borrar, o borrando los datos del sitio en tu navegador.`,
    },
  },
};
