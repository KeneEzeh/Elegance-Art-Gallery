import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import styled from "styled-components";
import { FaSearch } from "react-icons/fa";
import { toast } from "react-toastify";
import { breakpoint, color, font, radius, space } from "../../../styles/tokens";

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
				<FaSearch aria-hidden="true" />
			</SearchButton>
		</SearchForm>
	);
};

const SearchForm = styled.form`
	position: relative;
	width: 30%;
	min-width: 10rem;

	@media (max-width: ${breakpoint.desktop - 1}px) {
		width: auto;
		flex: 1;
		min-width: 0;
	}
`;

const SearchInput = styled.input`
	width: 100%;
	padding: ${space.sm} ${space.md} ${space.sm} 2.25rem;
	border: 1px solid ${color.border};
	border-radius: ${radius.md};
	background: ${color.white};
	color: ${color.charcoal};
	font-family: ${font.body};
	font-size: ${font.size.sm};

	&::placeholder {
		color: ${color.muted};
	}

	&:focus {
		outline: 2px solid ${color.gold};
		outline-offset: 2px;
		border-color: ${color.gold};
	}

	@media (max-width: ${breakpoint.desktop - 1}px) {
		width: 100%;
	}
`;

const SearchButton = styled.button`
	position: absolute;
	top: 1px;
	left: 2px;
	bottom: 1px;
	padding: ${space.sm} ${space.sm} ${space.sm} ${space.md};
	border: none;
	background: transparent;
	border-radius: ${radius.md};
	color: ${color.muted};
	cursor: pointer;

	&:focus-visible {
		outline: 2px solid ${color.gold};
		outline-offset: 2px;
	}
`;

export default Search;
