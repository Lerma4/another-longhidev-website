import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import test from "node:test";
import { projects, caseStudyProjects } from "../src/data/projects.ts";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const home = await read("../dist/client/index.html");
const drone = await read("../dist/client/progetti/360-drone/index.html");
const mg = await read("../dist/client/progetti/mg-architettura/index.html");
const convito = await read("../dist/client/progetti/convito/index.html");

test("all three portfolio projects link to a detail page", async () => {
	assert.deepEqual(caseStudyProjects.map((project) => project.slug), ["360-drone", "mg-architettura", "convito"]);
	assert.match(home, /href="\/progetti\/360-drone\/"/);
	assert.match(home, /aria-label="Scopri il progetto 360 Drone"/);
	assert.match(home, /\/360-drone\/ecommerce-cover\.svg/);
	assert.match(home, /\/360-drone\/home-desktop\.webp/);
	assert.match(home, /href="\/progetti\/mg-architettura\/"/);
	assert.match(home, /aria-label="Scopri il progetto MG Architettura"/);
	assert.match(home, /href="\/images\/mg-architettura\/home-desktop\.webp"/);
	assert.match(home, /src="\/images\/mg-architettura\/architecture-cover\.svg"/);
	assert.match(home, /href="\/progetti\/convito\/"/);
	assert.match(home, /aria-label="Scopri il progetto Convito"/);
	assert.match(home, /src="\/images\/convito\/seating-cover\.svg"/);
	assert.match(home, /href="\/images\/convito\/invitati\.webp"/);
	assert.match(home, /<p id="project-description-2"[^>]*>Gestionale<\/p>/);
	assert.doesNotMatch(home, /href="\/progetti\/(spazio-forma|ordine)\//);
	for (const slug of ["spazio-forma", "ordine"]) {
		await assert.rejects(access(new URL(`../dist/client/progetti/${slug}/index.html`, import.meta.url)));
	}
});

test("the shared template renders the 360 Drone case study and local media", () => {
	assert.match(drone, /<html lang="it"[^>]*>/);
	assert.match(drone, /<title>360 Drone/);
	assert.match(drone, /<h1[^>]*>360 Drone/);
	assert.match(drone, /Prima del decollo\./);
	assert.match(drone, /Dalla mappa al carrello\./);
	assert.match(drone, /href="\/#portfolio"/);
	assert.match(drone, /href="\/#contatto"/);
	assert.match(drone, /linkedin\.com\/in\/lorenzo-longhi-392a29211\//);
	assert.doesNotMatch(drone, /hyperframes-player|id="contact-form"/);
	assert.match(drone, /class="project-hero-media"[^>]*>\s*<img[^>]+src="\/images\/360-drone\/home-mobile\.webp"/);
	assert.doesNotMatch(drone, /ecommerce-cover\.svg/);
	const project = caseStudyProjects[0];
	const media = [
		{ src: project.image, alt: project.alt },
		project.caseStudy.showcase,
		project.caseStudy.detail.image
	];
	for (const { src, alt } of media) {
		assert.ok(drone.includes(src));
		assert.ok(drone.includes(alt));
	}
	assert.doesNotMatch(drone, /(?:admin\.shopify\.com|\.o2\.myshopify\.dev)/i);
});

test("MG Architettura opens with the mobile homepage and uses public WordPress screens", () => {
	assert.match(mg, /<h1[^>]*>MG Architettura/);
	assert.match(mg, /Sito web · WordPress/);
	assert.match(mg, /class="project-hero-media"[^>]*>\s*<img[^>]+src="\/images\/mg-architettura\/home-mobile\.webp"/);
	assert.match(mg, /href="\/images\/mg-architettura\/progetti\.webp"/);
	assert.match(mg, /href="\/images\/mg-architettura\/servizi\.webp"/);
	assert.doesNotMatch(mg, /Shopify|dashboard|architecture-cover\.svg|wp-admin/i);
});

test("Convito shows admin-only screenshots and mentions the wedding site once", () => {
	assert.match(convito, /class="project-status"[^>]*>Gestionale<\/p>/);
	assert.doesNotMatch(convito, /\bconcept\b/i);
	assert.match(convito, /class="project-hero-media"[^>]*>\s*<img[^>]+src="\/images\/convito\/invitati-mobile\.webp"/);
	assert.deepEqual([...convito.matchAll(/<img[^>]+src="(\/images\/convito\/[^" ]+)"/g)].map(([, src]) => src), [
		"/images/convito/invitati-mobile.webp", "/images/convito/cucina.webp", "/images/convito/tavoli.webp"
	]);
	assert.equal([...convito.matchAll(/sito personalizzato/gi)].length, 1);
	assert.match(convito, /dati sono dimostrativi/i);
});

test("project navigation has floating controls and reuses the home contact button", () => {
	assert.doesNotMatch(drone, /class="project-nav"|class="project-logo"/);
	assert.match(drone, /class="back-link" href="\/#portfolio"/);
	assert.match(drone, /class="site-header" href="\/#contatto"/);
	assert.match(drone, /class="header-star"/);
	assert.match(home, /class="header-star"/);
});

test("project slugs are unique and all referenced media exist", async () => {
	assert.equal(new Set(projects.map((project) => project.slug)).size, projects.length);
	for (const project of projects) {
		assert.match(project.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
		const assets = [project.image, project.preview];
		if (project.cover) assets.push(project.cover.src);
		if (project.caseStudy) assets.push(project.caseStudy.showcase.src, project.caseStudy.detail.image.src);
		for (const asset of assets) await access(new URL(`../public${asset}`, import.meta.url));
	}
});
