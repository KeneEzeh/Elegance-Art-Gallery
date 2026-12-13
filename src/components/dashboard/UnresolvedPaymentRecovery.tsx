import { UNCONFIRMED_PAYMENT_MESSAGE } from "../../payments/useUnresolvedPaymentRecovery";
import type { UnresolvedPayment } from "../../payments/unresolvedPayment";

type UnresolvedPaymentRecoveryProps = {
	unresolved: UnresolvedPayment;
	currentArtworkId?: string;
	busy: boolean;
	onCheck: () => void;
};

const UnresolvedPaymentRecovery = ({
	unresolved,
	currentArtworkId,
	busy,
	onCheck,
}: UnresolvedPaymentRecoveryProps) => {
	const sameArtwork = !currentArtworkId || unresolved.artworkId === currentArtworkId;

	return (
		<>
			<p>
				{sameArtwork
					? UNCONFIRMED_PAYMENT_MESSAGE
					: "A previous payment is still unconfirmed. Check its status before starting another purchase."}
			</p>
			<button
				type="button"
				onClick={onCheck}
				disabled={busy}
				style={{
					cursor: busy ? "not-allowed" : "pointer",
					fontSize: "22px",
					opacity: busy ? 0.7 : 1,
					backgroundColor: "blue",
					color: "white",
					height: "46px",
					borderRadius: "16px",
					border: "2px",
				}}
			>
				{busy ? "Processing…" : "Check payment status"}
			</button>
		</>
	);
};

export default UnresolvedPaymentRecovery;
