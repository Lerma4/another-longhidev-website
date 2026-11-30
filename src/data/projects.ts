export interface ProjectImage {
	src: string;
	alt: string;
	width: number;
	height: number;
}

export interface CaseStudy {
	description: string;
	platform: string;
	context: string[];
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
	image: string;
	imageWidth: number;
	imageHeight: number;
	preview: string;
	cover?: ProjectImage;
	theme: string;
	alt: string;
	year: number;
	caseStudy?: CaseStudy;
}

export const projects: Project[] = [
	{
		slug: "360-drone", name: "360 Drone", field: "Servizi per chi vola con i droni.", service: "Ecommerce",
		image: "/images/360-drone/home-mobile.webp", imageWidth: 460, imageHeight: 780, preview: "/images/360-drone/home-desktop.webp",
		cover: { src: "/images/360-drone/ecommerce-cover.svg", alt: "Illustrazione di pacchi ed etichette di spedizione", width: 900, height: 1125 },
		theme: "drone", alt: "Homepage di 360 Drone su mobile, con i pulsanti per verificare l’area di volo e parlare con un esperto", year: 2026,
		caseStudy: {
			description: "360 Drone è un ecommerce Shopify Hydrogen per servizi legati alle operazioni con i droni. Esplora la homepage, la scheda del servizio e la dashboard Shopify.",
			platform: "Shopify Hydrogen",
			context: [
				"Si può volare qui? 360 Drone porta online un servizio che verifica le aree di volo in Italia e chiarisce quali regole e permessi si applicano."
			],
			solution: [
				"Dalla homepage si arriva alla scheda del servizio. Si scelgono le zone da far verificare, si aggiungono i dettagli della missione e si vede il riepilogo prima del carrello."
			],
			services: ["Ecommerce headless", "Scheda servizio e varianti", "Carrello Shopify"],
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
		slug: "spazio-forma", name: "Spazio Forma", field: "Una mostra, anche online.", service: "Sito web",
		image: "/images/spazio-forma-mostra.jpg", imageWidth: 1122, imageHeight: 1402, preview: "/images/portfolio-forma.webp",
		theme: "forma", alt: "Galleria d’arte del concept Spazio Forma", year: 2026
	},
	{
		slug: "ordine", name: "Ordine", field: "Gli ordini, a colpo d’occhio.", service: "Gestionale",
		image: "/images/portfolio-ordine.webp", imageWidth: 1002, imageHeight: 490, preview: "/images/portfolio-ordine.webp",
		theme: "ordine", alt: "Interfaccia dimostrativa del gestionale Ordine", year: 2026
	}
];

export const caseStudyProjects = projects.filter(
	(project): project is Project & { caseStudy: CaseStudy } => project.caseStudy !== undefined
);
