import React from "react";
import { useState } from "react";
//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component
const Home = () => {

	const [getelement, setGetelement] = useState('')
	const [list, setList] = useState([])

	const gettingelem = (event) => {
		setGetelement(event.target.value)

	}

	const handleKeyDown = (event) => {
		// Verifica si la tecla presionada es "Enter" (código 'Enter' o 13)
		if (event.key === 'Enter') {
			// Llama a la función que guarda la tarea
			clicksubmit();
		}
	}

	const clicksubmit = () => {
		if (getelement.trim() === '') {
			return;
		}

		// Actualiza el estado de la lista creando un nuevo array
		setList([
			...list,
			getelement.trim()
		]);

		// Limpia el input
		setGetelement('');
	}

	const eliminarPorValor = (valorAEliminar) => {
		setList(prevItems => {
			// 1. Usa filter() para excluir el elemento cuyo valor coincide
			return prevItems.filter(item => item !== valorAEliminar);
		});
	};

	const numOfitems = (list) => {
		if (list.length === 1) {
			return ('1 Task')
		} else if (list.length > 1) {
			return (list.length + ' Tasks')
		} else {
			return ('0 Tasks')

		}
	}




	return (
		<div className="text-center mt-4">
			<div>
				<h1>TODOS</h1>
			</div>
			<div className="container" style={{ width: "35rem" }}>
				<input type="email" className="form-control bg-secondary-subtle" value={getelement} onChange={gettingelem} onKeyDown={handleKeyDown} placeholder="What needs to be done?" />
				<div className="card bg-secondary-subtle" style={{ width: "18rem;" }}>
					<ul className="list-group list-group-flush no-bullets">
						{list.map((item, index) => (
							<li className='list-group-item list-item-with-delete bg-secondary-subtle' key={index}>
								<div className="d-flex justify-content-between align-items-center w-100">
									<span>{item}</span>
									<button type="button" className="btn-close" aria-label="Close" onClick={()=> eliminarPorValor(item)}></button>
								</div>
							</li>
						))}
					</ul>
					<div className="card-footer bg-secondary-subtle text-start">
						{numOfitems(list)}
					</div>
				</div>
			</div>

		</div>
	);
};

export default Home;