import React, { useEffect, useRef, useState } from "react";
import usePlacesAutocomplete, { getGeocode } from "use-places-autocomplete";

export const InputCep = ({
	name = "cep",
	label = "CEP",
	required = false,
	handleChange = () => {},
	defaultValue = "",
	showError = false,
	handleClearForm = null,
	setShowError = () => {},
}) => {
	const {
		value,
		suggestions: { status, data },
		setValue,
		clearSuggestions,
	} = usePlacesAutocomplete({
		requestOptions: {
			language: "pt_BR",
			region: "br",
			componentRestrictions: { country: "br" },
		},
	});

	const [isTyping, setIsTyping] = useState(false);
	const [isFocused, setIsFocused] = useState(false);
	const typingDelay = 500;
	const containerRef = useRef(null);
	let typingTimeout;

	const handleClickOutside = (event) => {
		if (containerRef.current && !containerRef.current.contains(event.target)) {
			clearSuggestions();
			setIsFocused(false);
		}
	};

	const getAdrres = (type, components) => {
		return (
			components?.find((cp) => cp.types?.includes(type)) || {
				long_name: "",
				short_name: "",
			}
		);
	};

	const mapAddressComponents = (components) => ({
		endereco: getAdrres("route", components).long_name,
		bairro: getAdrres("sublocality_level_1", components).long_name,
		municipio: getAdrres("administrative_area_level_2", components).long_name,
		uf: getAdrres("administrative_area_level_1", components).short_name,
		cep: getAdrres("postal_code", components).long_name,
	});

	const handleClear = () => {
		setValue("");
		if (typeof handleClearForm === "function") {
			handleClearForm();
		}
	};

	//72236800

	const handleSelect = async (address) => {
		setValue(address, false);
		clearSuggestions();
		setIsFocused(false);

		try {
			const results = await getGeocode({ address });

			console.log({ results });

			const place = results?.[0];
			const mappedAddress = mapAddressComponents(
				place?.address_components || [],
			);

			Object.entries(mappedAddress).forEach(([key, value]) => {
				handleChange({ name: key, value });
			});

			setShowError((prevState) => ({ ...prevState, cep: false }));
		} catch (error) {
			console.error("Erro ao obter geocodificação:", error);
		}
	};

	const formatCEP = (cep) => {
		const cleaned = (cep || "").replace(/\D/g, "").slice(0, 8);
		return cleaned.length <= 5
			? cleaned
			: `${cleaned.slice(0, 5)}-${cleaned.slice(5)}`;
	};

	const handleInputChange = (e) => {
		clearTimeout(typingTimeout);
		const newValue = e.target.value.replace(/\D/g, "");
		setValue(newValue);

		setIsTyping(true);
		typingTimeout = setTimeout(() => {
			setIsTyping(false);
		}, typingDelay);
	};

	useEffect(() => {
		if (defaultValue) {
			setValue(defaultValue);
			clearSuggestions();
		}
	}, [defaultValue]);

	useEffect(() => {
		if (isFocused && value?.length > 5 && status === "ZERO_RESULTS") {
			setShowError((prevState) => ({ ...prevState, cep: true }));
		} else if (isFocused && status === "OK") {
			setShowError((prevState) => ({ ...prevState, cep: false }));
		}
	}, [value, status, isFocused]);

	useEffect(() => {
		document.addEventListener("mousedown", handleClickOutside);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, []);

	console.log(data);

	return (
		<div
			className="d-flex flex-wrap gap-5 un-input-cep-global"
			ref={containerRef}
		>
			<div className="container-textfield w-100">
				<div className="w-100">
					<div className="d-flex justify-content-between">
						<label htmlFor={name}>
							{label}
							{required && <span>*</span>}
						</label>
						<a
							className="cep-nao-encontrado"
							href="https://buscacepinter.correios.com.br/app/endereco/index.php"
							target="_blank"
							rel="noopener noreferrer"
						>
							Não sabe o CEP?
						</a>
					</div>
					<div className="input-wrapper position-relative">
						<input
							className="w-100"
							value={formatCEP(value)}
							onChange={handleInputChange}
							onFocus={() => setIsFocused(true)}
							onBlur={() => setTimeout(() => setIsFocused(false), 150)}
							placeholder="00000-000"
						/>
						{isTyping && (
							<div className="container-loading position-absolute">
								<div className="loading" />
							</div>
						)}
						{isFocused && status === "OK" && (
							<ul className="container-result w-100">
								{data.map((suggestion) => (
									<li
										className="options"
										key={suggestion.place_id}
										onClick={() => handleSelect(suggestion.description)}
									>
										{suggestion.description}
									</li>
								))}
							</ul>
						)}
					</div>
					<div
						className={`cep-erro ${
							showError ? "visible" : "invisible"
						} d-flex align-items-center gap-1`}
					>
						<span className="material-symbols-outlined position-static">
							error
						</span>
						<span>Insira um cep válido.</span>
					</div>
				</div>
			</div>
			<div className="d-flex align-items-center limpar-form">
				<div className="d-flex align-items-center" onClick={handleClear}>
					<span className="material-symbols-outlined position-static">
						delete
					</span>
					<span>Limpar endereço</span>
				</div>
			</div>
		</div>
	);
};
