export interface ProjectImage {
	src: string;
	alt: string;
	width: number;
	height: number;
}

export interface CaseStudy {
	description: string;
	platform?: string;
	contextTitle: string;
	context: string[];
	solutionTitle: string;
	solution: string[];
	services: string[];
	showcase: ProjectImage & { caption: string };
	detail: { title: string; text: string; image: ProjectImage & { caption: string } };
}

export interface Project {
	slug: string;
	name: string;
	field: string;
	service: string;
	serviceDescription: string;
	image: string;
	imageWidth: number;
	imageHeight: number;
	preview: string;
	cover?: ProjectImage;
	theme: string;
	alt: string;
	caseStudy?: CaseStudy;
}

export const projects: Project[] = [
	{
		slug: "360-drone", name: "360 Drone", field: "Servizi per chi vola con i droni.", service: "Ecommerce",
		serviceDescription: "Un ecommerce su misura per vendere i tuoi prodotti e servizi online.",
		image: "/images/360-drone/home-mobile.webp", imageWidth: 460, imageHeight: 780, preview: "/images/360-drone/home-desktop.webp",
		cover: { src: "/images/360-drone/ecommerce-cover.svg", alt: "Illustrazione di pacchi ed etichette di spedizione", width: 900, height: 1125 },
		theme: "drone", alt: "Homepage di 360 Drone su mobile, con i pulsanti per verificare l’area di volo e parlare con un esperto",
		caseStudy: {
			description: "Scopri l’ecommerce Shopify Hydrogen di 360 Drone: dalla verifica delle aree di volo alla scelta delle zone, fino al carrello.",
			platform: "Shopify Hydrogen",
			contextTitle: "Prima del decollo.",
			context: [
				"Si può volare qui? 360 Drone porta online un servizio che verifica le aree di volo in Italia e chiarisce quali regole e permessi si applicano."
			],
			solutionTitle: "Dalla mappa al carrello.",
			solution: [
				"Ho progettato l’esperienza e l’interfaccia e sviluppato l’ecommerce, occupandomi del sito, dei prodotti e della configurazione dei metodi di pagamento.",
				"Dalla homepage si arriva alla scheda del servizio. Si scelgono le zone da far verificare, si aggiungono i dettagli della missione e si vede il riepilogo prima del carrello."
			],
			services: ["UI e UX", "Sviluppo Shopify Hydrogen", "Prodotti e pagamenti"],
			showcase: {
				src: "/images/360-drone/storefront.webp", alt: "Scheda Valutazione zona di volo su desktop, con mappa D-Flight e selezione del numero di zone",
				width: 1345, height: 830,
				caption: "La scheda servizio su desktop: si sceglie quante zone far valutare prima di passare al carrello."
			},
			detail: {
				title: "Dietro la vetrina.",
				text: "La vetrina gira su Shopify Oxygen. Dalla dashboard si controllano le pubblicazioni e si tengono separate le prove dalla versione in uso.",
				image: {
					src: "/images/360-drone/dashboard.webp", alt: "Dashboard Shopify Hydrogen con lo stato delle distribuzioni negli ambienti Production e Staging",
					width: 1440, height: 800,
					caption: "Dashboard Shopify Hydrogen. Domini, riferimenti alle distribuzioni e dati dei collaboratori sono oscurati."
				}
			}
		}
	},
	{
		slug: "mg-architettura", name: "MG Architettura", field: "Uno studio, i suoi progetti.", service: "Sito web",
		serviceDescription: "Un sito web per presentare la tua attività e mostrare i tuoi lavori.",
		image: "/images/mg-architettura/home-mobile.webp", imageWidth: 430, imageHeight: 800, preview: "/images/mg-architettura/home-desktop.webp",
		cover: { src: "/images/mg-architettura/architecture-cover.svg", alt: "Maquette di due pareti ad arco in tonalità calde", width: 900, height: 1125 },
		theme: "architettura", alt: "Homepage mobile di MG Architettura con il monogramma dello studio e il menu",
		caseStudy: {
			description: "Il sito WordPress di MG Architettura, studio di Genova: scopri la galleria dei progetti, i filtri per categoria e le pagine dei servizi.",
			platform: "WordPress",
			contextTitle: "Lo studio e i suoi lavori.",
			context: ["MG Architettura è lo studio genovese fondato da Marco Ghibaudo. Il sito presenta il team e raccoglie lavori per residenze, locali pubblici e impianti sportivi."],
			solutionTitle: "Dalla homepage ai progetti.",
			solution: ["La homepage mette in evidenza alcuni lavori. Nella galleria si possono filtrare i progetti per categoria; una sezione separata spiega i servizi dello studio."],
			services: ["Sito WordPress", "Galleria filtrabile", "Pagine dei servizi"],
			showcase: {
				src: "/images/mg-architettura/progetti.webp", alt: "Pagina Progetti con filtri per categoria e fotografie dei lavori",
				width: 1440, height: 900,
				caption: "La galleria Progetti, con filtri per residenze, attività commerciali e altre tipologie di intervento."
			},
			detail: {
				title: "I servizi, uno per uno.",
				text: "Dalla progettazione alle pratiche catastali, ogni voce rimanda alla pagina del servizio.",
				image: {
					src: "/images/mg-architettura/servizi.webp", alt: "Pagina Servizi con l’elenco delle prestazioni dello studio",
					width: 1440, height: 900,
					caption: "La pagina Servizi dello studio su desktop."
				}
			}
		}
	},
	{
		slug: "convito", name: "Convito", field: "Ogni ospite, al suo posto.", service: "Gestionale",
		serviceDescription: "Un gestionale su misura per organizzare le informazioni e il lavoro di ogni giorno.",
		image: "/images/convito/invitati-mobile.webp", imageWidth: 430, imageHeight: 748, preview: "/images/convito/invitati.webp",
		cover: { src: "/images/convito/seating-cover.svg", alt: "Piantina stampata della sala e segnaposto color vinaccia", width: 900, height: 1125 },
		theme: "convito", alt: "Vista mobile di Convito: conferme, tavoli ed esigenze alimentari nella lista invitati",
		caseStudy: {
			description: "Scopri Convito, il gestionale per matrimoni che raccoglie le conferme degli invitati, le esigenze alimentari e i posti ai tavoli.",
			contextTitle: "Chi viene, chi deve ancora rispondere.",
			context: ["Convito è pensato per chi organizza matrimoni. Per chiudere la lista del ricevimento bisogna sapere chi ha confermato, chi non partecipa e chi deve ancora rispondere."],
			solutionTitle: "La stessa lista, dalla cucina alla sala.",
			solution: ["La scheda di ogni invitato riunisce conferma, esigenze alimentari e posto a sedere. Il riepilogo per la cucina distingue allergie, intolleranze e preferenze e mette in evidenza chi non ha ancora un tavolo.", "È previsto anche un sito personalizzato per il matrimonio."],
			services: ["Conferme e rinunce", "Esigenze alimentari", "Tavoli e posti"],
			showcase: {
				src: "/images/convito/cucina.webp", alt: "Riepilogo cucina con nove segnalazioni e un’ospite senza tavolo",
				width: 1280, height: 860,
				caption: "Il riepilogo per la cucina mostra le esigenze degli ospiti confermati e, quando già assegnato, il loro tavolo."
			},
			detail: {
				title: "Otto ospiti ancora da sistemare.",
				text: "Nell’esempio, 104 persone hanno confermato e 96 hanno già un posto. La piantina mostra la capienza dei 12 tavoli, i posti liberi e i nomi degli ospiti del tavolo selezionato.",
				image: {
					src: "/images/convito/tavoli.webp", alt: "Piantina di dodici tavoli con posti liberi e assegnati, e lista dei sei ospiti al tavolo 06",
					width: 1280, height: 860,
					caption: "Piantina del ricevimento di Sofia e Matteo, con il tavolo 06 selezionato. Nomi e dati sono dimostrativi."
				}
			}
		}
	}
];

export const caseStudyProjects = projects.filter(
	(project): project is Project & { caseStudy: CaseStudy } => project.caseStudy !== undefined
);
