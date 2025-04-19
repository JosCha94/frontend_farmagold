import type { Metadata } from "next";

export const generateMetadata = (): Metadata => {
	const pageTitle = "Libro de reclamaciones";
	const padeDescription =
		"Bienvenido al Libro de reclamaciones.";
	return {
		title: pageTitle,
		description: padeDescription,
	};
};
import Form from './sections/form'

export default function page() {
	return (
		<Form />
	)
}


