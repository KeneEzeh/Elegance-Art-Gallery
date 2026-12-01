import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import styled from "styled-components";
import { FaSearch } from "react-icons/fa";
import { toast } from "react-toastify";

const MIN_QUERY_LENGTH = 2;

const Search = () => {
	const navigate = useNavigate();
	const location = useLocation();
	const [params] = useSearchParams();
	const queryFromUrl = location.pathname === "/dashboard/search" ? params.get("q") ?? "" : "";
	const [term, setTerm] = useState(queryFromUrl);

	useEffect(() => {
		setTerm(queryFromUrl);
	}, [queryFromUrl]);

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const q = term.trim();
		if (q.length < MIN_QUERY_LENGTH) {
			toast.error("Enter at least 2 characters to search.");
			return;
		}
		navigate(`/dashboard/search?q=${encodeURIComponent(q)}`);
	};

	return (
		<SearchForm onSubmit={handleSubmit} role="search">
			<SearchInput
				type="search"
				name="q"
				value={term}
				onChange={(event: ChangeEvent<HTMLInputElement>) => setTerm(event.target.value)}
				placeholder="Search artworks, artists, categories"
				aria-label="Search artworks"
				autoComplete="off"
			/>
			<SearchButton type="submit" aria-label="Search">
				<FaSearch />
			</SearchButton>
		</SearchForm>
	);
};

const SearchForm = styled.form`
	position: relative;
	width: 30%;
	border-radius: 50px;

	@media (max-width: 768px) {
		width: auto;
		flex: 1;
	}
`;

const SearchInput = styled.input`
	width: 100%;
	padding: 8px 10px 8px 36px;
	border: 1px solid #ccc;
	border-radius: 16px;
	outline: none;

	@media (max-width: 768px) {
		width: 170px;
	}
`;

const SearchButton = styled.button`
	position: absolute;
	top: 1px;
	left: 2px;
	bottom: 1px;
	padding: 10px 3px 10px 10px;
	border: none;
	background: #fff;
	border-radius: 16px;
	color: #ccc;
	cursor: pointer;
`;

export default Search;
