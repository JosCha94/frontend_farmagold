'use client'
import { useState } from 'react'
import IndentificacionConsumidor from './indentificacion-consumidor'
import IndentificacionBien from './indentificacion-bien'
import Detalle from './detalle'

export default function Form() {


	const [formLibro, setFormLibro] = useState<{ [key: string]: string | null }>({});

	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		const { id, value } = e.target;

		// Para otros tipos de inputs, almacenamos el valor
		setFormLibro((prev) => ({
			...prev,
			[id]: value,
		}));
	};

	const handleSelectChange = (id: string, value: string) => {
		// Simula un evento de cambio para `handleInputChange`
		handleInputChange({
			target: {
				id,
				value,
			},
		} as React.ChangeEvent<HTMLInputElement>)
	}

	const handleGuardar = () => {
		try {

			// console.log('Datos guardados con éxito:', formLibro);
			alert('Datos guardados con éxito');
		} catch (error) {
			console.error('Error al guardar los datos:', error);
			alert('Hubo un error al guardar los datos');
		}
	};

	const handleAdultoChange = (value: string) => {
		if (value === 'no') {
			setFormLibro((prev) => {
				return Object.fromEntries(Object.entries(prev).filter(([key]) => key !== 'telefono'));

			});
		}
		if (value === 'si') {
			setFormLibro((prev) => {
				return Object.fromEntries(Object.entries(prev).filter(([key]) => key !== 'nombres-apoderado'));
			});
			setFormLibro((prev) => {
				return Object.fromEntries(Object.entries(prev).filter(([key]) => key !== 'direccion-apoderado'));
			});
			setFormLibro((prev) => {
				return Object.fromEntries(Object.entries(prev).filter(([key]) => key !== 'telefono-apoderado'));
			});
		}
	}

	return (
		<section className="container mt-86 py-60">
			<div>
				<h1 className="font-STIXGeneral font-bold text-green text-45">Libro de reclamos</  h1>
				<p className="font-SourceSansPro font-semibold text-22 mt-20 text-green">Lorem   ipsum  dolor sit amet consectetur. Nullam nisi cursus vulputate facilisis tempus   aliquam. Arcu  mauris congue metus arcu pulvinar venenatis neque quis varius.   Pretium viverra id  varius consectetur sit fusce. Enim mi viverra eget eros nam.</p>
			</div>
			<form onSubmit={(event) => {
				event.preventDefault();
				handleGuardar();
			}}>
				<IndentificacionConsumidor formLibro={formLibro} handleInputChange={handleInputChange} handleSelectChange={handleSelectChange} handleAdultoChange={handleAdultoChange} />
				<IndentificacionBien handleInputChange={handleInputChange} handleSelectChange={handleSelectChange} />
				<Detalle handleInputChange={handleInputChange} />
			</form>
		</section>
	)
}