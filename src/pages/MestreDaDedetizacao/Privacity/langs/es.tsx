const LINK_ADS = "https://policies.google.com/technologies/ads";
const LINK_GOOGLE = "https://policies.google.com/privacy";
const LINK_FIREBASE = "https://firebase.google.com/support/privacy";

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function Policy() {
  return (
    <>
      <h1>POLÍTICA DE PRIVACIDAD — Mestre da Dedetização (Maestro del Control de Plagas)</h1>

      <p>
        <strong>Última actualización:</strong> 2 de diciembre de 2026
      </p>

      <p>
        Mestre da Dedetização («app», paquete com.jfcoder.mestredadedetizacao)
        es desarrollada por JF Coder y ayuda a quienes prestan servicios de
        control de plagas y limpieza de depósitos de agua a programar los
        servicios, registrar lo que se hizo y emitir el comprobante de
        ejecución numerado, firmado por el cliente en la pantalla. La app
        funciona sin cuenta, sin registro y sin servidor propio. Esta política
        explica qué datos usa la app y cómo.
      </p>

      <p>Al usar la aplicación, aceptas esta política.</p>

      <h2>1. Datos que registras</h2>
      <p>
        Clientes (nombre, teléfono, dirección y observaciones), lugares
        atendidos y depósitos de agua, servicios programados y ejecutados,
        plagas, productos aplicados (nombre, principio activo, registro,
        antídoto y cantidad), garantías, comprobantes y certificados numerados,
        recibos, pagos, las fotos del servicio, las <strong>firmas</strong> del
        cliente y del responsable técnico y los datos profesionales de tu
        empresa (razón social, licencias, registro del técnico, teléfono del
        centro de toxicología y clave de pago) quedan{" "}
        <strong>almacenados solo en tu dispositivo</strong>. El desarrollador no
        recibe estos datos, no los envía a ningún servidor y no tiene forma de
        acceder a ellos.
      </p>
      <p>
        Las fotos y las firmas pueden mostrar el lugar o identificar al
        cliente. Tú decides qué datos y fotos de clientes registrar y eres
        responsable de tratarlos conforme a la ley (como el GDPR o la LGPD de
        Brasil), por ejemplo, informando a tus clientes de que guardas esos
        datos. Los comprobantes emitidos no se pueden editar en la app (para
        corregir, emites uno nuevo) y, si tu actividad exige conservar los
        registros durante un plazo, la copia de seguridad y la custodia corren
        por tu cuenta. Puedes borrarlos en cualquier momento eliminando los
        registros en la app, borrando los datos de la app en los ajustes de
        Android o desinstalándola.
      </p>

      <h2>2. PDF, copia de seguridad, WhatsApp y mapas</h2>
      <p>
        Cuando generas un comprobante, un certificado o un recibo en{" "}
        <strong>PDF</strong> (que pueden incluir las fotos y la firma), envías
        un aviso de garantía o exportas una <strong>copia de seguridad</strong>,
        la app crea el archivo o el texto y abre la pantalla de compartir de
        Android. El destino (WhatsApp, correo, Google Drive, etc.) lo eliges tú
        y se rige por la política de privacidad de ese servicio. El
        desarrollador no tiene acceso al contenido.
      </p>
      <p>
        El archivo de copia de seguridad <strong>no está cifrado</strong> y
        contiene todos tus datos, incluidos los de tus clientes. Guárdalo en un
        lugar seguro y bórralo cuando ya no lo necesites.
      </p>
      <p>
        Los botones de WhatsApp, llamada y mapa solo abren la aplicación que
        elijas con el mensaje o la dirección ya rellenados. El envío lo hace esa
        aplicación; la app no envía mensajes por su cuenta. El código Pix
        «copia y pega» (un medio de pago brasileño) se genera en el dispositivo
        a partir de la clave que registraste y la app no lo envía a nadie.
      </p>

      <h2>3. Fotos, archivos y permisos</h2>
      <p>
        Las fotos de los servicios las eliges tú desde la cámara o la galería,
        mediante el selector del sistema, y se copian a la carpeta de la app. La
        app no pide acceso general a tus fotos ni a tu ubicación. El acceso a
        internet se usa para anuncios, compras, comprobación de actualizaciones
        y para el envío de datos de uso y de fallos descrito en la sección 5.
      </p>

      <h2>4. Anuncios (Google AdMob)</h2>
      <p>
        En el plan gratuito, la app muestra anuncios de Google AdMob. Para ello,
        Google puede recopilar y usar información del dispositivo, como:
      </p>
      <ul>
        <li>Identificador de publicidad;</li>
        <li>Dirección IP aproximada;</li>
        <li>Modelo del dispositivo e información técnica;</li>
        <li>Interacciones con los anuncios.</li>
      </ul>
      <p>
        Esta información se usa para mostrar y medir anuncios y para prevenir
        fraudes. Esta recopilación la realiza Google, no la app. Los datos de
        tus clientes <strong>nunca</strong> se envían a Google desde la app.
      </p>

      <h3>4.1 Consentimiento</h3>
      <p>
        Cuando la ley lo exige (como en el Espacio Económico Europeo, el Reino
        Unido y bajo la LGPD de Brasil), la app pide tu consentimiento antes de
        mostrar anuncios. Sin consentimiento, la app solicita solo anuncios no
        personalizados. Puedes revisar esta elección en{" "}
        <strong>Más → Privacidad</strong> (cuando esté disponible) y restablecer
        o desactivar el identificador de publicidad en los ajustes de Android.
      </p>
      <p>
        Más información: <Ext href={LINK_ADS}>{LINK_ADS}</Ext>
      </p>

      <h2>5. Datos de uso y de fallos (Firebase)</h2>
      <p>
        Para corregir errores y entender dónde tienen dificultades los
        usuarios, la app puede usar <strong>Firebase Analytics</strong> y{" "}
        <strong>Firebase Crashlytics</strong>, servicios de Google. Pueden
        recibir:
      </p>
      <ul>
        <li>
          Eventos de uso de la app, como «registro completado», «comprobante
          emitido» o «pantalla del plan Pro vista», sin ningún texto escrito;
        </li>
        <li>
          Informes de fallos (qué estaba haciendo la app cuando se cerró), con
          la versión de la app y el modelo y la versión del sistema del
          dispositivo;
        </li>
        <li>
          Un identificador de instalación de Firebase y el país aproximado del
          dispositivo.
        </li>
      </ul>
      <p>
        Estos datos <strong>no incluyen</strong> nombres, teléfonos, correos
        electrónicos, direcciones, fotos, importes ni ningún dato de tus
        clientes.
      </p>
      <p>
        <strong>Unión Europea, Espacio Económico Europeo, Reino Unido y
        Suiza:</strong> la app solo envía estos datos después de preguntarte y
        de que aceptes. <strong>En los demás países:</strong> el envío está
        activado de forma predeterminada y puedes desactivarlo en cualquier
        momento en <strong>Más → Privacidad</strong>. Rechazarlo o desactivarlo
        no quita ninguna función de la app. Más información:{" "}
        <Ext href={LINK_FIREBASE}>{LINK_FIREBASE}</Ext>
      </p>

      <h2>6. Plan Pro (Google Play)</h2>
      <p>
        La app ofrece el plan Pro, mediante suscripción mensual o anual con
        renovación automática, que elimina los anuncios y desbloquea funciones
        adicionales (como más clientes, la ausencia de marca de agua en los PDF
        y los avisos de garantía y de próxima limpieza). La suscripción y el
        cobro los gestiona íntegramente <strong>Google Play</strong>. La app no
        recibe ni almacena tus datos de pago (como la tarjeta). Puedes cancelar
        en cualquier momento en Google Play › Pagos y suscripciones.
      </p>
      <p>
        Para saber si el Pro está activo, la app consulta a Google Play y guarda
        en tu dispositivo únicamente qué plan tienes y la fecha de la última
        confirmación de la tienda, para funcionar sin internet. Nada de esto se
        envía a servidores del desarrollador. Más información en la{" "}
        <Ext href={LINK_GOOGLE}>Política de Privacidad de Google</Ext>.
      </p>
      <p>
        En el plan Pro no hay anuncios ni el intercambio de datos descrito en la
        sección 4.
      </p>

      <h2>7. Notificaciones y actualizaciones</h2>
      <p>
        Los avisos de garantía y de próxima limpieza (plan Pro) son
        notificaciones <strong>locales</strong>, programadas en el propio
        dispositivo; no se envía ningún dato para ello. La app solo pide el
        permiso de notificaciones cuando activas esta función, y puedes
        desactivarla en la app o en los ajustes de Android. La app también
        pregunta a Google Play si hay una versión nueva para facilitar la
        actualización; esto lo hace Google Play y el desarrollador no recibe
        ningún dato de esa comprobación.
      </p>

      <h2>8. Cuánto tiempo conservamos los datos</h2>
      <p>
        Los datos de la app permanecen en tu dispositivo hasta que los borres.
        Los datos de Firebase siguen los plazos estándar de retención de Google.
      </p>

      <h2>9. Menores</h2>
      <p>
        La app está dirigida a profesionales adultos y no está destinada a
        menores de 18 años. La app no recopila datos directamente de menores.
      </p>

      <h2>10. Tus derechos (LGPD y GDPR)</h2>
      <p>
        Como los datos de la app están en tu dispositivo, tienes control total
        sobre ellos: puedes editarlos, eliminarlos o hacer una copia de
        seguridad en cualquier momento. Para solicitar acceso, corrección o
        eliminación de los datos de uso y de fallos asociados a la instalación
        de tu dispositivo, escribe al correo indicado abajo. Bajo la LGPD, el
        GDPR y leyes similares también puedes oponerte al tratamiento y pedir
        información sobre él. Para los datos tratados por Google (anuncios,
        Firebase), usa los ajustes de tu cuenta de Google y desactiva la
        recopilación en Más → Privacidad.
      </p>

      <h2>11. Seguridad</h2>
      <p>
        La app no tiene cuenta ni contraseña propia. Para proteger los datos de
        tus clientes, usa bloqueo de pantalla en el dispositivo, mantén Android
        actualizado y cuida los archivos de copia de seguridad y los PDF que
        generes.
      </p>

      <h2>12. Cambios en esta política</h2>
      <p>
        Esta política puede actualizarse. La fecha de la parte superior indica
        la versión más reciente y, si el cambio es relevante, te avisaremos en
        la app.
      </p>

      <h2>13. Contacto</h2>
      <p>
        Para dudas relacionadas con la privacidad, escribe a
        <strong> contato@jfcoder.com</strong>.
      </p>
    </>
  );
}
