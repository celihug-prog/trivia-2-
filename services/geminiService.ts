
import { GoogleGenAI, Type } from "@google/genai";
import { Category, Question } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const REFERENCE_TEXT = `
Esta es una declaración contra Damasco: “¡Miren! Damasco dejará de ser una ciudad y se convertirá en un montón de ruinas. Las ciudades de Aroer serán abandonadas; se convertirán en lugares donde los rebaños se echarán sin que nadie los asuste. Las ciudades fortificadas desaparecerán de Efraín, y el reino desaparecerá de Damasco; y los que queden de Siria serán como la gloria de los israelitas”, afirma Jehová de los ejércitos.
“Ese día la gloria de Jacob disminuirá y su cuerpo saludable enflaquecerá. Será como cuando el cosechador recoge el cereal que está en pie y con su brazo cosecha las espigas, como cuando alguien hace la rebusca de cereal en el valle de Refaím. Solo quedarán algunas sobras, como cuando se varea el olivo, que solo quedan dos o tres aceitunas maduras en la rama más alta, solo cuatro o cinco en sus ramas productivas”, afirma Jehová, el Dios de Israel.
Ese día el hombre dirigirá la vista a su Creador, y sus ojos mirarán hacia el Santo de Israel. No dirigirá la vista a los altares, que son obra de sus manos; y no mirará hacia lo que ha hecho con sus dedos: ni a los postes sagrados ni a los altares de incienso.
Ese día sus ciudades fortificadas quedarán como un lugar abandonado en el bosque, como una rama abandonada delante de los israelitas; será un lugar desolado. Porque te has olvidado del Dios de tu salvación; no te has acordado de la Roca de tu fortaleza. Por eso siembras bellas plantaciones y entre ellas tú plantas el brote de un extraño.
De día le pones una cerca a tu plantación con mucho cuidado, en la mañana haces que brote tu semilla, pero la cosecha desaparecerá en el día de la enfermedad y del dolor incurable.
¡Escuchen! ¡Hay muchos pueblos en conmoción! Están tan agitados como los mares. ¡Las naciones están alborotadas! Suenan como el rugido de poderosas aguas. Las naciones sonarán como el rugido de muchas aguas. Él las reprenderá, y ellas huirán lejos, perseguidas como la paja de las montañas ante el viento, como un cardo seco ante un ventarrón. Al atardecer hay terror. Antes de la mañana, ellos ya han dejado de existir. Eso es lo que van a recibir quienes nos despojan y es lo que les toca a quienes nos saquean.
¡Ay de la tierra donde zumban las alas de insectos, en la región de los ríos de Etiopía! Esta envía mensajeros por mar, en barcos de papiro por las aguas, y dice: “Vayan, veloces mensajeros, a una nación de gente alta y de piel tersa, a un pueblo temido en todas partes, a una nación fuerte y conquistadora, de una tierra erosionada por ríos”.
Todos ustedes, los habitantes de la tierra y los que viven en ella, aquello que vean será como una señal que se pone sobre las montañas, y oirán un sonido como el del toque de un cuerno. Porque esto es lo que me dijo Jehová: “Permaneceré tranquilo y miraré hacia mi lugar establecido, como el calor radiante junto con la luz del sol, como la nube de rocío en el calor de la cosecha. Porque antes de la cosecha, cuando haya terminado la floración y las uvas estén madurando, los brotes se cortarán con podaderas y los zarcillos serán podados y quitados.
Todos ellos se dejarán para las aves rapaces de las montañas y para los animales de la tierra. Las aves rapaces se pasarán el verano alimentándose de ellos, y todos los animales de la tierra se pasarán la temporada de la cosecha alimentándose de ellos.
En ese tiempo, a Jehová de los ejércitos se le traerá un regalo de parte de una nación de gente alta y de piel tersa, de un pueblo temido en todas partes, de una nación fuerte y conquistadora, de una tierra erosionada por ríos, al lugar que lleva el nombre de Jehová de los ejércitos, al monte Sion.
Esta es una declaración contra Egipto: ¡Miren! Jehová va montado en una nube veloz y entra en Egipto. Los dioses inútiles de Egipto temblarán ante él, y el corazón de Egipto se derretirá en su interior. “Haré que egipcios se vuelvan contra egipcios, y pelearán unos contra otros, cada uno contra su hermano y su vecino, ciudad contra ciudad, reino contra reino. Y el espíritu de Egipto quedará desconcertado en su interior, y yo trastornaré sus planes. Ellos acudirán a los dioses inútiles, a los encantadores, a los médiums y a los adivinos.
Entregaré a Egipto en manos de un amo cruel, y un rey despiadado los gobernará”, afirma el Señor verdadero, Jehová de los ejércitos. El agua del mar se secará, y el río se consumirá y quedará seco. Y los ríos apestarán; los canales del Nilo de Egipto se irán agotando y se secarán. Las cañas y los juncos se pudrirán. Se secarán las plantas a la orilla del río Nilo, junto a su desembocadura, y todas las tierras sembradas a lo largo del Nilo. Todo se lo llevará el viento y dejará de existir.
Los pescadores estarán de duelo, los que echan anzuelos en el Nilo se lamentarán, y los que extienden sus redes en el agua serán cada vez menos. Los que trabajan el lino peinado y los que producen tela blanca en los telares serán avergonzados. Sus tejedores se sentirán aplastados; todos los trabajadores a sueldo estarán desconsolados.
Los príncipes de Zoan son unos tontos. Los consejeros más sabios del faraón dan consejos irrazonables. ¿Cómo pueden ustedes decirle al faraón “Yo soy descendiente de sabios, descendiente de antiguos reyes”? Entonces, ¿dónde están tus sabios? Que ellos te digan lo que Jehová de los ejércitos ha decidido acerca de Egipto, si es que lo saben. Los príncipes de Zoan se han portado como unos tontos; los príncipes de Nof han sido engañados; Egipto ha sido descarriada por los jefes de sus tribus.
Jehová ha derramado sobre ella un espíritu de confusión; y ellos han hecho que Egipto se descarríe en todo lo que hace, como un borracho que se tambalea sobre su vómito. Y Egipto no tendrá nada que hacer, ni la cabeza ni la cola, ni el brote ni el junco. Ese día, los egipcios se volverán como mujeres; temblarán y estarán aterrorizados por la mano amenazante que Jehová de los ejércitos levantará contra ellos.
Y la tierra de Judá le causará terror a Egipto. Sentirán miedo con solo oír hablar de ella, debido a la decisión que Jehová de los ejércitos ha tomado contra ellos. Ese día, habrá cinco ciudades en la tierra de Egipto que hablen el idioma de Canaán y que le juren lealtad a Jehová de los ejércitos. Una de las ciudades se llamará La Ciudad de Demolición.
Ese día, habrá un altar para Jehová en medio de la tierra de Egipto y una columna para Jehová en su frontera. Servirá como señal y testimonio para Jehová de los ejércitos en la tierra de Egipto; porque le suplicarán a Jehová a causa de los opresores, y él les enviará un salvador, un gran salvador, que los salvará. Y Jehová será conocido por los egipcios; los egipcios conocerán a Jehová ese día y ofrecerán sacrificios y regalos, y le harán un voto a Jehová y lo cumplirán. Jehová golpeará a Egipto, lo golpeará y lo curará; ellos volverán a Jehová, y él responderá a sus súplicas y los curará.
Ese día, habrá un camino de Egipto a Asiria. Entonces Asiria entrará en Egipto, y Egipto en Asiria. Y Egipto servirá a Dios junto con Asiria. Ese día, Israel será el tercero junto con Egipto y con Asiria, una bendición en medio de la tierra, porque Jehová de los ejércitos lo habrá bendecido diciendo: “Bendito sea mi pueblo, Egipto, y la obra de mis manos, Asiria, y mi herencia, Israel”.
El año en que el rey Sargón de Asiria envió al tartán a Asdod, este luchó contra Asdod y la conquistó. Por aquel entonces, Jehová habló mediante Isaías hijo de Amoz y dijo: “Ve, quítate la tela de saco de la cintura y las sandalias de los pies”. Y él lo hizo así; anduvo desnudo y descalzo. Jehová entonces dijo: “Tal como mi siervo Isaías ha andado desnudo y descalzo por tres años como señal y presagio contra Egipto y Etiopía, así el rey de Asiria se llevará a los cautivos de Egipto y a los desterrados de Etiopía —tanto jóvenes como viejos— desnudos y descalzos y con las nalgas al aire, para vergüenza de Egipto. Y estarán aterrados y se avergonzarán de Etiopía, su esperanza, y de Egipto, su orgullo. Ese día, los habitantes de esta tierra costera dirán: ‘¡Mira lo que le ha pasado a nuestra esperanza, a la que huimos en busca de ayuda para ser liberados del rey de Asiria! ¿Cómo vamos a escapar ahora?’”.
`;

export const generateQuestion = async (category: Category): Promise<Question> => {
  const model = 'gemini-3-flash-preview';
  
  const response = await ai.models.generateContent({
    model,
    contents: `Actúa como un experto en textos bíblicos. Tu tarea es generar una pregunta de trivial para el juego basada EXCLUSIVAMENTE en el siguiente texto de referencia (capítulos de Isaías).
    
    TEXTO DE REFERENCIA:
    ${REFERENCE_TEXT}
    
    INSTRUCCIONES:
    1. La pregunta debe estar relacionada con la categoría: ${category}.
    2. Si la categoría es GEOGRAFÍA, enfócate en lugares mencionados.
    3. Si es HISTORIA, enfócate en personajes, reyes o profecías cumplidas.
    4. Si es CIENCIA/NATURALEZA, enfócate en el Nilo, cultivos, animales o clima mencionados.
    5. Si es ARTE/LITERATURA, enfócate en las metáforas o descripciones poéticas del texto.
    6. Asegúrate de que la respuesta sea un dato real presente en el texto.
    7. Proporciona 4 opciones de respuesta donde solo una sea correcta.
    8. Añade una explicación basada en el texto.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          text: { type: Type.STRING, description: 'El enunciado de la pregunta basado en el texto' },
          options: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING }, 
            description: 'Cuatro opciones de respuesta' 
          },
          correctAnswer: { type: Type.STRING, description: 'La respuesta correcta exacta' },
          explanation: { type: Type.STRING, description: 'Explicación citando o parafraseando el texto' }
        },
        required: ['text', 'options', 'correctAnswer', 'explanation']
      }
    }
  });

  try {
    const data = JSON.parse(response.text);
    return { ...data, category };
  } catch (error) {
    console.error("Error parsing Gemini response:", error);
    throw new Error("No se pudo generar la pregunta basada en el texto bíblico");
  }
};
