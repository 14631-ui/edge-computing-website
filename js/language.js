// Language selector and translations for the Edge Computing website.
(function () {
  // Translations use the original English text as keys. Any missing translation falls back to English.
  const translations = {
  "fr": {
    "Computing closer to where data is created": "L’informatique au plus près de la création des données",
    "Home": "Accueil",
    "How It Works": "Fonctionnement",
    "Applications": "Applications",
    "Knowledge Check": "Test de connaissances",
    "Sources": "Sources",
    "Light": "Clair",
    "Dark": "Sombre",
    "System": "Système",
    "Choose colour theme": "Choisir le thème de couleur",
    "AN EMERGING AREA OF COMPUTER SCIENCE": "UN DOMAINE ÉMERGENT DE L’INFORMATIQUE",
    "What if your data didn't have to travel so far?": "Et si vos données n’avaient pas à voyager aussi loin ?",
    "Edge computing processes data near the device that creates it instead of sending everything to a distant data centre first.": "L’informatique en périphérie traite les données près de l’appareil qui les crée, plutôt que de tout envoyer d’abord vers un centre de données distant.",
    "Explore how it works": "Découvrir son fonctionnement",
    "What is edge computing?": "Qu’est-ce que l’informatique en périphérie ?",
    "Edge computing is a way of organizing computer systems so that some data processing happens close to the source of the data. The \"edge\" can be a device, a local server, or another nearby computer.": "L’informatique en périphérie organise les systèmes afin que certaines données soient traitées près de leur source. La « périphérie » peut être un appareil, un serveur local ou un autre ordinateur à proximité.",
    "Instead of sending every piece of information to a far-away cloud server, a system can analyze some information locally and send only what is needed.": "Au lieu d’envoyer toutes les informations à un serveur infonuagique éloigné, un système peut en analyser certaines localement et n’envoyer que ce qui est nécessaire.",
    "Simple example:": "Exemple simple :",
    "A security camera can detect movement nearby and send an alert immediately. It may not need to upload every second of video to a distant server before making that decision.": "Une caméra de sécurité peut détecter un mouvement à proximité et envoyer immédiatement une alerte. Elle n’a pas nécessairement besoin de téléverser chaque seconde de vidéo vers un serveur distant avant de prendre cette décision.",
    "Why does it matter?": "Pourquoi est-ce important ?",
    "Faster responses": "Réponses plus rapides",
    "Processing nearby can reduce the time data spends travelling across a network.": "Le traitement à proximité peut réduire le temps que les données passent à circuler sur un réseau.",
    "Less network traffic": "Moins de trafic réseau",
    "Devices can filter or summarize information before sending it elsewhere.": "Les appareils peuvent filtrer ou résumer les informations avant de les envoyer ailleurs.",
    "Local operation": "Fonctionnement local",
    "Some tasks can continue locally even if the connection to a central cloud service is temporarily unavailable.": "Certaines tâches peuvent continuer localement même si la connexion à un service infonuagique central est temporairement indisponible.",
    "Edge and cloud work together": "L’informatique en périphérie et le nuage collaborent",
    "Edge computing does not replace cloud computing. A system can use edge devices for quick, local decisions and cloud services for long-term storage and larger-scale analysis.": "L’informatique en périphérie ne remplace pas l’infonuagique. Un système peut utiliser des appareils périphériques pour des décisions locales rapides et des services infonuagiques pour le stockage à long terme et les analyses à grande échelle.",
    "See real-world applications →": "Voir des applications concrètes →",
    "Mobile view": "Affichage mobile",
    "Desktop view": "Affichage ordinateur",
    "Created for an introductory computer science project": "Créé dans le cadre d’un projet d’introduction à l’informatique",
    "THE PROCESS": "LE PROCESSUS",
    "How edge computing works": "Comment fonctionne l’informatique en périphérie",
    "The main idea is to move some computing tasks closer to the devices and people that need the results.": "L’idée principale est de rapprocher certaines tâches informatiques des appareils et des personnes qui ont besoin des résultats.",
    "A three-step process": "Un processus en trois étapes",
    "Data is created.": "Les données sont créées.",
    "A sensor, camera, phone, or machine collects information from its surroundings.": "Un capteur, une caméra, un téléphone ou une machine recueille des informations de son environnement.",
    "Nearby processing takes place.": "Le traitement s’effectue à proximité.",
    "An edge device or local server analyzes the information and can make a quick decision.": "Un appareil périphérique ou un serveur local analyse les informations et peut prendre rapidement une décision.",
    "Selected information is shared.": "Certaines informations sont partagées.",
    "Useful results can be sent to cloud servers for storage, reporting, or more complex analysis.": "Les résultats utiles peuvent être envoyés à des serveurs infonuagiques pour le stockage, les rapports ou des analyses plus complexes.",
    "Watch: What Is Edge Computing?": "À regarder : Qu’est-ce que l’informatique en périphérie ?",
    "This video from IBM Technology explains the basic concepts of edge computing and how it is used in real-world situations.": "Cette vidéo d’IBM Technology explique les concepts de base de l’informatique en périphérie et ses utilisations concrètes.",
    "Play video": "Lire la vidéo",
    "Edge computing compared with cloud computing": "Informatique en périphérie et infonuagique : comparaison",
    "Feature": "Caractéristique",
    "Edge computing": "Informatique en périphérie",
    "Cloud computing": "Infonuagique",
    "Where processing happens": "Lieu du traitement",
    "Near the data source": "Près de la source des données",
    "In remote data centres": "Dans des centres de données distants",
    "Typical strength": "Atout typique",
    "Quick local responses": "Réponses locales rapides",
    "Large-scale storage and computing": "Stockage et calcul à grande échelle",
    "Network use": "Utilisation du réseau",
    "Can reduce data sent elsewhere": "Peut réduire les données envoyées ailleurs",
    "Often relies on network connections": "Dépend souvent des connexions réseau",
    "Best use": "Meilleure utilisation",
    "Time-sensitive local tasks": "Tâches locales sensibles au temps",
    "Centralized analysis and coordination": "Analyse et coordination centralisées",
    "These approaches are often combined. The best choice depends on the task, network, cost, privacy, and reliability requirements.": "Ces approches sont souvent combinées. Le meilleur choix dépend de la tâche, du réseau, du coût, de la confidentialité et des exigences de fiabilité.",
    "Benefits and challenges": "Avantages et défis",
    "Potential benefits": "Avantages possibles",
    "Lower delay for some decisions": "Réduction du délai pour certaines décisions",
    "Less data sent over the network": "Moins de données transmises sur le réseau",
    "Local processing during some connection interruptions": "Traitement local pendant certaines interruptions de connexion",
    "More control over where certain data is processed": "Meilleur contrôle sur le lieu de traitement de certaines données",
    "Challenges to manage": "Défis à gérer",
    "More devices and locations to maintain": "Davantage d’appareils et d’emplacements à entretenir",
    "Security updates across multiple devices": "Mises à jour de sécurité sur plusieurs appareils",
    "Local hardware may have limited power and storage": "Le matériel local peut avoir une puissance et un stockage limités",
    "Systems need to coordinate edge and cloud services": "Les systèmes doivent coordonner les services périphériques et infonuagiques",
    "WHERE IT IS USED": "OÙ EST-IL UTILISÉ",
    "Edge computing in everyday life": "L’informatique en périphérie au quotidien",
    "Many systems use nearby processing when a quick response, local operation, or reduced network traffic is useful.": "De nombreux systèmes utilisent le traitement à proximité lorsqu’une réponse rapide, un fonctionnement local ou une réduction du trafic réseau est utile.",
    "TRANSPORTATION": "TRANSPORT",
    "Connected vehicles": "Véhicules connectés",
    "A vehicle can process information from cameras and sensors locally to support driver-assistance features. Time-sensitive information may need to be handled quickly rather than waiting for a distant server.": "Un véhicule peut traiter localement les informations provenant de caméras et de capteurs pour soutenir les fonctions d’aide à la conduite. Les informations urgentes doivent parfois être traitées rapidement plutôt que d’attendre un serveur distant.",
    "MANUFACTURING": "FABRICATION",
    "Smart factories": "Usines intelligentes",
    "Machines can monitor temperature, vibration, or production conditions. Nearby computers can flag unusual readings so workers can investigate equipment.": "Les machines peuvent surveiller la température, les vibrations ou les conditions de production. Des ordinateurs à proximité peuvent signaler des mesures inhabituelles afin que les travailleurs vérifient l’équipement.",
    "HEALTH AND SMART BUILDINGS": "SANTÉ ET BÂTIMENTS INTELLIGENTS",
    "Monitoring systems": "Systèmes de surveillance",
    "Connected sensors can process readings close to where they are collected. System designers must also consider privacy, accuracy, security, and human oversight.": "Les capteurs connectés peuvent traiter les mesures près de leur lieu de collecte. Les concepteurs doivent aussi tenir compte de la confidentialité, de la précision, de la sécurité et de la supervision humaine.",
    "Important consideration": "Point important",
    "Edge computing is not automatically safer, cheaper, or faster in every situation. Results depend on how the system is designed. Devices still need secure configuration, software updates, access controls, and reliable maintenance.": "L’informatique en périphérie n’est pas automatiquement plus sûre, moins chère ou plus rapide dans toutes les situations. Les résultats dépendent de la conception du système. Les appareils nécessitent toujours une configuration sécurisée, des mises à jour, des contrôles d’accès et un entretien fiable.",
    "TEST YOUR UNDERSTANDING": "VÉRIFIEZ VOTRE COMPRÉHENSION",
    "Knowledge check": "Test de connaissances",
    "Answer all three questions, then check your score. You can reset the quiz and try again.": "Répondez aux trois questions, puis vérifiez votre résultat. Vous pouvez réinitialiser le questionnaire et recommencer.",
    "1. Where does edge computing process data?": "1. Où l’informatique en périphérie traite-t-elle les données ?",
    "Only in a distant data centre": "Uniquement dans un centre de données distant",
    "Near the device or data source": "Près de l’appareil ou de la source des données",
    "Data is never processed": "Les données ne sont jamais traitées",
    "2. Which is a possible benefit of edge computing?": "2. Quel est un avantage possible de l’informatique en périphérie ?",
    "It always removes every delay": "Elle élimine toujours tous les délais",
    "It can reduce delay for local tasks": "Elle peut réduire le délai des tâches locales",
    "It means networks are no longer needed": "Cela signifie que les réseaux ne sont plus nécessaires",
    "3. How can edge and cloud computing work together?": "3. Comment l’informatique en périphérie et l’infonuagique peuvent-elles collaborer ?",
    "They cannot be used together": "Elles ne peuvent pas être utilisées ensemble",
    "Edge handles local tasks; cloud can store and analyze data": "La périphérie gère les tâches locales ; le nuage peut stocker et analyser les données",
    "They are exactly the same thing": "Elles sont exactement la même chose",
    "Check my answers": "Vérifier mes réponses",
    "Reset quiz": "Réinitialiser",
    "Your score will appear here.": "Votre résultat apparaîtra ici.",
    "Quick visual recap": "Résumé visuel",
    "This diagram is drawn using the HTML Canvas element and JavaScript.": "Ce diagramme est dessiné à l’aide de l’élément HTML Canvas et de JavaScript.",
    "Your browser does not support HTML Canvas.": "Votre navigateur ne prend pas en charge HTML Canvas.",
    "Devices send information to a nearby edge computer. Selected information can then be sent to cloud services.": "Les appareils envoient des informations à un ordinateur périphérique proche. Certaines informations peuvent ensuite être envoyées aux services infonuagiques.",
    "RESEARCH AND ATTRIBUTION": "RECHERCHE ET RÉFÉRENCES",
    "Sources and image credits": "Sources et crédits des images",
    "The explanations on this website are written in original wording and informed by the research sources below.": "Les explications de ce site sont rédigées dans nos propres mots et s’appuient sur les sources de recherche ci-dessous.",
    "Research sources": "Sources de recherche",
    "Image credits": "Crédits des images",
    "The illustrations used on this website are original SVG diagrams created for this school project. They are not copied from external websites.": "Les illustrations de ce site sont des diagrammes SVG originaux créés pour ce projet scolaire. Elles ne sont pas copiées de sites externes.",
    "The Canvas diagram on the Knowledge Check page is drawn by the project's JavaScript code.": "Le diagramme Canvas de la page Test de connaissances est dessiné par le code JavaScript du projet.",
    "Project scope": "Portée du projet",
    "This website is an educational introduction. It simplifies some technical details so the topic can be explained clearly at an introductory high-school level.": "Ce site est une introduction éducative. Certains détails techniques sont simplifiés afin d’expliquer clairement le sujet au niveau secondaire.",
    "Return to home": "Retour à l’accueil",
    "View research sources": "Voir les sources de recherche",
    "Back to top": "Retour en haut",
    "Back to Top": "Retour en haut",
    "Main navigation": "Navigation principale",
    "Play What Is Edge Computing? video": "Lire la vidéo Qu’est-ce que l’informatique en périphérie ?",
    "Preview of the IBM Technology video What Is Edge Computing?": "Aperçu de la vidéo d’IBM Technology sur l’informatique en périphérie",
    "Flow diagram showing devices, an edge computer, and cloud services": "Schéma montrant des appareils, un ordinateur périphérique et des services infonuagiques",
    "Diagram showing devices sending data to an edge computer and cloud services": "Schéma montrant des appareils envoyant des données à un ordinateur périphérique et à des services infonuagiques",
    "Original illustration of a connected vehicle": "Illustration originale d’un véhicule connecté",
    "Original illustration of factory machines and sensors": "Illustration originale de machines et de capteurs d’usine",
    "Original illustration of connected sensors and devices": "Illustration originale de capteurs et d’appareils connectés"
  },
  "es": {
    "Computing closer to where data is created": "Computación más cerca de donde se generan los datos",
    "Home": "Inicio",
    "How It Works": "Cómo funciona",
    "Applications": "Aplicaciones",
    "Knowledge Check": "Prueba de conocimientos",
    "Sources": "Fuentes",
    "Light": "Claro",
    "Dark": "Oscuro",
    "System": "Sistema",
    "Choose colour theme": "Elegir tema de color",
    "AN EMERGING AREA OF COMPUTER SCIENCE": "UN ÁREA EMERGENTE DE LA INFORMÁTICA",
    "What if your data didn't have to travel so far?": "¿Y si tus datos no tuvieran que viajar tan lejos?",
    "Edge computing processes data near the device that creates it instead of sending everything to a distant data centre first.": "La computación perimetral procesa los datos cerca del dispositivo que los genera, en lugar de enviar todo primero a un centro de datos lejano.",
    "Explore how it works": "Descubre cómo funciona",
    "What is edge computing?": "¿Qué es la computación perimetral?",
    "Edge computing is a way of organizing computer systems so that some data processing happens close to the source of the data. The \"edge\" can be a device, a local server, or another nearby computer.": "La computación perimetral organiza los sistemas informáticos para que parte del procesamiento de datos ocurra cerca de su origen. El «perímetro» puede ser un dispositivo, un servidor local u otro ordenador cercano.",
    "Instead of sending every piece of information to a far-away cloud server, a system can analyze some information locally and send only what is needed.": "En lugar de enviar toda la información a un servidor remoto en la nube, un sistema puede analizar parte de ella localmente y enviar solo lo necesario.",
    "Simple example:": "Ejemplo sencillo:",
    "A security camera can detect movement nearby and send an alert immediately. It may not need to upload every second of video to a distant server before making that decision.": "Una cámara de seguridad puede detectar movimiento cerca y enviar una alerta de inmediato. No necesita subir cada segundo de vídeo a un servidor lejano antes de tomar esa decisión.",
    "Why does it matter?": "¿Por qué es importante?",
    "Faster responses": "Respuestas más rápidas",
    "Processing nearby can reduce the time data spends travelling across a network.": "El procesamiento cercano puede reducir el tiempo que los datos tardan en viajar por una red.",
    "Less network traffic": "Menos tráfico de red",
    "Devices can filter or summarize information before sending it elsewhere.": "Los dispositivos pueden filtrar o resumir la información antes de enviarla a otro lugar.",
    "Local operation": "Funcionamiento local",
    "Some tasks can continue locally even if the connection to a central cloud service is temporarily unavailable.": "Algunas tareas pueden continuar localmente aunque la conexión con un servicio central en la nube no esté disponible temporalmente.",
    "Edge and cloud work together": "La computación perimetral y la nube trabajan juntas",
    "Edge computing does not replace cloud computing. A system can use edge devices for quick, local decisions and cloud services for long-term storage and larger-scale analysis.": "La computación perimetral no sustituye a la computación en la nube. Un sistema puede usar dispositivos perimetrales para decisiones locales rápidas y servicios en la nube para almacenamiento a largo plazo y análisis a mayor escala.",
    "See real-world applications →": "Ver aplicaciones reales →",
    "Mobile view": "Vista móvil",
    "Desktop view": "Vista de escritorio",
    "Created for an introductory computer science project": "Creado para un proyecto introductorio de informática",
    "THE PROCESS": "EL PROCESO",
    "How edge computing works": "Cómo funciona la computación perimetral",
    "The main idea is to move some computing tasks closer to the devices and people that need the results.": "La idea principal es acercar algunas tareas informáticas a los dispositivos y las personas que necesitan los resultados.",
    "A three-step process": "Un proceso de tres pasos",
    "Data is created.": "Se generan los datos.",
    "A sensor, camera, phone, or machine collects information from its surroundings.": "Un sensor, una cámara, un teléfono o una máquina recopila información de su entorno.",
    "Nearby processing takes place.": "El procesamiento ocurre cerca.",
    "An edge device or local server analyzes the information and can make a quick decision.": "Un dispositivo perimetral o servidor local analiza la información y puede tomar una decisión rápida.",
    "Selected information is shared.": "Se comparte información seleccionada.",
    "Useful results can be sent to cloud servers for storage, reporting, or more complex analysis.": "Los resultados útiles pueden enviarse a servidores en la nube para almacenarlos, elaborar informes o realizar análisis más complejos.",
    "Watch: What Is Edge Computing?": "Ver: ¿Qué es la computación perimetral?",
    "This video from IBM Technology explains the basic concepts of edge computing and how it is used in real-world situations.": "Este vídeo de IBM Technology explica los conceptos básicos de la computación perimetral y sus usos en situaciones reales.",
    "Play video": "Reproducir vídeo",
    "Edge computing compared with cloud computing": "Comparación entre computación perimetral y en la nube",
    "Feature": "Característica",
    "Edge computing": "Computación perimetral",
    "Cloud computing": "Computación en la nube",
    "Where processing happens": "Dónde se procesa",
    "Near the data source": "Cerca del origen de los datos",
    "In remote data centres": "En centros de datos remotos",
    "Typical strength": "Ventaja habitual",
    "Quick local responses": "Respuestas locales rápidas",
    "Large-scale storage and computing": "Almacenamiento y procesamiento a gran escala",
    "Network use": "Uso de la red",
    "Can reduce data sent elsewhere": "Puede reducir los datos enviados a otros lugares",
    "Often relies on network connections": "A menudo depende de conexiones de red",
    "Best use": "Mejor uso",
    "Time-sensitive local tasks": "Tareas locales sensibles al tiempo",
    "Centralized analysis and coordination": "Análisis y coordinación centralizados",
    "These approaches are often combined. The best choice depends on the task, network, cost, privacy, and reliability requirements.": "Estos enfoques suelen combinarse. La mejor opción depende de la tarea, la red, el coste, la privacidad y los requisitos de fiabilidad.",
    "Benefits and challenges": "Ventajas y desafíos",
    "Potential benefits": "Posibles ventajas",
    "Lower delay for some decisions": "Menor demora para algunas decisiones",
    "Less data sent over the network": "Menos datos enviados por la red",
    "Local processing during some connection interruptions": "Procesamiento local durante algunas interrupciones de conexión",
    "More control over where certain data is processed": "Más control sobre dónde se procesan ciertos datos",
    "Challenges to manage": "Desafíos que gestionar",
    "More devices and locations to maintain": "Más dispositivos y ubicaciones que mantener",
    "Security updates across multiple devices": "Actualizaciones de seguridad en varios dispositivos",
    "Local hardware may have limited power and storage": "El hardware local puede tener potencia y almacenamiento limitados",
    "Systems need to coordinate edge and cloud services": "Los sistemas deben coordinar los servicios perimetrales y en la nube",
    "WHERE IT IS USED": "DÓNDE SE UTILIZA",
    "Edge computing in everyday life": "La computación perimetral en la vida diaria",
    "Many systems use nearby processing when a quick response, local operation, or reduced network traffic is useful.": "Muchos sistemas utilizan el procesamiento cercano cuando resulta útil responder rápido, operar localmente o reducir el tráfico de red.",
    "TRANSPORTATION": "TRANSPORTE",
    "Connected vehicles": "Vehículos conectados",
    "A vehicle can process information from cameras and sensors locally to support driver-assistance features. Time-sensitive information may need to be handled quickly rather than waiting for a distant server.": "Un vehículo puede procesar localmente la información de cámaras y sensores para ayudar a las funciones de asistencia al conductor. La información urgente puede necesitar un procesamiento rápido en vez de esperar a un servidor lejano.",
    "MANUFACTURING": "FABRICACIÓN",
    "Smart factories": "Fábricas inteligentes",
    "Machines can monitor temperature, vibration, or production conditions. Nearby computers can flag unusual readings so workers can investigate equipment.": "Las máquinas pueden supervisar la temperatura, las vibraciones o las condiciones de producción. Los ordenadores cercanos pueden señalar lecturas inusuales para que los trabajadores revisen los equipos.",
    "HEALTH AND SMART BUILDINGS": "SALUD Y EDIFICIOS INTELIGENTES",
    "Monitoring systems": "Sistemas de monitorización",
    "Connected sensors can process readings close to where they are collected. System designers must also consider privacy, accuracy, security, and human oversight.": "Los sensores conectados pueden procesar las lecturas cerca de donde se recopilan. Los diseñadores también deben considerar la privacidad, la precisión, la seguridad y la supervisión humana.",
    "Important consideration": "Consideración importante",
    "Edge computing is not automatically safer, cheaper, or faster in every situation. Results depend on how the system is designed. Devices still need secure configuration, software updates, access controls, and reliable maintenance.": "La computación perimetral no es automáticamente más segura, barata o rápida en todas las situaciones. Los resultados dependen del diseño del sistema. Los dispositivos siguen necesitando una configuración segura, actualizaciones, controles de acceso y mantenimiento fiable.",
    "TEST YOUR UNDERSTANDING": "PON A PRUEBA LO QUE SABES",
    "Knowledge check": "Prueba de conocimientos",
    "Answer all three questions, then check your score. You can reset the quiz and try again.": "Responde las tres preguntas y comprueba tu puntuación. Puedes reiniciar el cuestionario e intentarlo de nuevo.",
    "1. Where does edge computing process data?": "1. ¿Dónde procesa los datos la computación perimetral?",
    "Only in a distant data centre": "Solo en un centro de datos lejano",
    "Near the device or data source": "Cerca del dispositivo o del origen de los datos",
    "Data is never processed": "Los datos nunca se procesan",
    "2. Which is a possible benefit of edge computing?": "2. ¿Cuál es una posible ventaja de la computación perimetral?",
    "It always removes every delay": "Siempre elimina todos los retrasos",
    "It can reduce delay for local tasks": "Puede reducir el retraso en tareas locales",
    "It means networks are no longer needed": "Significa que ya no se necesitan redes",
    "3. How can edge and cloud computing work together?": "3. ¿Cómo pueden trabajar juntas la computación perimetral y la nube?",
    "They cannot be used together": "No pueden utilizarse juntas",
    "Edge handles local tasks; cloud can store and analyze data": "El perímetro gestiona tareas locales; la nube puede almacenar y analizar datos",
    "They are exactly the same thing": "Son exactamente lo mismo",
    "Check my answers": "Comprobar respuestas",
    "Reset quiz": "Reiniciar cuestionario",
    "Your score will appear here.": "Tu puntuación aparecerá aquí.",
    "Quick visual recap": "Resumen visual",
    "This diagram is drawn using the HTML Canvas element and JavaScript.": "Este diagrama se dibuja con el elemento HTML Canvas y JavaScript.",
    "Your browser does not support HTML Canvas.": "Tu navegador no admite HTML Canvas.",
    "Devices send information to a nearby edge computer. Selected information can then be sent to cloud services.": "Los dispositivos envían información a un ordenador perimetral cercano. Después, cierta información puede enviarse a servicios en la nube.",
    "RESEARCH AND ATTRIBUTION": "INVESTIGACIÓN Y REFERENCIAS",
    "Sources and image credits": "Fuentes y créditos de imágenes",
    "The explanations on this website are written in original wording and informed by the research sources below.": "Las explicaciones de este sitio están redactadas con palabras propias y se basan en las siguientes fuentes de investigación.",
    "Research sources": "Fuentes de investigación",
    "Image credits": "Créditos de imágenes",
    "The illustrations used on this website are original SVG diagrams created for this school project. They are not copied from external websites.": "Las ilustraciones de este sitio son diagramas SVG originales creados para este proyecto escolar. No se han copiado de sitios externos.",
    "The Canvas diagram on the Knowledge Check page is drawn by the project's JavaScript code.": "El diagrama Canvas de la página de prueba de conocimientos se dibuja mediante el código JavaScript del proyecto.",
    "Project scope": "Alcance del proyecto",
    "This website is an educational introduction. It simplifies some technical details so the topic can be explained clearly at an introductory high-school level.": "Este sitio es una introducción educativa. Simplifica algunos detalles técnicos para explicar el tema claramente a nivel de secundaria.",
    "Return to home": "Volver al inicio",
    "View research sources": "Ver fuentes de investigación",
    "Back to top": "Volver arriba",
    "Back to Top": "Volver arriba",
    "Main navigation": "Navegación principal",
    "Play What Is Edge Computing? video": "Reproducir el vídeo ¿Qué es la computación perimetral?",
    "Preview of the IBM Technology video What Is Edge Computing?": "Vista previa del vídeo de IBM Technology sobre computación perimetral",
    "Flow diagram showing devices, an edge computer, and cloud services": "Diagrama de flujo con dispositivos, un ordenador perimetral y servicios en la nube",
    "Diagram showing devices sending data to an edge computer and cloud services": "Diagrama de dispositivos que envían datos a un ordenador perimetral y a servicios en la nube",
    "Original illustration of a connected vehicle": "Ilustración original de un vehículo conectado",
    "Original illustration of factory machines and sensors": "Ilustración original de máquinas y sensores de fábrica",
    "Original illustration of connected sensors and devices": "Ilustración original de sensores y dispositivos conectados"
  },
  "zh": {
    "Computing closer to where data is created": "更靠近数据产生位置的计算",
    "Home": "首页",
    "How It Works": "工作原理",
    "Applications": "应用",
    "Knowledge Check": "知识测验",
    "Sources": "资料来源",
    "Light": "浅色",
    "Dark": "深色",
    "System": "跟随系统",
    "Choose colour theme": "选择颜色主题",
    "AN EMERGING AREA OF COMPUTER SCIENCE": "计算机科学的新兴领域",
    "What if your data didn't have to travel so far?": "如果你的数据不必传输那么远，会怎样？",
    "Edge computing processes data near the device that creates it instead of sending everything to a distant data centre first.": "边缘计算在产生数据的设备附近处理数据，而不是先将所有数据发送到遥远的数据中心。",
    "Explore how it works": "了解其工作原理",
    "What is edge computing?": "什么是边缘计算？",
    "Edge computing is a way of organizing computer systems so that some data processing happens close to the source of the data. The \"edge\" can be a device, a local server, or another nearby computer.": "边缘计算是一种计算机系统组织方式，让部分数据处理在数据源附近进行。“边缘”可以是设备、本地服务器或附近的其他计算机。",
    "Instead of sending every piece of information to a far-away cloud server, a system can analyze some information locally and send only what is needed.": "系统不必将所有信息发送到远程云服务器，而可以在本地分析部分信息，只发送必要的数据。",
    "Simple example:": "简单示例：",
    "A security camera can detect movement nearby and send an alert immediately. It may not need to upload every second of video to a distant server before making that decision.": "监控摄像头可以检测附近的移动并立即发送警报。它可能不需要先将每一秒的视频上传到远程服务器再作出判断。",
    "Why does it matter?": "为什么这很重要？",
    "Faster responses": "更快的响应",
    "Processing nearby can reduce the time data spends travelling across a network.": "就近处理可以减少数据在网络中传输所花费的时间。",
    "Less network traffic": "减少网络流量",
    "Devices can filter or summarize information before sending it elsewhere.": "设备可以先筛选或汇总信息，再将其发送到其他地方。",
    "Local operation": "本地运行",
    "Some tasks can continue locally even if the connection to a central cloud service is temporarily unavailable.": "即使与中央云服务的连接暂时中断，某些任务仍可在本地继续运行。",
    "Edge and cloud work together": "边缘计算与云计算协同工作",
    "Edge computing does not replace cloud computing. A system can use edge devices for quick, local decisions and cloud services for long-term storage and larger-scale analysis.": "边缘计算并不会取代云计算。系统可以使用边缘设备进行快速的本地决策，并使用云服务进行长期存储和大规模分析。",
    "See real-world applications →": "查看实际应用 →",
    "Mobile view": "移动视图",
    "Desktop view": "桌面视图",
    "Created for an introductory computer science project": "为计算机科学入门项目制作",
    "THE PROCESS": "处理过程",
    "How edge computing works": "边缘计算如何工作",
    "The main idea is to move some computing tasks closer to the devices and people that need the results.": "核心思想是将部分计算任务移到更靠近需要结果的设备和人员的位置。",
    "A three-step process": "三个步骤",
    "Data is created.": "产生数据。",
    "A sensor, camera, phone, or machine collects information from its surroundings.": "传感器、摄像头、手机或机器从周围环境收集信息。",
    "Nearby processing takes place.": "就近进行处理。",
    "An edge device or local server analyzes the information and can make a quick decision.": "边缘设备或本地服务器分析信息，并可快速作出决定。",
    "Selected information is shared.": "分享经过筛选的信息。",
    "Useful results can be sent to cloud servers for storage, reporting, or more complex analysis.": "有用的结果可以发送到云服务器，用于存储、报告或更复杂的分析。",
    "Watch: What Is Edge Computing?": "视频：什么是边缘计算？",
    "This video from IBM Technology explains the basic concepts of edge computing and how it is used in real-world situations.": "IBM Technology 的这段视频介绍了边缘计算的基本概念及其实际应用。",
    "Play video": "播放视频",
    "Edge computing compared with cloud computing": "边缘计算与云计算比较",
    "Feature": "特点",
    "Edge computing": "边缘计算",
    "Cloud computing": "云计算",
    "Where processing happens": "处理位置",
    "Near the data source": "靠近数据源",
    "In remote data centres": "在远程数据中心",
    "Typical strength": "典型优势",
    "Quick local responses": "快速本地响应",
    "Large-scale storage and computing": "大规模存储和计算",
    "Network use": "网络使用",
    "Can reduce data sent elsewhere": "可减少发送到其他位置的数据",
    "Often relies on network connections": "通常依赖网络连接",
    "Best use": "适用场景",
    "Time-sensitive local tasks": "对时间敏感的本地任务",
    "Centralized analysis and coordination": "集中式分析与协调",
    "These approaches are often combined. The best choice depends on the task, network, cost, privacy, and reliability requirements.": "这两种方式通常会结合使用。最佳选择取决于任务、网络、成本、隐私和可靠性要求。",
    "Benefits and challenges": "优势与挑战",
    "Potential benefits": "潜在优势",
    "Lower delay for some decisions": "缩短某些决策的延迟",
    "Less data sent over the network": "减少通过网络传输的数据",
    "Local processing during some connection interruptions": "某些连接中断期间仍可进行本地处理",
    "More control over where certain data is processed": "更好地控制特定数据的处理位置",
    "Challenges to manage": "需要应对的挑战",
    "More devices and locations to maintain": "需要维护更多设备和地点",
    "Security updates across multiple devices": "为多个设备进行安全更新",
    "Local hardware may have limited power and storage": "本地硬件的计算能力和存储空间可能有限",
    "Systems need to coordinate edge and cloud services": "系统需要协调边缘和云服务",
    "WHERE IT IS USED": "应用领域",
    "Edge computing in everyday life": "日常生活中的边缘计算",
    "Many systems use nearby processing when a quick response, local operation, or reduced network traffic is useful.": "当快速响应、本地运行或减少网络流量很重要时，许多系统都会使用就近处理。",
    "TRANSPORTATION": "交通运输",
    "Connected vehicles": "网联汽车",
    "A vehicle can process information from cameras and sensors locally to support driver-assistance features. Time-sensitive information may need to be handled quickly rather than waiting for a distant server.": "车辆可以在本地处理摄像头和传感器的信息，以支持驾驶辅助功能。对时间敏感的信息需要快速处理，而不是等待远程服务器。",
    "MANUFACTURING": "制造业",
    "Smart factories": "智能工厂",
    "Machines can monitor temperature, vibration, or production conditions. Nearby computers can flag unusual readings so workers can investigate equipment.": "机器可以监测温度、振动或生产状况。附近的计算机可以标记异常读数，方便工作人员检查设备。",
    "HEALTH AND SMART BUILDINGS": "医疗与智能建筑",
    "Monitoring systems": "监测系统",
    "Connected sensors can process readings close to where they are collected. System designers must also consider privacy, accuracy, security, and human oversight.": "联网传感器可以在数据采集地点附近处理读数。系统设计人员还必须考虑隐私、准确性、安全性和人工监督。",
    "Important consideration": "重要注意事项",
    "Edge computing is not automatically safer, cheaper, or faster in every situation. Results depend on how the system is designed. Devices still need secure configuration, software updates, access controls, and reliable maintenance.": "边缘计算并非在所有情况下都更安全、更便宜或更快。实际效果取决于系统设计。设备仍然需要安全配置、软件更新、访问控制和可靠维护。",
    "TEST YOUR UNDERSTANDING": "检验你的理解",
    "Knowledge check": "知识测验",
    "Answer all three questions, then check your score. You can reset the quiz and try again.": "回答全部三个问题，然后查看得分。你可以重置测验并再次尝试。",
    "1. Where does edge computing process data?": "1. 边缘计算在哪里处理数据？",
    "Only in a distant data centre": "仅在远程数据中心",
    "Near the device or data source": "靠近设备或数据源",
    "Data is never processed": "数据从不进行处理",
    "2. Which is a possible benefit of edge computing?": "2. 边缘计算的一个潜在优势是什么？",
    "It always removes every delay": "它总能消除所有延迟",
    "It can reduce delay for local tasks": "它可以减少本地任务的延迟",
    "It means networks are no longer needed": "这意味着不再需要网络",
    "3. How can edge and cloud computing work together?": "3. 边缘计算和云计算如何协同工作？",
    "They cannot be used together": "两者不能一起使用",
    "Edge handles local tasks; cloud can store and analyze data": "边缘处理本地任务；云端可以存储和分析数据",
    "They are exactly the same thing": "两者完全相同",
    "Check my answers": "检查答案",
    "Reset quiz": "重置测验",
    "Your score will appear here.": "你的得分将显示在这里。",
    "Quick visual recap": "快速图示回顾",
    "This diagram is drawn using the HTML Canvas element and JavaScript.": "此图示使用 HTML Canvas 元素和 JavaScript 绘制。",
    "Your browser does not support HTML Canvas.": "你的浏览器不支持 HTML Canvas。",
    "Devices send information to a nearby edge computer. Selected information can then be sent to cloud services.": "设备将信息发送到附近的边缘计算机。筛选后的信息随后可以发送到云服务。",
    "RESEARCH AND ATTRIBUTION": "研究与出处",
    "Sources and image credits": "资料来源与图片鸣谢",
    "The explanations on this website are written in original wording and informed by the research sources below.": "本网站的说明使用原创文字撰写，并参考了以下研究资料。",
    "Research sources": "研究资料",
    "Image credits": "图片鸣谢",
    "The illustrations used on this website are original SVG diagrams created for this school project. They are not copied from external websites.": "本网站使用的插图是为本校项目制作的原创 SVG 图示，并非复制自外部网站。",
    "The Canvas diagram on the Knowledge Check page is drawn by the project's JavaScript code.": "知识测验页面中的 Canvas 图示由项目的 JavaScript 代码绘制。",
    "Project scope": "项目范围",
    "This website is an educational introduction. It simplifies some technical details so the topic can be explained clearly at an introductory high-school level.": "本网站是一个教育性介绍。为了适合高中入门程度，部分技术细节经过简化，以便清楚地解释主题。",
    "Return to home": "返回首页",
    "View research sources": "查看研究资料",
    "Back to top": "返回顶部",
    "Back to Top": "返回顶部",
    "Main navigation": "主导航",
    "Play What Is Edge Computing? video": "播放“什么是边缘计算？”视频",
    "Preview of the IBM Technology video What Is Edge Computing?": "IBM Technology“什么是边缘计算？”视频预览",
    "Flow diagram showing devices, an edge computer, and cloud services": "显示设备、边缘计算机和云服务的流程图",
    "Diagram showing devices sending data to an edge computer and cloud services": "显示设备向边缘计算机和云服务发送数据的示意图",
    "Original illustration of a connected vehicle": "网联汽车原创插图",
    "Original illustration of factory machines and sensors": "工厂机器和传感器原创插图",
    "Original illustration of connected sensors and devices": "联网传感器和设备原创插图"
  },
  "ja": {
    "Computing closer to where data is created": "データが生成される場所に近いコンピューティング",
    "Home": "ホーム",
    "How It Works": "仕組み",
    "Applications": "活用例",
    "Knowledge Check": "理解度チェック",
    "Sources": "参考資料",
    "Light": "ライト",
    "Dark": "ダーク",
    "System": "システム",
    "Choose colour theme": "カラーテーマを選択",
    "AN EMERGING AREA OF COMPUTER SCIENCE": "コンピューターサイエンスの新しい分野",
    "What if your data didn't have to travel so far?": "データを遠くまで送る必要がなかったら？",
    "Edge computing processes data near the device that creates it instead of sending everything to a distant data centre first.": "エッジコンピューティングは、すべてのデータを遠隔のデータセンターへ送るのではなく、データを生成する機器の近くで処理します。",
    "Explore how it works": "仕組みを見る",
    "What is edge computing?": "エッジコンピューティングとは？",
    "Edge computing is a way of organizing computer systems so that some data processing happens close to the source of the data. The \"edge\" can be a device, a local server, or another nearby computer.": "エッジコンピューティングとは、データの一部をデータの発生源の近くで処理するようにコンピューターシステムを構成する方法です。「エッジ」は機器、ローカルサーバー、または近くの別のコンピューターを指します。",
    "Instead of sending every piece of information to a far-away cloud server, a system can analyze some information locally and send only what is needed.": "すべての情報を遠隔のクラウドサーバーに送る代わりに、一部をローカルで分析し、必要な情報だけを送信できます。",
    "Simple example:": "簡単な例：",
    "A security camera can detect movement nearby and send an alert immediately. It may not need to upload every second of video to a distant server before making that decision.": "防犯カメラは近くの動きを検知して、すぐに警告を送信できます。その判断をする前に、映像を毎秒遠隔サーバーへアップロードする必要はありません。",
    "Why does it matter?": "なぜ重要なのでしょうか？",
    "Faster responses": "応答の高速化",
    "Processing nearby can reduce the time data spends travelling across a network.": "近くで処理することで、データがネットワーク上を移動する時間を短縮できます。",
    "Less network traffic": "ネットワーク通信量の削減",
    "Devices can filter or summarize information before sending it elsewhere.": "機器は情報をフィルタリングまたは要約してから、ほかの場所へ送信できます。",
    "Local operation": "ローカルでの動作",
    "Some tasks can continue locally even if the connection to a central cloud service is temporarily unavailable.": "中央のクラウドサービスへの接続が一時的に利用できなくても、一部の処理はローカルで継続できます。",
    "Edge and cloud work together": "エッジとクラウドの連携",
    "Edge computing does not replace cloud computing. A system can use edge devices for quick, local decisions and cloud services for long-term storage and larger-scale analysis.": "エッジコンピューティングはクラウドコンピューティングに取って代わるものではありません。迅速なローカル判断にはエッジ機器を、長期保存や大規模な分析にはクラウドサービスを利用できます。",
    "See real-world applications →": "実際の活用例を見る →",
    "Mobile view": "モバイル表示",
    "Desktop view": "デスクトップ表示",
    "Created for an introductory computer science project": "コンピューターサイエンス入門プロジェクトとして制作",
    "THE PROCESS": "処理の流れ",
    "How edge computing works": "エッジコンピューティングの仕組み",
    "The main idea is to move some computing tasks closer to the devices and people that need the results.": "基本的な考え方は、結果を必要とする機器や人の近くに一部の処理を移すことです。",
    "A three-step process": "3つのステップ",
    "Data is created.": "データが生成される。",
    "A sensor, camera, phone, or machine collects information from its surroundings.": "センサー、カメラ、電話、または機械が周囲の情報を収集します。",
    "Nearby processing takes place.": "近くで処理する。",
    "An edge device or local server analyzes the information and can make a quick decision.": "エッジ機器またはローカルサーバーが情報を分析し、迅速に判断できます。",
    "Selected information is shared.": "必要な情報を共有する。",
    "Useful results can be sent to cloud servers for storage, reporting, or more complex analysis.": "有用な結果は、保存、レポート作成、またはより複雑な分析のためにクラウドサーバーへ送信できます。",
    "Watch: What Is Edge Computing?": "動画：エッジコンピューティングとは？",
    "This video from IBM Technology explains the basic concepts of edge computing and how it is used in real-world situations.": "IBM Technologyのこの動画では、エッジコンピューティングの基本概念と実際の利用方法を説明しています。",
    "Play video": "動画を再生",
    "Edge computing compared with cloud computing": "エッジコンピューティングとクラウドコンピューティングの比較",
    "Feature": "項目",
    "Edge computing": "エッジコンピューティング",
    "Cloud computing": "クラウドコンピューティング",
    "Where processing happens": "処理が行われる場所",
    "Near the data source": "データの発生源の近く",
    "In remote data centres": "遠隔のデータセンター",
    "Typical strength": "主な強み",
    "Quick local responses": "迅速なローカル応答",
    "Large-scale storage and computing": "大規模な保存と計算",
    "Network use": "ネットワークの利用",
    "Can reduce data sent elsewhere": "外部へ送信するデータを削減できる",
    "Often relies on network connections": "ネットワーク接続に依存することが多い",
    "Best use": "適した用途",
    "Time-sensitive local tasks": "時間が重要なローカル処理",
    "Centralized analysis and coordination": "集中型の分析と調整",
    "These approaches are often combined. The best choice depends on the task, network, cost, privacy, and reliability requirements.": "これらの方法は組み合わせて使われることがよくあります。最適な選択は、タスク、ネットワーク、コスト、プライバシー、信頼性の要件によって異なります。",
    "Benefits and challenges": "利点と課題",
    "Potential benefits": "期待できる利点",
    "Lower delay for some decisions": "一部の判断における遅延の低減",
    "Less data sent over the network": "ネットワーク経由で送信するデータの削減",
    "Local processing during some connection interruptions": "一部の接続障害中もローカル処理を継続",
    "More control over where certain data is processed": "特定のデータを処理する場所をより細かく制御",
    "Challenges to manage": "対処すべき課題",
    "More devices and locations to maintain": "保守が必要な機器や場所が増える",
    "Security updates across multiple devices": "複数の機器に対するセキュリティ更新",
    "Local hardware may have limited power and storage": "ローカル機器の処理能力や保存容量には限りがある",
    "Systems need to coordinate edge and cloud services": "エッジとクラウドのサービスを連携させる必要がある",
    "WHERE IT IS USED": "活用される分野",
    "Edge computing in everyday life": "日常生活におけるエッジコンピューティング",
    "Many systems use nearby processing when a quick response, local operation, or reduced network traffic is useful.": "迅速な応答、ローカル動作、または通信量の削減が役立つ場面で、多くのシステムが近くでの処理を利用します。",
    "TRANSPORTATION": "交通",
    "Connected vehicles": "コネクテッドカー",
    "A vehicle can process information from cameras and sensors locally to support driver-assistance features. Time-sensitive information may need to be handled quickly rather than waiting for a distant server.": "車両はカメラやセンサーの情報をローカルで処理し、運転支援機能をサポートできます。時間が重要な情報は、遠隔サーバーを待たずに迅速に処理する必要があります。",
    "MANUFACTURING": "製造",
    "Smart factories": "スマート工場",
    "Machines can monitor temperature, vibration, or production conditions. Nearby computers can flag unusual readings so workers can investigate equipment.": "機械は温度、振動、生産状況を監視できます。近くのコンピューターが異常値を検出し、作業員が設備を調査できるようにします。",
    "HEALTH AND SMART BUILDINGS": "医療とスマートビル",
    "Monitoring systems": "監視システム",
    "Connected sensors can process readings close to where they are collected. System designers must also consider privacy, accuracy, security, and human oversight.": "接続されたセンサーは、測定場所の近くでデータを処理できます。システム設計者はプライバシー、正確性、安全性、人による監督も考慮する必要があります。",
    "Important consideration": "重要な注意点",
    "Edge computing is not automatically safer, cheaper, or faster in every situation. Results depend on how the system is designed. Devices still need secure configuration, software updates, access controls, and reliable maintenance.": "エッジコンピューティングが常に安全、低コスト、または高速とは限りません。結果はシステムの設計によって異なります。機器には安全な設定、ソフトウェア更新、アクセス制御、確実な保守が必要です。",
    "TEST YOUR UNDERSTANDING": "理解度を確認",
    "Knowledge check": "理解度チェック",
    "Answer all three questions, then check your score. You can reset the quiz and try again.": "3つの質問すべてに回答して、得点を確認しましょう。リセットして再挑戦することもできます。",
    "1. Where does edge computing process data?": "1. エッジコンピューティングはどこでデータを処理しますか？",
    "Only in a distant data centre": "遠隔のデータセンターのみ",
    "Near the device or data source": "機器またはデータの発生源の近く",
    "Data is never processed": "データは処理されない",
    "2. Which is a possible benefit of edge computing?": "2. エッジコンピューティングの利点として考えられるものはどれですか？",
    "It always removes every delay": "あらゆる遅延を必ずなくす",
    "It can reduce delay for local tasks": "ローカル処理の遅延を減らせる",
    "It means networks are no longer needed": "ネットワークが不要になる",
    "3. How can edge and cloud computing work together?": "3. エッジとクラウドはどのように連携できますか？",
    "They cannot be used together": "一緒には使えない",
    "Edge handles local tasks; cloud can store and analyze data": "エッジがローカル処理を行い、クラウドがデータを保存・分析する",
    "They are exactly the same thing": "まったく同じものである",
    "Check my answers": "回答を確認",
    "Reset quiz": "リセット",
    "Your score will appear here.": "ここに得点が表示されます。",
    "Quick visual recap": "図で振り返る",
    "This diagram is drawn using the HTML Canvas element and JavaScript.": "この図はHTML Canvas要素とJavaScriptで描画されています。",
    "Your browser does not support HTML Canvas.": "お使いのブラウザーはHTML Canvasに対応していません。",
    "Devices send information to a nearby edge computer. Selected information can then be sent to cloud services.": "機器は近くのエッジコンピューターに情報を送信します。選択された情報はクラウドサービスに送信できます。",
    "RESEARCH AND ATTRIBUTION": "調査資料と出典",
    "Sources and image credits": "参考資料と画像クレジット",
    "The explanations on this website are written in original wording and informed by the research sources below.": "このウェブサイトの説明は独自の表現で書かれており、以下の調査資料を参考にしています。",
    "Research sources": "参考資料",
    "Image credits": "画像クレジット",
    "The illustrations used on this website are original SVG diagrams created for this school project. They are not copied from external websites.": "このサイトのイラストは学校プロジェクト用に作成したオリジナルのSVG図です。外部サイトからコピーしたものではありません。",
    "The Canvas diagram on the Knowledge Check page is drawn by the project's JavaScript code.": "理解度チェックページのCanvas図は、プロジェクトのJavaScriptコードで描画されています。",
    "Project scope": "プロジェクトの範囲",
    "This website is an educational introduction. It simplifies some technical details so the topic can be explained clearly at an introductory high-school level.": "このウェブサイトは教育目的の入門資料です。高校の入門レベルで分かりやすく説明するため、一部の技術的な詳細を簡略化しています。",
    "Return to home": "ホームに戻る",
    "View research sources": "参考資料を見る",
    "Back to top": "ページ上部へ",
    "Back to Top": "ページ上部へ",
    "Main navigation": "メインナビゲーション",
    "Play What Is Edge Computing? video": "エッジコンピューティングの動画を再生",
    "Preview of the IBM Technology video What Is Edge Computing?": "IBM Technologyのエッジコンピューティング動画のプレビュー",
    "Flow diagram showing devices, an edge computer, and cloud services": "機器、エッジコンピューター、クラウドサービスを示すフロー図",
    "Diagram showing devices sending data to an edge computer and cloud services": "機器がエッジコンピューターとクラウドサービスにデータを送る図",
    "Original illustration of a connected vehicle": "コネクテッドカーのオリジナルイラスト",
    "Original illustration of factory machines and sensors": "工場の機械とセンサーのオリジナルイラスト",
    "Original illustration of connected sensors and devices": "接続されたセンサーと機器のオリジナルイラスト"
  }
};

  // Add translations for page titles, diagram labels, and messages generated by JavaScript.
  translations.fr["Choose language"] = "Choisir la langue";
  translations.es["Choose language"] = "Elegir idioma";
  translations.zh["Choose language"] = "选择语言";
  translations.ja["Choose language"] = "言語を選択";
  translations.fr["Edge Computing | Home"] = "Informatique en périphérie | Accueil";
  translations.fr["Edge Computing | How It Works"] = "Informatique en périphérie | Fonctionnement";
  translations.fr["Edge Computing | Applications"] = "Informatique en périphérie | Applications";
  translations.fr["Edge Computing | Knowledge Check"] = "Informatique en périphérie | Test";
  translations.fr["Edge Computing | Sources"] = "Informatique en périphérie | Sources";
  translations.es["Edge Computing | Home"] = "Computación perimetral | Inicio";
  translations.es["Edge Computing | How It Works"] = "Computación perimetral | Cómo funciona";
  translations.es["Edge Computing | Applications"] = "Computación perimetral | Aplicaciones";
  translations.es["Edge Computing | Knowledge Check"] = "Computación perimetral | Prueba";
  translations.es["Edge Computing | Sources"] = "Computación perimetral | Fuentes";
  translations.zh["Edge Computing | Home"] = "边缘计算 | 首页";
  translations.zh["Edge Computing | How It Works"] = "边缘计算 | 工作原理";
  translations.zh["Edge Computing | Applications"] = "边缘计算 | 应用";
  translations.zh["Edge Computing | Knowledge Check"] = "边缘计算 | 知识测验";
  translations.zh["Edge Computing | Sources"] = "边缘计算 | 资料来源";
  translations.ja["Edge Computing | Home"] = "エッジコンピューティング | ホーム";
  translations.ja["Edge Computing | How It Works"] = "エッジコンピューティング | 仕組み";
  translations.ja["Edge Computing | Applications"] = "エッジコンピューティング | 活用例";
  translations.ja["Edge Computing | Knowledge Check"] = "エッジコンピューティング | 理解度チェック";
  translations.ja["Edge Computing | Sources"] = "エッジコンピューティング | 参考資料";
  translations.fr["Video: IBM Technology — What is edge computing?"] = "Vidéo : IBM Technology — Qu’est-ce que l’informatique en périphérie ?";
  translations.es["Video: IBM Technology — What is edge computing?"] = "Vídeo: IBM Technology — ¿Qué es la computación perimetral?";
  translations.zh["Video: IBM Technology — What is edge computing?"] = "视频：IBM Technology — 什么是边缘计算？";
  translations.ja["Video: IBM Technology — What is edge computing?"] = "動画：IBM Technology — エッジコンピューティングとは？";
  translations.fr["IBM Technology: What Is Edge Computing?"] = "IBM Technology : Qu’est-ce que l’informatique en périphérie ?";
  translations.es["IBM Technology: What Is Edge Computing?"] = "IBM Technology: ¿Qué es la computación perimetral?";
  translations.zh["IBM Technology: What Is Edge Computing?"] = "IBM Technology：什么是边缘计算？";
  translations.ja["IBM Technology: What Is Edge Computing?"] = "IBM Technology：エッジコンピューティングとは？";
  translations.fr["Devices"] = "Appareils";
  translations.fr["Sensors / cameras"] = "Capteurs / caméras";
  translations.fr["Edge"] = "Périphérie";
  translations.fr["Local processing"] = "Traitement local";
  translations.fr["Cloud"] = "Nuage";
  translations.fr["Storage / analysis"] = "Stockage / analyse";
  translations.fr["A simplified edge computing system"] = "Un système simplifié d’informatique en périphérie";
  translations.fr["Some data is processed near where it is created."] = "Certaines données sont traitées près de leur source.";
  translations.es["Devices"] = "Dispositivos";
  translations.es["Sensors / cameras"] = "Sensores / cámaras";
  translations.es["Edge"] = "Perímetro";
  translations.es["Local processing"] = "Procesamiento local";
  translations.es["Cloud"] = "Nube";
  translations.es["Storage / analysis"] = "Almacenamiento / análisis";
  translations.es["A simplified edge computing system"] = "Un sistema simplificado de computación perimetral";
  translations.es["Some data is processed near where it is created."] = "Algunos datos se procesan cerca de donde se generan.";
  translations.zh["Devices"] = "设备";
  translations.zh["Sensors / cameras"] = "传感器 / 摄像头";
  translations.zh["Edge"] = "边缘";
  translations.zh["Local processing"] = "本地处理";
  translations.zh["Cloud"] = "云端";
  translations.zh["Storage / analysis"] = "存储 / 分析";
  translations.zh["A simplified edge computing system"] = "简化的边缘计算系统";
  translations.zh["Some data is processed near where it is created."] = "部分数据在产生位置附近进行处理。";
  translations.ja["Devices"] = "機器";
  translations.ja["Sensors / cameras"] = "センサー / カメラ";
  translations.ja["Edge"] = "エッジ";
  translations.ja["Local processing"] = "ローカル処理";
  translations.ja["Cloud"] = "クラウド";
  translations.ja["Storage / analysis"] = "保存 / 分析";
  translations.ja["A simplified edge computing system"] = "エッジコンピューティングの簡略図";
  translations.ja["Some data is processed near where it is created."] = "一部のデータは生成された場所の近くで処理されます。";
  translations.fr["Please answer all three questions before checking your score."] = "Veuillez répondre aux trois questions avant de vérifier votre résultat.";
  translations.es["Please answer all three questions before checking your score."] = "Responde las tres preguntas antes de comprobar tu puntuación.";
  translations.zh["Please answer all three questions before checking your score."] = "请先回答全部三个问题，再查看得分。";
  translations.ja["Please answer all three questions before checking your score."] = "得点を確認する前に、3つの質問すべてに回答してください。";
  translations.fr["Excellent! You scored {score} out of {total}."] = "Excellent ! Vous avez obtenu {score} sur {total}.";
  translations.es["Excellent! You scored {score} out of {total}."] = "¡Excelente! Has obtenido {score} de {total}.";
  translations.zh["Excellent! You scored {score} out of {total}."] = "太棒了！你得了 {score}/{total} 分。";
  translations.ja["Excellent! You scored {score} out of {total}."] = "すばらしい！{total}問中{score}問正解です。";
  translations.fr["You scored {score} out of {total}. Review the pages and try again."] = "Vous avez obtenu {score} sur {total}. Consultez les pages et réessayez.";
  translations.es["You scored {score} out of {total}. Review the pages and try again."] = "Has obtenido {score} de {total}. Repasa las páginas e inténtalo de nuevo.";
  translations.zh["You scored {score} out of {total}. Review the pages and try again."] = "你得了 {score}/{total} 分。请复习网页后再试一次。";
  translations.ja["You scored {score} out of {total}. Review the pages and try again."] = "{total}問中{score}問正解です。ページを復習して、もう一度試してください。";
  translations.fr["You scored 0 out of {total}. Try the quiz again after reviewing the website."] = "Vous avez obtenu 0 sur {total}. Consultez le site et réessayez.";
  translations.es["You scored 0 out of {total}. Try the quiz again after reviewing the website."] = "Has obtenido 0 de {total}. Repasa el sitio e inténtalo de nuevo.";
  translations.zh["You scored 0 out of {total}. Try the quiz again after reviewing the website."] = "你得了 0/{total} 分。复习网站内容后再试一次。";
  translations.ja["You scored 0 out of {total}. Try the quiz again after reviewing the website."] = "{total}問中0問正解です。サイトを復習して、もう一度試してください。";

  // Translations for the remaining date and image-credit descriptions on the Sources page.
  translations.fr["1 Oct. 2019"] = "1 oct. 2019";
  translations.es["1 Oct. 2019"] = "1 oct. 2019";
  translations.zh["1 Oct. 2019"] = "2019年10月1日";
  translations.ja["1 Oct. 2019"] = "2019年10月1日";
  translations.fr["original edge/cloud network diagram."] = "schéma original du réseau périphérie/nuage.";
  translations.es["original edge/cloud network diagram."] = "diagrama original de la red de perímetro/nube.";
  translations.zh["original edge/cloud network diagram."] = "原创边缘/云网络示意图。";
  translations.ja["original edge/cloud network diagram."] = "エッジ／クラウドネットワークのオリジナル図。";
  translations.fr["original connected-device illustration."] = "illustration originale d’appareils connectés.";
  translations.es["original connected-device illustration."] = "ilustración original de dispositivos conectados.";
  translations.zh["original connected-device illustration."] = "原创联网设备插图。";
  translations.ja["original connected-device illustration."] = "接続デバイスのオリジナルイラスト。";
  translations.fr["original connected-vehicle illustration."] = "illustration originale d’un véhicule connecté.";
  translations.es["original connected-vehicle illustration."] = "ilustración original de un vehículo conectado.";
  translations.zh["original connected-vehicle illustration."] = "原创联网汽车插图。";
  translations.ja["original connected-vehicle illustration."] = "コネクテッドカーのオリジナルイラスト。";
  translations.fr["original factory-sensor illustration."] = "illustration originale de capteurs d’usine.";
  translations.es["original factory-sensor illustration."] = "ilustración original de sensores de fábrica.";
  translations.zh["original factory-sensor illustration."] = "原创工厂传感器插图。";
  translations.ja["original factory-sensor illustration."] = "工場センサーのオリジナルイラスト。";


  // Match the complete text nodes as they appear after the inline links and code labels.
  translations.fr[", 1 Oct. 2019."] = ", 1 oct. 2019.";
  translations.es[", 1 Oct. 2019."] = ", 1 oct. 2019.";
  translations.zh[", 1 Oct. 2019."] = "，2019年10月1日。";
  translations.ja[", 1 Oct. 2019."] = "、2019年10月1日。";
  translations.fr["— original edge/cloud network diagram."] = "— schéma original du réseau périphérie/nuage.";
  translations.es["— original edge/cloud network diagram."] = "— diagrama original de la red de perímetro/nube.";
  translations.zh["— original edge/cloud network diagram."] = "— 原创边缘/云网络示意图。";
  translations.ja["— original edge/cloud network diagram."] = "— エッジ／クラウドネットワークのオリジナル図。";
  translations.fr["— original connected-device illustration."] = "— illustration originale d’appareils connectés.";
  translations.es["— original connected-device illustration."] = "— ilustración original de dispositivos conectados.";
  translations.zh["— original connected-device illustration."] = "— 原创联网设备插图。";
  translations.ja["— original connected-device illustration."] = "— 接続デバイスのオリジナルイラスト。";
  translations.fr["— original connected-vehicle illustration."] = "— illustration originale d’un véhicule connecté.";
  translations.es["— original connected-vehicle illustration."] = "— ilustración original de un vehículo conectado.";
  translations.zh["— original connected-vehicle illustration."] = "— 原创联网汽车插图。";
  translations.ja["— original connected-vehicle illustration."] = "— コネクテッドカーのオリジナルイラスト。";
  translations.fr["— original factory-sensor illustration."] = "— illustration originale de capteurs d’usine.";
  translations.es["— original factory-sensor illustration."] = "— ilustración original de sensores de fábrica.";
  translations.zh["— original factory-sensor illustration."] = "— 原创工厂传感器插图。";
  translations.ja["— original factory-sensor illustration."] = "— 工場センサーのオリジナルイラスト。";


  // Text used inside the original SVG illustrations. These are translated after
  // the SVG files are inlined so their labels participate in the normal language switch.
  const svgTranslations = {
    fr: {
      "Edge computing network diagram": "Schéma du réseau informatique en périphérie",
      "Devices send data to a nearby edge computer, which communicates with cloud services.": "Les appareils envoient des données à un ordinateur périphérique proche, qui communique avec des services infonuagiques.",
      "Devices": "Appareils", "Sensors / cameras": "Capteurs / caméras",
      "Edge computer": "Ordinateur périphérique", "Nearby processing": "Traitement à proximité",
      "Cloud": "Nuage", "Storage / analysis": "Stockage / analyse",
      "A simplified edge computing system": "Un système simplifié d’informatique en périphérie",
      "Connected devices illustration": "Illustration d’appareils connectés",
      "A central local network connects a phone, sensor, and computer.": "Un réseau local central relie un téléphone, un capteur et un ordinateur.",
      "Phone": "Téléphone", "Sensor": "Capteur", "Local network": "Réseau local",
      "Connected vehicle illustration": "Illustration d’un véhicule connecté",
      "A car with sensor signals above it.": "Une voiture avec des signaux de capteurs au-dessus.",
      "Local sensor processing": "Traitement local des capteurs",
      "Factory sensor illustration": "Illustration de capteurs d’usine",
      "A factory with connected machines and a sensor signal.": "Une usine avec des machines connectées et un signal de capteur.",
      "Machines monitored by local computers": "Machines surveillées par des ordinateurs locaux"
    },
    es: {
      "Edge computing network diagram": "Diagrama de red de computación perimetral",
      "Devices send data to a nearby edge computer, which communicates with cloud services.": "Los dispositivos envían datos a un ordenador perimetral cercano, que se comunica con servicios en la nube.",
      "Devices": "Dispositivos", "Sensors / cameras": "Sensores / cámaras",
      "Edge computer": "Ordenador perimetral", "Nearby processing": "Procesamiento cercano",
      "Cloud": "Nube", "Storage / analysis": "Almacenamiento / análisis",
      "A simplified edge computing system": "Un sistema simplificado de computación perimetral",
      "Connected devices illustration": "Ilustración de dispositivos conectados",
      "A central local network connects a phone, sensor, and computer.": "Una red local central conecta un teléfono, un sensor y un ordenador.",
      "Phone": "Teléfono", "Sensor": "Sensor", "Local network": "Red local",
      "Connected vehicle illustration": "Ilustración de un vehículo conectado",
      "A car with sensor signals above it.": "Un coche con señales de sensores encima.",
      "Local sensor processing": "Procesamiento local de sensores",
      "Factory sensor illustration": "Ilustración de sensores de fábrica",
      "A factory with connected machines and a sensor signal.": "Una fábrica con máquinas conectadas y una señal de sensor.",
      "Machines monitored by local computers": "Máquinas supervisadas por ordenadores locales"
    },
    zh: {
      "Edge computing network diagram": "边缘计算网络示意图",
      "Devices send data to a nearby edge computer, which communicates with cloud services.": "设备将数据发送到附近的边缘计算机，该计算机与云服务通信。",
      "Devices": "设备", "Sensors / cameras": "传感器 / 摄像头",
      "Edge computer": "边缘计算机", "Nearby processing": "就近处理",
      "Cloud": "云端", "Storage / analysis": "存储 / 分析",
      "A simplified edge computing system": "简化的边缘计算系统",
      "Connected devices illustration": "联网设备插图",
      "A central local network connects a phone, sensor, and computer.": "一个中央本地网络连接手机、传感器和计算机。",
      "Phone": "手机", "Sensor": "传感器", "Local network": "本地网络",
      "Connected vehicle illustration": "联网汽车插图",
      "A car with sensor signals above it.": "上方带有传感器信号的汽车。",
      "Local sensor processing": "传感器本地处理",
      "Factory sensor illustration": "工厂传感器插图",
      "A factory with connected machines and a sensor signal.": "一座配有联网机器和传感器信号的工厂。",
      "Machines monitored by local computers": "由本地计算机监控的机器"
    },
    ja: {
      "Edge computing network diagram": "エッジコンピューティングのネットワーク図",
      "Devices send data to a nearby edge computer, which communicates with cloud services.": "デバイスは近くのエッジコンピューターにデータを送り、そのコンピューターがクラウドサービスと通信します。",
      "Devices": "デバイス", "Sensors / cameras": "センサー / カメラ",
      "Edge computer": "エッジコンピューター", "Nearby processing": "近くでの処理",
      "Cloud": "クラウド", "Storage / analysis": "保存 / 分析",
      "A simplified edge computing system": "エッジコンピューティングの簡略システム",
      "Connected devices illustration": "接続デバイスのイラスト",
      "A central local network connects a phone, sensor, and computer.": "中央のローカルネットワークが電話、センサー、コンピューターを接続します。",
      "Phone": "電話", "Sensor": "センサー", "Local network": "ローカルネットワーク",
      "Connected vehicle illustration": "コネクテッドカーのイラスト",
      "A car with sensor signals above it.": "上部にセンサー信号がある車。",
      "Local sensor processing": "センサーのローカル処理",
      "Factory sensor illustration": "工場センサーのイラスト",
      "A factory with connected machines and a sensor signal.": "接続された機械とセンサー信号がある工場。",
      "Machines monitored by local computers": "ローカルコンピューターで監視される機械"
    }
  };

  Object.entries(svgTranslations).forEach(([language, entries]) => {
    Object.assign(translations[language], entries);
  });

  // Language codes, dropdown labels, and accessible language names.
  const languages = [
    { code: 'en', label: '🇬🇧 EN', name: 'English' },
    { code: 'fr', label: '🇫🇷 FR', name: 'Français' },
    { code: 'es', label: '🇪🇸 ES', name: 'Español' },
    { code: 'zh', label: '🇨🇳 ZH', name: '简体中文' },
    { code: 'ja', label: '🇯🇵 JA', name: '日本語' }
  ];
  // Keep the selected language between page visits and retain the original page title for translation.
  const storageKey = 'siteLanguage';
  const originalTitle = document.title;
  const normalize = value => value.replace(/\s+/g, ' ').trim();
  const textNodes = [];
  const attributeNodes = [];
  let currentLanguage = localStorage.getItem(storageKey) || 'en';
  if (!languages.some(language => language.code === currentLanguage)) currentLanguage = 'en';

  // Save the page's original text and accessibility attributes so switching languages never translates a translation.
  function collectOriginals() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const key = normalize(node.nodeValue);
      if (key) textNodes.push({ node, original: node.nodeValue, key });
    }
    document.querySelectorAll('[alt], [title], [aria-label]').forEach(element => {
      ['alt', 'title', 'aria-label'].forEach(attribute => {
        if (element.hasAttribute(attribute)) {
          attributeNodes.push({ element, attribute, original: element.getAttribute(attribute) });
        }
      });
    });
  }

  // Return the requested translation, or the English source text if one is unavailable.
  function translated(key, language = currentLanguage) {
    return language === 'en' ? key : ((translations[language] && translations[language][key]) || key);
  }

  // Apply the selected language to page text, accessibility labels, the document language, and the selector state.
  function applyLanguage(language) {
    currentLanguage = language;
    localStorage.setItem(storageKey, language);
    textNodes.forEach(({ node, original, key }) => {
      const leading = (original.match(/^\s*/) || [''])[0];
      const trailing = (original.match(/\s*$/) || [''])[0];
      node.nodeValue = leading + translated(key) + trailing;
    });
    attributeNodes.forEach(({ element, attribute, original }) => {
      element.setAttribute(attribute, translated(original));
    });
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : language;
    const active = languages.find(item => item.code === language);
    const trigger = document.getElementById('language-trigger');
    if (trigger) {
      trigger.innerHTML = '<svg class="language-globe-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"></path></svg><span>' + active.code.toUpperCase() + '</span>';
      const languagePrefix = ({ fr: 'Langue', es: 'Idioma', zh: '语言', ja: '言語' })[language] || 'Language';
      trigger.setAttribute('aria-label', languagePrefix + ': ' + active.name);
      trigger.setAttribute('title', active.name);
    }
    const menu = document.getElementById('language-menu');
    if (menu) menu.setAttribute('aria-label', translated('Choose language'));
    document.querySelectorAll('.language-option').forEach(option => {
      option.setAttribute('aria-checked', String(option.dataset.language === language));
    });
    document.title = translated(originalTitle);

    // The layout script updates this link with textContent, which replaces its original text node.
    // Update it directly whenever the language changes so it never remains in the previous language.
    const layoutToggle = document.getElementById('layout-toggle');
    if (layoutToggle) {
      const savedLayout = localStorage.getItem('layoutPreference');
      const activeLayout = savedLayout === 'mobile' || savedLayout === 'desktop'
        ? savedLayout
        : (window.matchMedia('(max-width: 760px)').matches ? 'mobile' : 'desktop');
      layoutToggle.textContent = translated(activeLayout === 'mobile' ? 'Desktop view' : 'Mobile view', language);
    }

    if (typeof window.siteLanguageChanged === 'function') window.siteLanguageChanged(language);
  }

  // Create the language dropdown and connect its selection, hover, click, and keyboard-focus behavior.
  function buildSelector() {
    const nav = document.querySelector('.site-header nav');
    if (!nav) return;
    const wrapper = document.createElement('div');
    wrapper.className = 'language-selector';
    wrapper.innerHTML = '<button type="button" id="language-trigger" class="language-trigger" aria-haspopup="true" aria-expanded="false"><svg class="language-globe-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"></path></svg><span>EN</span></button><div class="language-menu" id="language-menu" role="group" aria-label="Choose language"></div>';
    const menu = wrapper.querySelector('.language-menu');
    menu.setAttribute('aria-label', translated('Choose language'));
    languages.forEach(language => {
      const option = document.createElement('button');
      option.type = 'button';
      option.className = 'language-option';
      option.dataset.language = language.code;
      option.textContent = language.label;
      option.addEventListener('click', () => {
        applyLanguage(language.code);
        wrapper.classList.remove('open');
        wrapper.classList.add('selection-made');
        wrapper.querySelector('#language-trigger').setAttribute('aria-expanded', 'false');
      });
      menu.appendChild(option);
    });
    const trigger = wrapper.querySelector('#language-trigger');
    trigger.addEventListener('click', () => {
      wrapper.classList.remove('selection-made');
      const open = wrapper.classList.toggle('open');
      trigger.setAttribute('aria-expanded', String(open));
    });
    wrapper.addEventListener('mouseenter', () => {
      if (!wrapper.classList.contains('selection-made')) {
        wrapper.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
    wrapper.addEventListener('mouseleave', () => {
      wrapper.classList.remove('selection-made');
      wrapper.classList.remove('open');
      trigger.setAttribute('aria-expanded', 'false');
    });
    wrapper.addEventListener('focusout', event => {
      if (!wrapper.contains(event.relatedTarget)) {
        wrapper.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
    nav.insertBefore(wrapper, nav.querySelector('.theme-controls'));
  }

  // Inline the four local SVG illustrations so their internal labels can use the same
  // translation dictionary as the rest of the page. Failed requests leave the image intact.
  async function inlineSvgIllustrations() {
    const allowed = new Set([
      'edge-network.svg',
      'connected-devices.svg',
      'connected-car.svg',
      'factory-sensors.svg'
    ]);
    const images = Array.from(document.querySelectorAll('img[src]')).filter(image => {
      const filename = image.getAttribute('src').split('/').pop().split('?')[0];
      return allowed.has(filename);
    });
    await Promise.all(images.map(async image => {
      try {
        const response = await fetch(image.getAttribute('src'));
        if (!response.ok) return;
        const source = await response.text();
        const parsed = new DOMParser().parseFromString(source, 'image/svg+xml');
        const sourceSvg = parsed.documentElement;
        if (sourceSvg.localName !== 'svg' || parsed.querySelector('parsererror')) return;
        const svg = document.importNode(sourceSvg, true);
        if (image.className) svg.setAttribute('class', image.className);
        if (image.id) svg.id = image.id;
        if (image.getAttribute('style')) svg.setAttribute('style', image.getAttribute('style'));
        svg.setAttribute('role', 'img');
        if (image.getAttribute('alt')) svg.setAttribute('aria-label', image.getAttribute('alt'));
        svg.style.display = 'block';
        svg.style.width = '100%';
        svg.style.height = 'auto';
        svg.style.maxWidth = '100%';
        image.replaceWith(svg);
      } catch (error) {
        // Keep the original image if the SVG cannot be loaded or parsed.
      }
    }));
  }

  // Set up the page after its content is available, then apply the saved language.
  async function init() {
    await inlineSvgIllustrations();
    collectOriginals();
    buildSelector();
    window.siteTranslate = translated;
    applyLanguage(currentLanguage);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
