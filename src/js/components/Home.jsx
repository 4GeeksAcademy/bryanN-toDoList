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




	return (
		<div className="text-center mt-4">
			<div>
				<h1>TODOS</h1>
			</div>
			<div className="container">
				<input type="email" className="form-control bg-secondary-subtle" value={getelement} onChange={gettingelem} placeholder="What needs to be done?" />
				<button onClick={clicksubmit}>
					Procesar al Dar Click
				</button>
				<div className="card bg-secondary-subtle" style={{ width: "18rem" }}>
					<ul className="list-group list-group-flush no-bullets">
						{list.map((item, index) => (
							<li>{item}</li>
						))}
					</ul>
					<div className="card-footer bg-secondary-subtle text-start">
						Card footer
						{getelement}
					</div>
				</div>
			</div>

		</div>
	);
};

export default Home;