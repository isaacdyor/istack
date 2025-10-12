import { createFormHook } from "@tanstack/react-form";

import { TextField } from "@/components/form-components";
import { fieldContext, formContext } from "@/hooks/form-context";

export const { useAppForm } = createFormHook({
	fieldComponents: {
		TextField,
	},
	formComponents: {},
	fieldContext,
	formContext,
});
