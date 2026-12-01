import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import styled from "styled-components";
import { attachCheckoutShipping, fetchShippingBook, SavedShippingAddress } from "../../../api/user";
import { useDispatch, useSelector } from "react-redux";
import BeatLoader from "react-spinners/BeatLoader";

export type AddressData = {
	address: string;
	state: string;
	zipcode: string;
};

const NEW_ADDRESS = "new";

const emptyAddress: AddressData = {
	address: "",
	state: "",
	zipcode: "",
};

const hasAddress = (value: AddressData | null): value is AddressData =>
	Boolean(value?.address?.trim() && value?.state?.trim() && value?.zipcode?.trim());

const Shipping = () => {
	const loader = useSelector((state: { user: { loading: boolean } }) => state.user.loading);
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const { atId } = useParams();
	const [savedAddresses, setSavedAddresses] = useState<SavedShippingAddress[]>([]);
	const [selectedId, setSelectedId] = useState(NEW_ADDRESS);
	const [saveToBook, setSaveToBook] = useState(true);
	const [formDetails, setFormDetails] = useState<AddressData>(emptyAddress);

	useEffect(() => {
		void fetchShippingBook()
			.then((addresses) => {
				setSavedAddresses(addresses);
				const defaultAddress = addresses.find((entry) => entry.isDefault) ?? addresses[0];
				if (defaultAddress) {
					setSelectedId(defaultAddress.id);
				}
			})
			.catch((error) => {
				console.error("Unable to load saved addresses:", error);
			});
	}, []);

	const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
		const { name, value } = e.target;
		setFormDetails({ ...formDetails, [name]: value });
		if (selectedId !== NEW_ADDRESS) {
			setSelectedId(NEW_ADDRESS);
		}
	};

	const handleSubmit = (e: FormEvent<HTMLButtonElement>) => {
		e.preventDefault();
		if (!atId) {
			toast.error("Missing artwork for this order.");
			return;
		}

		const usingSaved = selectedId !== NEW_ADDRESS;
		const saved = savedAddresses.find((entry) => entry.id === selectedId);
		const payload = usingSaved && saved ? saved : formDetails;

		if (!hasAddress(payload)) {
			toast.error("Enter a shipping address or select a saved address.");
			return;
		}

		attachCheckoutShipping(
			usingSaved
				? { artworkId: atId, addressId: selectedId }
				: {
						artworkId: atId,
						address: payload.address,
						state: payload.state,
						zipcode: payload.zipcode,
						saveToBook,
					},
			dispatch
		).then((res) => {
			if (!res) {
				toast.error("Unable to save shipping details. Please try again.");
				return;
			}
			if (res.data.error) {
				toast.error(res.data.error);
				return;
			}
			if (res.status === 200) {
				toast.success(res.data.message);
				navigate("/dashboard/order");
			}
		});
	};

	const usingSaved = selectedId !== NEW_ADDRESS;
	const selectedAddress = savedAddresses.find((entry) => entry.id === selectedId);
	const formValue = usingSaved && selectedAddress ? selectedAddress : formDetails;

	return (
		<Main>
			{savedAddresses.length > 0 && (
				<>
					<h3>Saved addresses</h3>
					{savedAddresses.map((entry) => (
						<Address key={entry.id}>
							<input
								type="radio"
								id={`saved-${entry.id}`}
								name="shippingChoice"
								checked={selectedId === entry.id}
								onChange={() => setSelectedId(entry.id)}
							/>
							<label htmlFor={`saved-${entry.id}`}>
								<h4>{entry.address}</h4>
								<p>
									{entry.state} {entry.zipcode}
									{entry.isDefault ? " · Default" : ""}
								</p>
							</label>
						</Address>
					))}
					<Address>
						<input
							type="radio"
							id="newAddress"
							name="shippingChoice"
							checked={selectedId === NEW_ADDRESS}
							onChange={() => setSelectedId(NEW_ADDRESS)}
						/>
						<label htmlFor="newAddress">
							<h4>Ship to a different address</h4>
						</label>
					</Address>
				</>
			)}
			<h3 style={{ paddingTop: savedAddresses.length ? "15px" : "0" }}>
				{savedAddresses.length ? "New address" : "Add shipping address"}
			</h3>
			<div style={{ paddingTop: "15px" }}>
				<Label>Address</Label>
				<Input2
					id="address"
					name="address"
					value={formValue.address}
					onChange={handleInputChange}
					placeholder="Street address"
					required={!usingSaved}
				/>
			</div>
			<div>
				<Label>State</Label>
				<Input
					id="state"
					name="state"
					value={formValue.state}
					onChange={handleInputChange}
					placeholder="Lagos"
					required={!usingSaved}
				/>
			</div>
			<div>
				<Label>Zip Code</Label>
				<Input
					id="zipcode"
					name="zipcode"
					value={formValue.zipcode}
					onChange={handleInputChange}
					placeholder="106778"
					required={!usingSaved}
				/>
			</div>
			{!usingSaved && (
				<Address>
					<input
						type="checkbox"
						id="saveToBook"
						name="saveToBook"
						checked={saveToBook}
						onChange={(event) => setSaveToBook(event.target.checked)}
					/>
					<label htmlFor="saveToBook">
						<h4>Save this address for next time</h4>
					</label>
				</Address>
			)}
			<Button onClick={handleSubmit} type="submit">
				<BeatLoader color="white" loading={loader} size={20} aria-label="Loading Spinner" data-testid="loader" />
				{loader ? "" : "Save Address"}
			</Button>
		</Main>
	);
};

const Main = styled.div`
	display: flex;
	flex-direction: column;
	gap: 10px;
	width: 100%;
`;

const Address = styled.div`
	width: 100%;
	padding: 8px 10px;
	background-color: #f9f5f5;
	border-radius: 10px;
	display: flex;
	align-items: flex-start;
	gap: 10px;

	label {
		cursor: pointer;
	}

	h4 {
		margin: 0;
		font-size: 14px;
	}

	p {
		margin: 4px 0 0;
		font-size: 13px;
		color: #667085;
	}
`;

const Label = styled.label`
	margin-bottom: 6px;
	display: block;
`;

const Input = styled.input`
	width: 100%;
	height: 40px;
	padding: 6px;
	margin-bottom: 10px;
	border: 1px solid #ccc;
	border-radius: 4px;
`;

const Input2 = styled.textarea`
	width: 100%;
	height: 70px;
	padding: 6px;
	margin-bottom: 10px;
	border: 1px solid #ccc;
	border-radius: 4px;
`;

const Button = styled.button`
	width: 100%;
	padding: 10px;
	border: none;
	border-radius: 16px;
	background-color: #0000cd;
	color: #fff;
	cursor: pointer;
`;

export default Shipping;
