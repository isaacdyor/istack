import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useFieldContext } from "@/hooks/form-context";

export function TextField({
	label,
	placeholder,
	type = "text",
}: {
	label: string;
	placeholder?: string;
	type?: string;
}) {
	const field = useFieldContext<string>();

	return (
		<div>
			<Label className="mb-2 font-bold text-xl" htmlFor={label}>
				{label}
			</Label>
			<Input
				id={field.name}
				name={field.name}
				onBlur={field.handleBlur}
				onChange={(e) => field.handleChange(e.target.value)}
				placeholder={placeholder}
				type={type}
				value={field.state.value}
			/>
			{field.state.meta.isBlurred && !field.state.meta.isValid ? (
				<em className="mt-1 block font-bold text-red-500 text-sm" role="alert">
					{field.state.meta.errors[0]?.message || field.state.meta.errors[0]}
				</em>
			) : null}
		</div>
	);
}
