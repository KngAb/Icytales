export type BlogCategory =
	| "All"
	| "Advices"
	| "Announcements"
	| "News"
	| "Consultation"
	| "Development";

export interface BlogPost {
	id: number;
	title: string;
	description: string;
	image: string;
	author: string;
	date: string;
	category: Exclude<BlogCategory, "All">;
	content: string[];
	quote?: string;
	tags?: string[];
}
