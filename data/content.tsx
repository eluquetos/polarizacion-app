import React from 'react';
import type { Page } from '../types';
import FieldNote from '../components/FieldNote';
import StyledTable from '../components/StyledTable';

export const lessonContent: Page[] = [
  {
    title: '',
    content: (
      <>
        <h2 className="!text-3xl !font-semibold !text-brand-primary !mt-0">¿Qué es la Polarización?</h2>
        <p>Como especialistas de campo, medimos potenciales constantemente. Pero ¿qué significa realmente ese número? Este módulo se enfoca en que el potencial medido no es estático; es el resultado dinámico del combate que libramos contra la corrosión.</p>
        <h3><strong>1.1 Desglosando el Diagrama de Evans: El Campo de Batalla Electroquímico</strong></h3>
        <p>El Diagrama de Evans que se muestra en la Fig 1.15 es más que un simple gráfico; es un mapa de la corrosión y su mitigación. Vamos a analizarlo a fondo.</p>
        <div className="my-6 flex flex-col items-center">
            <img src="https://storage.googleapis.com/fme-app-dev-request-files/diagram-1.png" alt="Diagrama de Polarización (Evans)" className="bg-white p-2 rounded max-w-sm w-full" />
            <figcaption className="text-sm text-brand-text-muted mt-2">Figura 1.15 Diagrama de Polarización (Diagrama de Evans)</figcaption>
        </div>
      </>
    )
  },
  {
    title: '',
    content: (
        <>
            <h2 className="!text-3xl !font-semibold !text-brand-primary !mt-0">Curvas y Potencial</h2>
            <ul>
                <li>Curva Catódica (superior): Representa la reacción de reducción (generalmente de oxígeno en suelos neutros). Su pendiente nos indica cuán "fácil" es que la reacción ocurra.</li>
                <li>Curva Anódica (inferior): Representa la reacción de oxidación (el metal de la tubería perdiendo electrones y corroyéndose). Su pendiente indica la resistencia de la tubería a corroerse.</li>
            </ul>
            <h3><strong>El Potencial Mixto o de Corrosión (EM):</strong></h3>
            <ul>
                <li>Este es el potencial que medimos con un voltímetro en una tubería <strong>sin protección catódica</strong>.</li>
                <li>Concepto Clave: No es un potencial fundamental del metal, sino el <strong>punto de equilibrio</strong> donde la velocidad de oxidación (corrosión) es exactamente igual a la velocidad de reducción. En este punto, la corriente anódica total es igual a la corriente catódica total. La magnitud de esta corriente es la <strong>corriente de corrosión (ICORR)</strong>.</li>
            </ul>
        </>
    )
  },
  {
    title: '',
    content: (
        <>
            <h2 className="!text-3xl !font-semibold !text-brand-primary !mt-0">Objetivo de la Protección Catódica</h2>
            <ul>
                <li>Nuestro trabajo con la PC es inyectar una corriente externa (desde un rectificador o un ánodo galvánico) que fuerce el potencial de toda la superficie de la tubería a moverse hacia valores más negativos, siguiendo la curva de polarización catódica.</li>
                <li>El objetivo final es desplazar el potencial de la estructura a un valor tan negativo que incluso el punto más anódico (EOA) ya no pueda disolver metal. En ese momento, <strong>hemos eliminado por completo la curva anódica</strong>. Toda la superficie se ha convertido en un cátodo neto, y la corrosión se detiene.</li>
            </ul>
        </>
    )
  },
  {
    title: '',
    content: (
      <>
        <h2 className="!text-3xl !font-semibold !text-brand-primary !mt-0">Conectando con Criterios NACE</h2>
        <p>Los criterios de la NACE SP0169-2024, Sección 6.2, no son reglas arbitrarias. Son umbrales prácticos que indican que hemos logrado una polarización suficiente.</p>
        <h3><strong>Criterio de -850 mV (CSE) Polarizado:</strong></h3>
        <p>Base Técnica: Para el acero al carbono, un potencial polarizado de -850 mV vs CSE es termodinámicamente tan bajo que la reacción de oxidación (disolución del hierro) se vuelve energéticamente desfavorable. En esencia, hacemos que sea "más fácil" para la superficie del metal aceptar electrones para la reducción de oxígeno que ceder electrones para corroerse.</p>
      </>
    )
  },
  {
    title: '',
    content: (
      <>
        <p><strong>Criterio de Desplazamiento de 100 mV</strong></p>
        <ul>
            <li>Base Técnica: Este criterio mide directamente el cambio de potencial desde el estado nativo (sin PC) hasta el estado protegido. Un desplazamiento de 100 mV ha demostrado empíricamente ser suficiente para reducir significativamente la velocidad de corrosión en la mayoría de los casos.</li>
            <li>Aplicación Práctica: Es especialmente útil en entornos donde el potencial nativo del acero es inusualmente negativo (por ejemplo, en suelos anaeróbicos), donde alcanzar -850 mV podría requerir una corriente excesiva. Es la prueba más pura de que nuestro sistema de PC está <em>causando</em> un efecto protector.</li>
        </ul>
        <FieldNote>
            <p>En un proyecto en una zona industrial, teníamos una tubería con un potencial nativo de -780 mV vs CSE. El sistema de PC apenas lograba llevarla a -860 mV OFF. El cliente estaba preocupado por el escaso margen sobre los -850 mV. Sin embargo, al medir el desplazamiento de polarización, vimos que era de 80 mV, lo cual no cumplía el criterio de 100 mV. En lugar de simplemente aumentar la corriente, investigamos y encontramos un contacto accidental con una estructura de acero inoxidable. Al aislarla, el potencial nativo se fue a -650 mV y con la misma corriente alcanzamos -950 mV OFF, cumpliendo ambos criterios holgadamente. Entender la polarización nos llevó a la causa raíz en lugar de solo tratar el síntoma.</p>
        </FieldNote>
      </>
    )
  },
  {
    title: '',
    content: (
        <>
            <h2 className="!text-3xl !font-semibold !text-brand-primary !mt-0">Tipos de Polarización</h2>
            <p>Saber si la polarización es por activación o por concentración es como saber si un motor no arranca por falta de chispa o por falta de combustible. Es esencial para el diagnóstico.</p>
            <h3><strong>2.1 Tabla Comparativa para el Técnico de Campo</strong></h3>
            <StyledTable 
                headers={['Característica', 'Polarización por Activación', 'Polarización por Concentración']}
                rows={[
                    [<strong>Analogía</strong>, 'La "chispa" inicial. La energía necesaria para que la reacción comience.', 'Falta de "combustible" (reactivos) o exceso de "humo" (productos).'],
                    [<strong>Controla la Reacción</strong>, 'La velocidad de la transferencia de electrones en la superficie del metal.', 'La velocidad de difusión (movimiento) de iones hacia y desde la superficie.'],
                    [<strong>Cuándo Predomina</strong>, 'Al inicio de la aplicación de PC. En superficies muy limpias. En electrolitos con abundancia de reactivos (ej. agua muy aireada).', 'Después de un tiempo de aplicada la PC. En electrolitos estancados, de baja difusión (arcillas), o bajo revestimientos despegados.'],
                    [<strong>Comportamiento en Campo</strong>, 'Se requiere un aumento significativo de corriente para lograr un pequeño cambio en el potencial. La curva de potencial vs. corriente es relativamente plana.', 'Un pequeño aumento de corriente provoca un gran cambio en el potencial. La curva de potencial vs. corriente es muy pronunciada.'],
                    [<strong>Ejemplo Práctico</strong>, 'Proteger una rejilla de acero nueva en la toma de agua de mar. Hay tanto oxígeno que la limitación es la propia reacción.', 'Proteger una tubería en lodo anóxico. La falta de oxígeno limita la reacción casi de inmediato; se polariza muy rápido con poca corriente.'],
                ]}
            />
             <p><strong>2.2 Profundizando en la Polarización por Concentración: El Factor Clave en Campo</strong></p>
             <p>Para un técnico, el 90% de las variaciones inexplicables en las lecturas se deben a cambios en la polarización por concentración.</p>
        </>
    )
  },
   {
    title: '',
    content: (
      <>
        <p><strong>Rol del Oxígeno y Productos</strong></p>
        <p>En suelos y aguas con pH neutro, la reacción catódica principal es la reducción de oxígeno: O₂ + 2 H₂O + 4 e⁻ → 4OH⁻</p>
        <ul>
          <li>Suelos Arenosos y Bien Drenados: El oxígeno se difunde fácilmente. La polarización por concentración es baja. Se necesita <strong>más corriente</strong> para alcanzar el potencial de protección.</li>
          <li>Suelos Arcillosos y Compactos: El oxígeno se difunde con dificultad. La polarización por concentración es alta. Se necesita <strong>menos corriente</strong> para proteger. Esto explica por qué los requerimientos de corriente pueden variar drásticamente a lo largo de un mismo gasoducto.</li>
        </ul>

        <h3>El Efecto de los Productos de Reacción:</h3>
        <ul>
            <li>La reacción catódica produce iones hidroxilo (OH-), lo que <strong>aumenta el pH</strong> en la superficie de la tubería. Un pH muy alto puede dañar ciertos revestimientos (saponificación).</li>
            <li>En aguas duras o en el mar, estos iones OH⁻ reaccionan con los iones de Calcio Ca²⁺ y Magnesio Mg²⁺ presentes en el agua para formar depósitos calcáreos CaCO₃, Mg(OH)₂.</li>
            <li><strong>Importancia Práctica:</strong> Este depósito actúa como una barrera física, dificultando aún más la llegada de oxígeno. Esto aumenta la polarización por concentración y, con el tiempo, <strong>reduce la cantidad de corriente necesaria</strong> para mantener la protección. Es un fenómeno de "autoprotección asistida".</li>
        </ul>
        <FieldNote>
            <p>En una plataforma marina, el sistema de PC por corriente impresa se diseñó para una alta demanda de corriente. Durante el primer año, operaba casi al máximo. En la inspección del segundo año, los técnicos notaron que la corriente de salida había disminuido un 30%, pero los potenciales seguían siendo excelentes. No era una falla. Era la formación de un depósito calcáreo denso en el acero, que estaba actuando como un revestimiento natural, aumentando la polarización por concentración y reduciendo la necesidad de corriente. Entender esto evitó un 'ajuste' innecesario que habría sobreprotegido la estructura.</p>
        </FieldNote>
      </>
    )
  },
   {
    title: '',
    content: (
      <>
        <h2 className="!text-3xl !font-semibold !text-brand-primary !mt-0">Análisis de Curvas de Polarización</h2>
        <p>El gráfico de la Figura 1.16 es uno de los más completos y reveladores desde el punto de vista técnico. Es una "hoja de ruta" de lo que le sucede electroquímicamente a una superficie de acero a medida que aplicamos niveles crecientes de protección catódica en diferentes condiciones.</p>
        <div className="my-6 flex flex-col items-center">
            <img src="https://storage.googleapis.com/fme-app-dev-request-files/diagram-2.png" alt="Curvas de Polarización en Soluciones Aereadas y Desaireadas" className="bg-white p-2 rounded max-w-lg w-full" />
            <figcaption className="text-sm text-brand-text-muted mt-2">Figura 1.16 Curvas de Polarización</figcaption>
        </div>
      </>
    )
  },
  {
    title: '',
    content: (
      <>
        <p><strong>Curva Superior (con Oxígeno)</strong></p>
        <p>Esta es la que representa la mayoría de las condiciones de campo. Podemos dividirla en tres etapas claras:</p>
        <ul>
            <li>Etapa 1: Reducción de Oxígeno (Control por Activación): A bajas densidades de corriente, hay mucho oxígeno disponible en la superficie del metal. La velocidad de la reacción no está limitada por el suministro de oxígeno, sino por la energía necesaria para que la reacción ocorra.</li>
            <li>Etapa 2: Reducción de Oxígeno (Control por Concentración): A medida que aumentamos la corriente, la reacción se vuelve tan rápida que consume el oxígeno más rápido de lo que puede ser reabastecido. La reacción ahora está "hambrienta" de oxígeno. Este es el punto de <strong>polarización por concentración</strong>. Observe el "acantilado" o la caída vertical en la curva.</li>
            <li>Etapa 3: Electrólisis del Agua (Control por Activación): Una vez que la reacción de oxígeno está limitada, si seguimos forzando el potencial a valores más negativos, se activa una nueva reacción: la electrólisis del agua para formar gas hidrógeno (2H₂O+2e⁻→H₂+2OH⁻).</li>
        </ul>
      </>
    )
  },
   {
    title: '',
    content: (
      <>
        <p><strong>Curva Inferior (sin Oxígeno)</strong></p>
        <ul>
          <li>En un ambiente sin oxígeno, la reacción de reducción de oxígeno no puede ocurrir. La única reacción catódica posible desde el principio es la <strong>evolución de hidrógeno</strong> a partir del agua.</li>
          <li>Como el agua es abundante, esta reacción está bajo <strong>control por activación</strong> en todo su rango. La curva es relativamente suave y no presenta el "acantilado" característico de la limitación por oxígeno.</li>
        </ul>
        <p><strong>Comentarios y Consecuencias Prácticas</strong></p>
         <ul>
            <li>El "Plató" de los -850 mV: El criterio de -850 mV (polarizado) no es una coincidencia. Se encuentra justo al inicio de la zona de control por concentración, el "acantilado".</li>
            <li>Suelos Aireados (curva superior): Requieren una densidad de corriente relativamente alta para alcanzar -850 mV.</li>
            <li>Suelos anóxicos/arcillosos (curva inferior): Sin oxígeno, se necesita <strong>menos corriente</strong> para alcanzar un potencial polarizado muy negativo.</li>
            <li>El Límite de la Sobreprotección: A potenciales más negativos que -1.1 V vs CSE, la reacción dominante es la producción de gas hidrógeno, lo que puede causar <strong>Daño al Revestimiento</strong> y <strong>Fragilización por Hidrógeno</strong>.</li>
        </ul>
      </>
    )
  },
  {
    title: '',
    content: (
      <>
        <h2 className="!text-3xl !font-semibold !text-brand-primary !mt-0">La Caída de Voltaje (IR Drop)</h2>
        <p>Recuerden, el voltímetro no miente, pero puede ser engañado por la caída de IR. Nuestro trabajo es medir el potencial verdadero, no el artefacto creado por la corriente de prueba.</p>
        <h3><strong>3.1 Los Componentes de la "R" en la Caída IR</strong></h3>
        <p>Cuando hablamos de la resistencia (R) en la fórmula EIR=I×R, no es un solo valor. Es la suma de varias resistencias:</p>
        <ol>
            <li>Resistencia del Electrolito: La principal contribuyente. Depende de la resistividad del suelo/agua.</li>
            <li>Resistencia del Revestimiento: La corriente debe pasar a través de los poros o defectos. Un buen revestimiento tiene una resistencia altísima.</li>
            <li>Resistencia de Contacto: La resistencia entre la punta del electrodo de referencia y el suelo.</li>
        </ol>
      </>
    )
  },
   {
    title: '',
    content: (
      <>
        <p><strong>Medición "Instant-Off"</strong></p>
        <p>La curva de decaimiento de potencial que se observa en un osciloscopio o data-logger al interrumpir la corriente es la "radiografía" de nuestro sistema.</p>
        <div className="my-6 flex flex-col items-center">
            <img src="https://storage.googleapis.com/fme-app-dev-request-files/diagram-3.png" alt="Curva de Decaimiento de Potencial" className="bg-white p-2 rounded max-w-lg w-full" />
            <figcaption className="text-sm text-brand-text-muted mt-2">Anatomía de la Curva de Decaimiento</figcaption>
        </div>
        <ol>
            <li>Potencial "ON": Es la lectura estable con la corriente de PC aplicada. Incluye el potencial polarizado + toda la caída de IR.</li>
            <li>La Caída Instantánea (IR Drop): En el instante exacto en que la corriente se interrumpe (I=0), la componente I×R desaparece. Este es el salto vertical.</li>
            <li>El "Spike" (Pico Inductivo/Capacitivo): Inmediatamente después del corte, a menudo hay un breve pico o "rebote". <strong>¡Medir en este punto es un error!</strong></li>
            <li>Potencial "Instant-Off" (Potencial Polarizado): Es la lectura que se toma inmediatamente después de que el "spike" se ha disipado. Este es el valor que comparamos con los criterios de NACE.</li>
            <li>Decaimiento de la Polarización: La lenta caída del potencial desde el valor "Instant-Off" de regreso hacia el potencial nativo.</li>
        </ol>
      </>
    )
  },
  {
    title: '',
    content: (
      <>
        <p><strong>Desafíos de Medición</strong></p>
        <h4><strong>Fuentes de Corriente No Interrumpibles:</strong></h4>
        <ul>
            <li>Ánodos Galvánicos: Si hay ánodos de magnesio o zinc conectados directamente a la tubería, seguirán drenando corriente durante el ciclo "OFF" del rectificador.</li>
            <li>Corrientes Vagabundas/Telúricas: Estas corrientes externas no se interrumpen con nuestro sistema, y su caída IR se superpone a nuestras mediciones.</li>
        </ul>
        <h4>El Uso de Cupones de PC:</h4>
        <p>Un cupón es una pequeña pieza del mismo metal que la tubería, enterrada cerca y conectada a ella. Para medir el potencial polarizado, simplemente desconectamos el cupón de la tubería y medimos su potencial. Como la caída de IR es mínima, nos da una excelente indicación del nivel de polarización.</p>
        <FieldNote>
            <p>"Teníamos un caso de una tubería que cruzaba por debajo de una línea de alta tensión. Las lecturas 'OFF' eran erráticas y muy negativas. Usando un osciloscopio, vimos un 'spike' masivo de más de 500 milisegundos. El data-logger del técnico estaba midiendo en medio de ese pico. Ajustamos el tiempo de lectura 'OFF' del equipo para medir después de 1 segundo del corte, y los potenciales se normalizaron a valores lógicos. Sin entender la anatomía de la curva de decaimiento, habríamos aceptado datos completamente falsos."</p>
        </FieldNote>
      </>
    )
  },
  {
    title: '',
    content: (
      <>
        <h2 className="!text-3xl !font-semibold !text-brand-primary !mt-0">Factores que Afectan la Polarización</h2>
        <p>Entender estos factores es lo que permite a un técnico predecir el comportamiento de un sistema y diagnosticar lecturas "extrañas". Es la clave para pasar de la recolección de datos a la interpretación experta.</p>
        <h3><strong>4.1 Temperatura</strong></h3>
        <ul>
            <li>Principio: Un aumento en la temperatura acelera las reacciones químicas. Esto <strong>disminuye la polarización</strong> y, por lo tanto, aumenta la corriente de corrosión.</li>
            <li>Visualización: A una temperatura mayor (T3), las curvas se "aplanan". El punto de intersección se desplaza hacia la derecha, lo que significa una <strong>mayor corriente de corrosión (I@T3)</strong>.</li>
        </ul>
        <div className="my-6 flex flex-col items-center">
            <img src="https://storage.googleapis.com/fme-app-dev-request-files/diagram-4.png" alt="Efecto de la Temperatura en la Polarización" className="bg-white p-2 rounded max-w-sm w-full" />
            <figcaption className="text-sm text-brand-text-muted mt-2">Figura 1.17 Efecto de la Temperatura</figcaption>
        </div>
      </>
    )
  },
  {
    title: '',
    content: (
      <>
        <h2 className="!text-3xl !font-semibold !text-brand-primary !mt-0">Temperatura: Implicaciones</h2>
        <ul>
            <li>"La Protección Catódica Trabaja Más en Verano": El calor "ayuda" a la corrosión y "lucha" contra nuestra polarización, por lo que el rectificador debe compensar con más amperaje.</li>
            <li>Variaciones Diarias: El aumento de la temperatura del suelo durante el día causa una despolarización, resultando en una lectura de potencial menos negativa.</li>
            <li>Tuberías Calientes = Puntos Críticos: Zonas operativamente calientes, como las descargas de estaciones de compresión, tendrán una tendencia a la corrosión mucho mayor y requerirán una densidad de corriente de protección significativamente más alta.</li>
        </ul>
        <p>En Resumen: "Todo lo que acelera la vida, acelera la corrosión". La temperatura es uno de los aceleradores más potentes.</p>
      </>
    )
  },
  {
    title: '',
    content: (
      <>
        <h2 className="!text-3xl !font-semibold !text-brand-primary !mt-0">Movimiento del Electrolito</h2>
        <ul>
            <li><strong>Principio:</strong> El movimiento del electrolito (agua, lodo) sobre la superficie del metal <strong>disminuye la polarización por concentración</strong>.</li>
            <li>Base Conceptual: El movimiento barre los productos de la reacción y repone constantemente los reactivos (oxígeno).</li>
            <li>Visualización: Una mayor velocidad (V3) "aplana" las curvas de polarización, resultando en una <strong>mayor corriente de corrosión (I@V3)</strong>.</li>
        </ul>
        <div className="my-6 flex flex-col items-center">
            <img src="https://storage.googleapis.com/fme-app-dev-request-files/diagram-5.png" alt="Efecto del Movimiento del Electrolito" className="bg-white p-2 rounded max-w-sm w-full" />
            <figcaption className="text-sm text-brand-text-muted mt-2">Figura 1.18 Efecto del Movimiento</figcaption>
        </div>
      </>
    )
  },
  {
    title: '',
    content: (
        <>
            <p><strong>Movimiento: Implicaciones</strong></p>
            <ul>
                <li>Cruces de Ríos vs. Pantanos: Una tubería en un río de corriente rápida necesitará mucha más corriente que una tubería en un pantano de agua estancada.</li>
                <li>Zonas de Marea: Las tuberías en estuarios o zonas intermareales experimentarán una demanda de corriente fluctuante a medida que la marea sube y baja.</li>
                <li>Entorno Marino: Las estructuras en la zona de rompiente de las olas (splash zone) sufren una despolarización extrema y requieren las densidades de corriente de protección más altas.</li>
            </ul>
             <p>En Resumen: El movimiento es un poderoso agente despolarizante. Para un técnico de campo, entender este gráfico significa poder predecir que las áreas de alto flujo o agitación serán siempre puntos de alta demanda de corriente.</p>
        </>
    )
  },
  {
    title: '',
    content: (
        <>
            <h2 className="!text-3xl !font-semibold !text-brand-primary !mt-0">Concentración de Reactivos (Oxígeno)</h2>
            <ul>
                <li><strong>Principio (Oxígeno):</strong> Una mayor concentración de oxígeno disminuye la polarización catódica.</li>
                <li>Visualización: Con más oxígeno (O3), la curva catódica se desplaza hacia arriba y se aplana, lo que resulta en una <strong>corriente de corrosión (I@O3) mucho mayor</strong>.</li>
            </ul>
            <div className="my-6 flex flex-col items-center">
                <img src="https://storage.googleapis.com/fme-app-dev-request-files/diagram-6.png" alt="Efecto de la Concentración de Oxígeno" className="bg-white p-2 rounded max-w-sm w-full" />
                <figcaption className="text-sm text-brand-text-muted mt-2">Figura 1.20 Efecto de la Concentración de Oxígeno</figcaption>
            </div>
             <h3>Implicaciones en Campo:</h3>
            <ul>
                <li>Diferencia entre Suelos: Es la razón principal por la que los suelos bien aireados (arenas, gravas) son más corrosivos y requieren más corriente que los suelos poco aireados (arcillas pesadas y saturadas).</li>
                <li>La Interfaz Tierra-Aire (El Punto Más Crítico): La zona donde una tubería entra o sale del suelo es un punto de corrosión tan severo por su acceso casi ilimitado a oxígeno.</li>
            </ul>
        </>
    )
  },
  {
    title: '',
    content: (
        <>
            <h2 className="!text-3xl !font-semibold !text-brand-primary !mt-0">Concentración de Reactivos (pH)</h2>
            <p>Un pH más bajo (mayor concentración de iones H+) disminuye la polarización catódica.</p>
            <div className="my-6 flex flex-col items-center">
                <img src="https://storage.googleapis.com/fme-app-dev-request-files/diagram-7.png" alt="Efecto del pH en la Polarización" className="bg-white p-2 rounded max-w-sm w-full" />
                <figcaption className="text-sm text-brand-text-muted mt-2">Figura 1.21 Efecto del pH</figcaption>
            </div>
            <h3>Implicaciones en Campo:</h3>
            <ul>
                <li>Suelos Ácidos (pH {'<'} 5) son muy agresivos y requieren altas densidades de corriente.</li>
                <li>El Efecto Beneficioso de la Propia PC: La PC produce iones hidroxilo (OH-), lo que <strong>aumenta el pH</strong> en la interfaz, ayudando a la polarización y creando un entorno pasivante.</li>
                <li>Corrosión Influenciada por Microorganismos (MIC): Bacterias pueden producir ácidos, reduciendo drásticamente el pH localmente y creando un microambiente extremadamente corrosivo.</li>
            </ul>
        </>
    )
  },
  {
    title: '',
    content: (
        <>
            <h2 className="!text-3xl !font-semibold !text-brand-primary !mt-0">Área y Resistividad</h2>
            <ul>
                <li><strong>Principio:</strong> La polarización es una función de la densidad de corriente (A/m²), no solo de la corriente total.</li>
                <li>El Peligro del "Ánodo Pequeño/Cátodo Grande": Sin PC, un pequeño defecto en un revestimiento (ánodo pequeño) es extremadamente peligroso. El resto de la tubería actúa como un cátodo enorme, enfocando toda la corriente de corrosión en el pequeño defecto, causando una <strong>penetración por picadura (pitting) muy rápida</strong>.</li>
            </ul>
            
            <h3><strong>4.5 Resistividad del Electrolito</strong></h3>
            <ul>
                <li>Principio: La resistividad afecta la capacidad del circuito para conducir corriente. Una alta resistividad aumenta la resistencia total del circuito de PC.</li>
                <li>Caída de IR: En suelos de alta resistividad, la componente "R" en la caída de IR es muy grande, lo que hace que la diferencia entre los potenciales "ON" y "OFF" sea enorme y la medición "OFF" sea absolutamente crítica.</li>
            </ul>
            <FieldNote>
                <p>"Un error común es asumir que una tubería es homogénea. En un tramo de 5 km, pasé de una arcilla salina de 500 ohm-cm a una cresta rocosa de 100,000 ohm-cm. La zona rocosa estaba completamente desprotegida (-550 mV OFF), mientras que las zonas de arcilla estaban sobreprotegidas (-1,400 mV OFF). La resistividad dictaba todo el comportamiento del sistema. Esto demuestra que entender y medir los factores ambientales es tan importante como medir los potenciales."</p>
            </FieldNote>
        </>
    )
  }
];