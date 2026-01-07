import { ComponentPropsWithoutRef } from "react"

type FormProps = ComponentPropsWithoutRef<'form'> & {
    onSave: (value: unknown) => void;
};


export default function Form({onSave, children, ...otherProps}: FormProps){
    function handleSubmit(event: React.FormEvent<HTMLFormElement>){
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const data = Object.fromEntries(formData.entries());
        onSave(data);

    }
        return <form onSubmit={handleSubmit}{...otherProps}>{children}</form>

}